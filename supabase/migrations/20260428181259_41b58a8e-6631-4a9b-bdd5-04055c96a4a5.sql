DROP POLICY IF EXISTS "Authenticated users can submit suggestions" ON public.suggestions;
DROP POLICY IF EXISTS "Anyone can submit suggestions" ON public.suggestions;

CREATE POLICY "Anyone can submit suggestions"
ON public.suggestions
FOR INSERT
TO public
WITH CHECK (
  (auth.uid() IS NOT NULL AND submitted_by = auth.uid())
  OR
  (auth.uid() IS NULL AND submitted_by IS NULL AND kind IN ('broken_link','coverage_gap','note'))
);