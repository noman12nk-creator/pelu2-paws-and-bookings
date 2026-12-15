-- Booking inquiries are written only by the trusted server-side service-role client.
-- Public visitors submit through the server function; they must not access this table directly.
ALTER TABLE public.booking_inquiries ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.booking_inquiries FROM anon, authenticated;
GRANT ALL ON TABLE public.booking_inquiries TO service_role;
