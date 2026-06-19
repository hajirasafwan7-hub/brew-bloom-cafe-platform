import { BadRequestException, Injectable } from "@nestjs/common";
import { ReservationStatus } from "@prisma/client";
import { PrismaService } from "../../prisma/prisma.service";
import { NotificationsService } from "../notifications/notifications.service";
import { CreateReservationDto } from "./dto/reservations.dto";

const SLOT_HOURS = [10, 12, 14, 16, 18, 20];

@Injectable()
export class ReservationsService {
  constructor(
    private prisma: PrismaService,
    private notifications: NotificationsService,
  ) {}

  async getAvailableSlots(date: string, partySize: number) {
    const dayStart = new Date(date);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(date);
    dayEnd.setHours(23, 59, 59, 999);

    const existing = await this.prisma.reservation.findMany({
      where: {
        date: { gte: dayStart, lte: dayEnd },
        status: { in: [ReservationStatus.PENDING, ReservationStatus.CONFIRMED] },
      },
    });

    const bookedHours = new Set(
      existing.map((r) => new Date(r.date).getHours()),
    );

    return SLOT_HOURS.filter((h) => !bookedHours.has(h)).map((hour) => ({
      time: `${hour.toString().padStart(2, "0")}:00`,
      available: true,
      partySize,
    }));
  }

  async create(dto: CreateReservationDto, userId?: string) {
    const reservationDate = new Date(dto.date);
    if (reservationDate < new Date()) {
      throw new BadRequestException("Cannot book in the past");
    }

    const slots = await this.getAvailableSlots(
      dto.date.split("T")[0],
      dto.partySize,
    );
    const hour = reservationDate.getHours();
    if (!slots.some((s) => parseInt(s.time) === hour)) {
      throw new BadRequestException("Time slot unavailable");
    }

    const reservation = await this.prisma.reservation.create({
      data: {
        userId,
        guestName: dto.guestName,
        guestEmail: dto.guestEmail,
        partySize: dto.partySize,
        date: reservationDate,
        notes: dto.notes,
        status: ReservationStatus.CONFIRMED,
      },
    });

    await this.notifications.sendReservationConfirmation(
      dto.guestEmail,
      dto.guestName,
      reservationDate,
      dto.partySize,
    );

    return reservation;
  }
}
