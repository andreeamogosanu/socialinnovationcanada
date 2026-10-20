DROP POLICY IF EXISTS "Anyone can submit suggestions" ON public.suggestions;
CREATE POLICY "Anyone can submit suggestions" ON public.suggestions FOR INSERT
WITH CHECK (
  status = 'pending'::suggestion_status AND reviewed_by IS NULL AND kind <> 'delete_actor'::suggestion_kind AND (
    (auth.uid() IS NOT NULL AND submitted_by = auth.uid())
    OR (auth.uid() IS NULL AND submitted_by IS NULL AND (
      kind IN ('broken_link'::suggestion_kind, 'coverage_gap'::suggestion_kind)
      OR (coalesce(payload->>'contact_email','') ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND length(payload->>'contact_email') <= 255)
    ))
  )
);