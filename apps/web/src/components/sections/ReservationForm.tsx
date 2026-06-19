"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  partySize: z.coerce.number().min(1).max(12),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function ReservationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { partySize: 2 },
  });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 800));
    console.log("Reservation submitted:", data);
    reset();
    alert("Reservation request received! We'll confirm by email shortly.");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-stack-md"
      aria-label="Table reservation form"
    >
      <Input label="Full name" error={errors.name?.message} {...register("name")} />
      <Input
        label="Email"
        type="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <div className="grid gap-stack-md sm:grid-cols-2">
        <Input
          label="Date"
          type="date"
          error={errors.date?.message}
          {...register("date")}
        />
        <Input
          label="Time"
          type="time"
          error={errors.time?.message}
          {...register("time")}
        />
      </div>
      <Input
        label="Party size"
        type="number"
        min={1}
        max={12}
        error={errors.partySize?.message}
        {...register("partySize")}
      />
      <Input
        label="Special requests"
        hint="Optional — dietary needs, celebrations, etc."
        {...register("notes")}
      />
      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Booking..." : "Reserve a Table"}
      </Button>
    </form>
  );
}
