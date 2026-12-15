import { describe, expect, it } from "vitest";
import { getBusinessToday, validateBooking } from "@/lib/booking-schema";

const valid = {
  ownerName: "Alex",
  dogName: "Milo",
  dogBreedSize: "Beagle, medium",
  service: "Dog Boarding",
  checkIn: "2027-01-10",
  checkOut: "2027-01-12",
  phone: "323-555-0100",
  email: "alex@example.com",
  message: "",
  website: "",
};
const today = "2027-01-05";

describe("booking inquiry validation", () => {
  it("uses the Los Angeles business date rather than the visitor or server UTC date", () => {
    expect(getBusinessToday(new Date("2027-01-05T02:00:00.000Z"))).toBe("2027-01-04");
    expect(getBusinessToday(new Date("2027-01-05T20:00:00.000Z"))).toBe("2027-01-05");
  });

  it("accepts a complete inquiry", () => {
    expect(validateBooking(valid, today).ok).toBe(true);
  });

  it("requires every field except the message", () => {
    const res = validateBooking(
      { ...valid, ownerName: "", dogName: "", dogBreedSize: "", service: "", phone: "", email: "", checkIn: "", checkOut: "" },
      today,
    );
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(Object.keys(res.errors).sort()).toEqual(
        ["checkIn", "checkOut", "dogBreedSize", "dogName", "email", "ownerName", "phone", "service"].sort(),
      );
    }
  });

  it("rejects an invalid email address", () => {
    const res = validateBooking({ ...valid, email: "alex@" }, today);
    expect(res.ok === false && res.errors.email).toBeTruthy();
  });

  it("requires at least one night for dog boarding", () => {
    const res = validateBooking({ ...valid, checkOut: valid.checkIn }, today);
    expect(res.ok === false && res.errors.checkOut).toBeTruthy();
  });

  it("allows a same-day request for daycare", () => {
    const res = validateBooking(
      { ...valid, service: "Dog Day Care", checkOut: valid.checkIn },
      today,
    );
    expect(res.ok).toBe(true);
  });

  it("allows a same-day request for dog walking", () => {
    const res = validateBooking(
      { ...valid, service: "Dog Walking", checkOut: valid.checkIn },
      today,
    );
    expect(res.ok).toBe(true);
  });

  it("rejects a check-out before check-in", () => {
    const res = validateBooking({ ...valid, checkOut: "2027-01-09" }, today);
    expect(res.ok === false && res.errors.checkOut).toBeTruthy();
  });

  it("rejects a check-in in the past", () => {
    const res = validateBooking({ ...valid, checkIn: "2027-01-04" }, today);
    expect(res.ok === false && res.errors.checkIn).toBeTruthy();
  });

  it("rejects impossible calendar dates", () => {
    const res = validateBooking({ ...valid, checkIn: "2027-02-30" }, today);
    expect(res.ok === false && res.errors.checkIn).toBe("Enter a real calendar date");
  });

  it("rejects malformed date values", () => {
    const res = validateBooking({ ...valid, checkOut: "tomorrow" }, today);
    expect(res.ok === false && res.errors.checkOut).toBeTruthy();
  });

  it("asks for a service when none was picked", () => {
    const { service: _omit, ...rest } = valid;
    const res = validateBooking(rest, today);
    expect(res.ok === false && res.errors.service).toBe("Choose a service");
  });

  it("only accepts the three offered services", () => {
    const res = validateBooking({ ...valid, service: "Grooming" }, today);
    expect(res.ok === false && res.errors.service).toBeTruthy();
  });
});
