import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { bookingSchema } from "./booking-schema";

export const submitBookingInquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => bookingSchema.parse(d))
  .handler(async ({ data }) => {
    // Validate against the business's local calendar date, not the server's UTC date.
    const dateParts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Los_Angeles",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date());
    const datePart = (type: string) => dateParts.find((part) => part.type === type)?.value ?? "";
    const earliest = `${datePart("year")}-${datePart("month")}-${datePart("day")}`;
    if (data.checkIn < earliest) return { ok: false as const };

    // Reject bot submissions before persistence and notification.
    if (data.website) return { ok: true as const };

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
    try {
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
    } catch (notificationError) {
      // The inquiry is already saved. Do not report failure and encourage duplicate submissions.
      console.error(
        "booking inquiry notification failed",
        notificationError instanceof Error ? notificationError.message : "unknown error",
      );
    }
    return { ok: true as const };
  });
