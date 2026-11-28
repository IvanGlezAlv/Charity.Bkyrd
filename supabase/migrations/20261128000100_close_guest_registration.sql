-- Race day (2026-11-28): guest/crew registration is closed. Nobody outside the
-- database owner can add guest lists anymore. Existing rows are untouched and
-- admins still read them through the select policies.
revoke execute on function public.submit_guest_list(uuid, boolean, text, text, text, text[], integer, text) from public, anon, authenticated;
revoke execute on function public.submit_crew(uuid, text, text, text[], integer, text) from public, anon, authenticated;
revoke execute on function public.submit_crew_guests(uuid, text, text, text[]) from public, anon, authenticated;
