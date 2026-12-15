import { z } from "zod";
import { serviceNames } from "./site-content";

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date")
  .refine((value) => {
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  }, "Enter a real calendar date");

export const bookingSchema = z
  .object({
    ownerName: z.string().trim().min(1, "Enter your name").max(100),
    dogName: z.string().trim().min(1, "Enter your dog's name").max(100),
    dogBreedSize: z.string().trim().min(1, "Enter your dog's breed or size").max(120),
    service: z
      .string({ error: "Choose a service" })
      .refine((v) => serviceNames.includes(v as (typeof serviceNames)[number]), "Choose a service"),
    checkIn: isoDate,
    checkOut: isoDate,
    phone: z
      .string()
      .trim()
      .min(1, "Enter your phone number")
      .max(30)
      .refine((v) => v.replace(/\D/g, "").length >= 7, "Enter a valid phone number"),
    email: z.string().trim().min(1, "Enter your email address").max(254).pipe(
      z.email("Enter a valid email address"),
    ),
    message: z.string().trim().max(2000, "Keep your message under 2000 characters"),
    // Hidden field a person leaves empty.
    website: z.string().max(200),
  })
  .refine(
    (d) => (d.service === "Dog Boarding" ? d.checkOut > d.checkIn : d.checkOut >= d.checkIn),
    {
      path: ["checkOut"],
      message: "Dog boarding needs at least one night; for day care or walking, the end date can be the same day but not earlier.",
    },
  );

export type BookingInput = z.infer<typeof bookingSchema>;
export type BookingErrors = Partial<Record<keyof BookingInput, string>>;

/** Current calendar date at the business location (Los Angeles). */
export function getBusinessToday(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

/** yyyy-mm-dd for a Date, in the given clock (local by default). */
export function toIsoDate(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** Validates the whole form. `earliest` is the first allowed check-in date (yyyy-mm-dd). */
export function validateBooking(
  raw: unknown,
  earliest: string,
): { ok: true; data: BookingInput } | { ok: false; errors: BookingErrors } {
  const parsed = bookingSchema.safeParse(raw);
  const errors: BookingErrors = {};
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof BookingInput | undefined;
      if (key && !errors[key]) errors[key] = issue.message;
    }
  }
  const checkIn =
    raw && typeof raw === "object" ? (raw as Record<string, unknown>)["checkIn"] : undefined;
  if (!errors.checkIn && typeof checkIn === "string" && checkIn < earliest) {
    errors.checkIn = "Check-in can't be in the past";
  }
  if (parsed.success && Object.keys(errors).length === 0) return { ok: true, data: parsed.data };
  return { ok: false, errors };
}
