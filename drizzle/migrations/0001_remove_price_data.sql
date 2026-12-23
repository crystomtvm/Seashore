drop policy if exists "packages public read" on public.resort_packages;
--> statement-breakpoint
revoke select on public.resort_packages from anon, authenticated;
--> statement-breakpoint
drop table if exists public.resort_packages;
--> statement-breakpoint
drop policy if exists "anyone can submit inquiry" on public.booking_inquiries;
