-- Tighten user_roles SELECT
DROP POLICY IF EXISTS "Roles are viewable by everyone" ON public.user_roles;
CREATE POLICY "Users can view their own role"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

-- Allow users to view & delete their own collective signup
CREATE POLICY "Users can view their own signup"
  ON public.collective_signups FOR SELECT
  USING (auth.uid() IS NOT NULL AND auth.uid() = user_id);

CREATE POLICY "Users can delete their own signup"
  ON public.collective_signups FOR DELETE
  USING (auth.uid() IS NOT NULL AND auth.uid() = user_id);

-- Revoke direct EXECUTE on SECURITY DEFINER helpers from API roles
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM anon, authenticated, public;