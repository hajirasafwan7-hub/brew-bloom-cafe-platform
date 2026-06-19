import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import {
  IsDateString,
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from "class-validator";

export class CreateReservationDto {
  @ApiProperty()
  @IsString()
  guestName!: string;

  @ApiProperty()
  @IsEmail()
  guestEmail!: string;

  @ApiProperty()
  @IsDateString()
  date!: string;

  @ApiProperty()
  @IsInt()
  @Min(1)
  @Max(12)
  partySize!: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;
}
