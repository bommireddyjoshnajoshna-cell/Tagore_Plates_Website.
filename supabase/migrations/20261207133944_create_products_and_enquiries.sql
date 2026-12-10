/*
# Create products and enquiries tables for Tagore Plates

1. New Tables
- `products`: the catalogue of areca leaf plates and bowls.
  - `id` (uuid, primary key)
  - `name` (text) — product line name, e.g. "Tagore Plate"
  - `type` (text) — "Dinner Plate" or "Bowl"
  - `size_inches` (numeric) — diameter in inches
  - `quality` (text) — e.g. "Standard" / "Premium"
  - `microwave_safe` (boolean, default true)
  - `pack_quantity` (integer) — plates per pack
  - `pack_price` (integer) — price in rupees per pack
  - `per_piece_price` (integer) — price in rupees per plate/bowl
  - `min_order_quantity` (integer) — minimum order
  - `sort_order` (integer) — display order
  - unique constraint on (name, size_inches, quality) so seeding is idempotent
- `enquiries`: messages from the contact form.
  - `id` (uuid, primary key)
  - `name` (text)
  - `phone` (text)
  - `email` (text, optional)
  - `product_interest` (text, optional)
  - `message` (text)
  - `created_at` (timestamp)

2. Security
- RLS enabled on both tables.
- `products`: public read (anon + authenticated) — catalogue is intentionally public. No public writes.
- `enquiries`: public INSERT only (anon + authenticated) so visitors can submit the form. No public read — customer messages stay private.
- Grants match exactly: SELECT on products; INSERT on enquiries.

3. Data
- Seeds the six real products supplied by the business (12" standard, 12" premium, 10", 8", 6" bowl, 4" bowl), keyed by name+size+quality so re-running never duplicates.
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL,
  size_inches numeric NOT NULL,
  quality text NOT NULL DEFAULT 'Standard',
  microwave_safe boolean NOT NULL DEFAULT true,
  pack_quantity integer NOT NULL,
  pack_price integer NOT NULL,
  per_piece_price integer NOT NULL,
  min_order_quantity integer NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  CONSTRAINT products_name_size_quality_key UNIQUE (name, size_inches, quality)
);

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  product_interest text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON products TO anon, authenticated;
GRANT INSERT (name, phone, email, product_interest, message) ON enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Public can view products" ON products;
CREATE POLICY "Public can view products"
ON products FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Public can submit enquiries" ON enquiries;
CREATE POLICY "Public can submit enquiries"
ON enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);

INSERT INTO products (name, type, size_inches, quality, pack_quantity, pack_price, per_piece_price, min_order_quantity, sort_order) VALUES
  ('Tagore Plate', 'Dinner Plate', 12, 'Standard', 50, 400, 8, 50, 1),
  ('Tagore Plate', 'Dinner Plate', 12, 'Premium', 50, 500, 10, 50, 2),
  ('Tagore Plate', 'Dinner Plate', 10, 'Standard', 50, 300, 6, 50, 3),
  ('Tagore Plate', 'Dinner Plate', 8, 'Standard', 50, 200, 4, 50, 4),
  ('Tagore Bowl', 'Bowl', 6, 'Standard', 50, 150, 3, 50, 5),
  ('Tagore Bowl', 'Bowl', 4, 'Standard', 25, 50, 2, 25, 6)
ON CONFLICT (name, size_inches, quality) DO NOTHING;
