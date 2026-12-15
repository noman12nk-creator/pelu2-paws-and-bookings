CREATE TABLE public.booking_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_name text NOT NULL,
  dog_name text NOT NULL,
  dog_breed_size text NOT NULL,
  service text NOT NULL,
  check_in date NOT NULL,
  check_out date NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  message text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX booking_inquiries_created_at_idx ON public.booking_inquiries (created_at DESC);
GRANT ALL ON public.booking_inquiries TO service_role;
ALTER TABLE public.booking_inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "No public access to booking inquiries" ON public.booking_inquiries
  AS RESTRICTIVE FOR ALL TO anon, authenticated USING (false) WITH CHECK (false);