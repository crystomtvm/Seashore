create table public.resort_packages (
  id text primary key, code text not null, title text not null, headline text not null,
  base_price int not null, unit_label text not null, billing_type text not null,
  description text not null, bg text not null, accent text not null, image text not null,
  specs jsonb not null default '[]'::jsonb, sort_order int not null default 0
);
alter table public.resort_packages enable row level security;
create policy "packages public read" on public.resort_packages for select to anon, authenticated using (true);

create table public.booking_inquiries (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
  guest_name text not null, phone text not null, check_in date not null, check_out date not null,
  total_nights int not null, total_guests int not null, room_multiplier numeric not null,
  items jsonb not null default '[]'::jsonb, grand_total_inr int not null, message text not null default '',
  status text not null default 'new'
);
alter table public.booking_inquiries enable row level security;
create policy "anyone can submit inquiry" on public.booking_inquiries for insert to anon, authenticated
  with check (char_length(guest_name) between 1 and 100 and char_length(phone) between 10 and 20 and check_out > check_in and status = 'new');

insert into public.resort_packages values
('lagoon','01 • BEACHFRONT HOMESTAY','Lagoon Beachfront Room','LAGOON|SUITE.',4500,'Per Night • Beach Side','nightly','Direct beachfront access steps from Agatti''s turquoise waters, coastal veranda, AC comfort, and island hospitality.','#06141d','#2dd4bf','lagoon','["15m to Shore","2–3 Guests","Sea View Veranda"]',1),
('coral','02 • PREMIUM AC ROOM','Premium Coastal Room','CORAL|SANCTUARY.',3500,'Per Night • Incl. Breakfast','nightly','Low-cost premium AC rooms steps from the shore with housekeeping, luggage storage, and 2-minute Agatti Airport proximity.','#071626','#38bdf8','coral','["2 Min Airport","2 Guests","AC + Breakfast"]',2),
('atoll','03 • ISLAND PACKAGE','3D / 2N Island Package','ATOLL|EXPEDITION.',12500,'3 Days / 2 Nights • Per Person','package','Complete Lakshadweep holiday bundle: airport transfers, beachfront stay, authentic island seafood meals, kayaking, and lagoon tours.','#061b18','#34d399','atoll','["Airport Transfer","Kayaking","Lagoon Tour"]',3),
('tide','04 • EVENING PROGRAM','Beach Night Program','TIDE|AFTER DARK.',2800,'Evening Pass • Couple','package','Signature Seashore shoreline night program featuring candlelit beach dining, fresh catch barbecue, and cultural island music.','#1b100a','#fb923c','tide','["Candlelit Dining","BBQ Catch","Live Music"]',4),
('bangaram','05 • DAY EXCURSION','Bangaram & Thinnakara Trip','BANGARAM|HORIZON.',3900,'Full-Day Boat & Snorkel','package','Private boat excursion across emerald reefs to Thinnakara and Bangaram sandbanks with guided snorkeling and turtle spotting.','#17150b','#facc15','bangaram','["Private Boat","Snorkeling","Turtle Spotting"]',5),
('crimson','06 • FAMILY VILLA','Oceanfront Family Villa','CRIMSON|SUNSET.',6400,'Per Night • Private Deck','nightly','Panoramic ocean-facing sanctuary crafted for families and honeymooners with private sun deck and bespoke island concierge care.','#1d0b10','#fb7185','crimson','["Private Deck","4–6 Guests","Sunset View"]',6);