import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { bookingSchema } from "./booking-schema";

export const submitBookingInquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => bookingSchema.parse(d))
  .handler(async ({ data }) => {
    // Server clock is UTC; allow one day of slack so a visitor's local "today" is never rejected.
    const earliest = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    if (data.checkIn < earliest) return { ok: false as const };

    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("booking_inquiries").insert({
      id,
      owner_name: data.ownerName,
      dog_name: data.dogName,
      dog_breed_size: data.dogBreedSize,
      service: data.service,
      check_in: data.checkIn,
      check_out: data.checkOut,
      phone: data.phone,
      email: data.email,
      message: data.message,
    });
    if (error) {
      console.error("booking inquiry insert failed", error.message);
      return { ok: false as const };
    }
    if (data.website) return { ok: true as const }; // a bot: stored, not emailed

    await notifyOwner(
      {
        subject: "New booking inquiry — Pelu2 Dog Club website",
        text: [
          `Owner: ${data.ownerName}`,
          `Dog: ${data.dogName} (${data.dogBreedSize})`,
          `Service: ${data.service}`,
          `Check-in: ${data.checkIn}`,
          `Check-out: ${data.checkOut}`,
          `Phone: ${data.phone}`,
          `Email: ${data.email}`,
          "",
          data.message || "(no additional message)",
        ].join("\n"),
        replyTo: data.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `booking-${id}` },
    );
    return { ok: true as const };
  });
