-- NOMA TRAVEL Seed Data
-- Run after schema.sql
--
-- Full catalog: 128 tours sourced from Nepal Vision Treks homepage + Everest + Bhutan pages.
-- Regenerate TypeScript catalog: node scripts/generate-tours-catalog.mjs
-- App fallback uses lib/seed-data.ts (buildAllTours) when Supabase is not configured.

-- Sample featured tours (run ON CONFLICT to merge with existing data)
INSERT INTO tours (
  id, slug, title, destination, category, region, short_description, description,
  hero_image, gallery_images, price_usd, deposit_percentage, duration_days,
  difficulty, review_count, is_luxury, max_group_size, highlights, inclusions,
  exclusions, practical_info, is_featured, status
)
VALUES
  (
    '00000000-0000-4000-8000-000000000001',
    'everest-base-camp-trek-14-days',
    'Everest Base Camp Trek - 14 Days',
    'nepal', 'trekking', 'everest-region',
    '14-day Nepal journey — Everest Base Camp Trek - 14 Days.',
    '<p>Everest Base Camp Trek - 14 Days is one of our handpicked nepal experiences.</p>',
    '/hero/moun.jpg',
    ARRAY['/hero/moun.jpg','/hero/coord2.jpg','/hero/post1.jpg'],
    1570, 30, 14, 'challenging', 52, false, 12,
    ARRAY['Small group sizes with expert local guides'],
    ARRAY['Accommodation as per itinerary','Meals during the trip'],
    ARRAY['International flights','Travel insurance'],
    '<p><strong>Duration:</strong> 14 days</p>',
    true, 'published'
  ),
  (
    '00000000-0000-4000-8000-000000000002',
    'journey-to-the-dragon-kingdom',
    'Journey to the Dragon Kingdom',
    'bhutan', 'tours-in-bhutan', 'bhutan',
    '8-day Bhutan journey — Journey to the Dragon Kingdom.',
    '<p>Journey to the Dragon Kingdom is one of our handpicked bhutan experiences.</p>',
    '/hero/post3.jpg',
    ARRAY['/hero/post3.jpg','/hero/post1.jpg','/hero/post2.jpg'],
    2940, 30, 8, 'easy', 14, false, 10,
    ARRAY['Small group sizes with expert local guides'],
    ARRAY['Accommodation as per itinerary','Meals during the trip','SDF included'],
    ARRAY['International flights','Travel insurance'],
    '<p><strong>Duration:</strong> 8 days</p>',
    true, 'published'
  )
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  price_usd = EXCLUDED.price_usd,
  duration_days = EXCLUDED.duration_days,
  category = EXCLUDED.category,
  region = EXCLUDED.region,
  review_count = EXCLUDED.review_count,
  is_luxury = EXCLUDED.is_luxury,
  is_featured = EXCLUDED.is_featured,
  updated_at = now();

-- Departures for sample tours
INSERT INTO tour_departures (id, tour_id, departure_date, return_date, available_spots, is_available)
VALUES
  ('00000000-0000-4000-8000-000000000011', '00000000-0000-4000-8000-000000000001', '2026-03-15', '2026-03-28', 8, true),
  ('00000000-0000-4000-8000-000000000012', '00000000-0000-4000-8000-000000000001', '2026-10-01', '2026-10-14', 10, true),
  ('00000000-0000-4000-8000-000000000031', '00000000-0000-4000-8000-000000000002', '2026-03-20', '2026-03-28', 8, true)
ON CONFLICT (id) DO NOTHING;
