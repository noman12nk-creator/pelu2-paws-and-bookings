import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, MapPin, Phone, TriangleAlert } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitBookingInquiry } from "@/lib/booking.functions";
import { getBusinessToday, validateBooking, type BookingErrors, type BookingInput } from "@/lib/booking-schema";
import { business, serviceNames } from "@/lib/site-content";
import { cn } from "@/lib/utils";
import { Eyebrow, btn } from "./shared";

const fieldClass = "h-12 rounded-xl border-input bg-background px-4 text-base md:text-base";

function Field({
  name,
  label,
  error,
  optional,
  className,
  children,
}: {
  name: keyof BookingInput;
  label: string;
  error: string | undefined;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <Label htmlFor={name} className="text-sm font-medium">
        {label}
        {optional ? (
          <span className="font-normal text-muted-foreground"> (optional)</span>
        ) : (
          <span className="text-terracotta-deep" aria-hidden="true"> *</span>
        )}
      </Label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Booking({ defaultService = "" }: { defaultService?: string }) {
  const [errors, setErrors] = useState<BookingErrors>({});
  const [checkInDate, setCheckInDate] = useState("");
  const [selectedService, setSelectedService] = useState(defaultService);
  const isBoarding = selectedService === "Dog Boarding";
  const businessToday = getBusinessToday();
  const submit = useServerFn(submitBookingInquiry);
  const mutation = useMutation({ mutationFn: (data: BookingInput) => submit({ data }) });
  const sent = mutation.data?.ok === true;
  const failed = mutation.isError || mutation.data?.ok === false;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    const raw = Object.fromEntries(new FormData(e.currentTarget).entries());
    const result = validateBooking(raw, businessToday);
    if (!result.ok) {
      setErrors(result.errors);
      const first = Object.keys(result.errors)[0];
      if (first) document.getElementById(first)?.focus();
      return;
    }
    setErrors({});
    mutation.mutate(result.data);
  }

  const aria = (name: keyof BookingInput) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <section id="inquiry" className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <Eyebrow>Contact & Booking</Eyebrow>
          <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">Tell us what your dog needs</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Tell us about your dog and the dates you have in mind. This is an inquiry, not a
            confirmed booking — the team will follow up with you directly.
          </p>
          <address className="mt-10 space-y-5 not-italic">
            <p className="font-serif text-2xl">{business.name}</p>
            <a
              href={business.directionsHref}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start gap-4"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-terracotta-soft text-terracotta-deep">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <span className="leading-relaxed">
                {business.street},<br />
                {business.city}, {business.region} {business.postalCode},<br />
                {business.country}
                <span className="mt-1 block text-sm font-semibold text-terracotta-deep underline-offset-4 group-hover:underline">
                  Get directions
                </span>
              </span>
            </a>
            <a href={business.phoneHref} className="group flex items-center gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-terracotta-soft text-terracotta-deep">
                <Phone className="size-5" aria-hidden="true" />
              </span>
              <span>
                {business.phoneDisplay}
                <span className="block text-sm font-semibold text-terracotta-deep underline-offset-4 group-hover:underline">
                  Tap to call
                </span>
              </span>
            </a>
          </address>
        </div>

        <div className="rounded-[2rem] border border-border bg-card p-6 shadow-lift sm:p-10">
          {sent ? (
            <div role="status" className="flex flex-col items-center py-10 text-center">
              <CheckCircle2 className="size-12 text-terracotta-deep" aria-hidden="true" />
              <h3 className="mt-5 text-3xl">Inquiry received</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">
                Thank you. Your inquiry has been received. The team will follow up with you. This is a request, not a
                confirmed booking. For anything urgent, call {business.phoneDisplay}.
              </p>
              <button
                type="button"
                className={`${btn.outline} mt-7`}
                onClick={() => {
                  mutation.reset();
                  setCheckInDate("");
                }}
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <Field name="ownerName" label="Owner Name" error={errors.ownerName}>
                <Input {...aria("ownerName")} autoComplete="name" maxLength={100} className={fieldClass} />
              </Field>
              <Field name="dogName" label="Dog's Name" error={errors.dogName}>
                <Input {...aria("dogName")} maxLength={100} className={fieldClass} />
              </Field>
              <Field name="dogBreedSize" label="Dog's Breed / Size" error={errors.dogBreedSize}>
                <Input {...aria("dogBreedSize")} maxLength={120} placeholder="e.g. Beagle, medium" className={fieldClass} />
              </Field>
              <Field name="service" label="Requested Service" error={errors.service}>
                <select
                  {...aria("service")}
                  value={selectedService}
                  onChange={(event) => setSelectedService(event.currentTarget.value)}
                  className={cn(
                    "w-full appearance-none rounded-xl border border-input bg-background px-4 text-base focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring",
                    "h-12",
                  )}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {serviceNames.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
              <Field name="checkIn" label={isBoarding ? "Check-in Date" : "Start Date"} error={errors.checkIn}>
                <Input {...aria("checkIn")} type="date" min={businessToday} onChange={(event) => setCheckInDate(event.currentTarget.value)} className={fieldClass} />
              </Field>
              <Field name="checkOut" label={isBoarding ? "Check-out Date" : "End Date"} error={errors.checkOut}>
                <Input {...aria("checkOut")} type="date" min={checkInDate || businessToday} className={fieldClass} />
              </Field>
              <Field name="phone" label="Phone Number" error={errors.phone}>
                <Input {...aria("phone")} type="tel" autoComplete="tel" maxLength={30} className={fieldClass} />
              </Field>
              <Field name="email" label="Email Address" error={errors.email}>
                <Input {...aria("email")} type="email" autoComplete="email" maxLength={254} className={fieldClass} />
              </Field>
              <Field name="message" label="Additional Message" error={errors.message} optional className="sm:col-span-2">
                <Textarea {...aria("message")} rows={4} maxLength={2000} className="rounded-xl border-input bg-background px-4 py-3 text-base md:text-base" />
              </Field>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              {failed ? (
                <p role="alert" className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive sm:col-span-2">
                  <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>
                    We couldn't save your inquiry. Please try again, or call {business.phoneDisplay}.
                  </span>
                </p>
              ) : null}
              <div className="sm:col-span-2">
                <button type="submit" disabled={mutation.isPending} className={`${btn.accent} w-full py-4 text-base`}>
                  {mutation.isPending ? "Sending…" : "Submit Booking Inquiry"}
                </button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Fields marked * are required.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
