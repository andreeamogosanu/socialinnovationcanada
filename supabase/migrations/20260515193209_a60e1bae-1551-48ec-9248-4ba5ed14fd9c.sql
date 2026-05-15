
DROP POLICY IF EXISTS "Anyone can sign up for collective" ON public.collective_signups;
CREATE POLICY "Anyone can sign up for collective"
  ON public.collective_signups FOR INSERT
  WITH CHECK (
    email IS NOT NULL
    AND length(email) BETWEEN 5 AND 255
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND (auth.uid() IS NULL OR user_id = auth.uid() OR user_id IS NULL)
  );
