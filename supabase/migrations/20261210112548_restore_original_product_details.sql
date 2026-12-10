/*
# Restore the original six product details

1. Purpose
- Restore the six catalogue rows to the original product information supplied by the business.
- Keep the two separate 12inch dinner plate options, including the higher-quality option.
- Keep the original pack prices, per-piece prices, and minimum order quantities.

2. Modified table: `products`
- `name` — restored to "Tagore plates" for every catalogue item.
- `type` — restored to Dinner Plate or Bowl.
- `size_inches` — restored to 12, 10, 8, 6, and 4.
- `quality` — keeps the second 12inch product marked as "More quality".
- `pack_quantity` — restored to 50 for the first five products and 25 for the 4inch bowl.
- `pack_price` — restored to ₹400, ₹500, ₹300, ₹200, ₹150, and ₹50.
- `per_piece_price` — restored to ₹8, ₹10, ₹6, ₹4, ₹3, and ₹2.
- `min_order_quantity` — restored to 50 for the first five products and 25 for the 4inch bowl.
- `sort_order` — keeps the six products in the supplied order.

3. Security
- Existing RLS and the public catalogue read policy remain unchanged.
- No rows are deleted and no new public write access is added.
*/

UPDATE products
SET name = 'Tagore plates',
    type = 'Dinner Plate',
    size_inches = 12,
    quality = 'Standard',
    microwave_safe = true,
    pack_quantity = 50,
    pack_price = 400,
    per_piece_price = 8,
    min_order_quantity = 50,
    sort_order = 1
WHERE sort_order = 1;

UPDATE products
SET name = 'Tagore plates',
    type = 'Dinner Plate',
    size_inches = 12,
    quality = 'More quality',
    microwave_safe = true,
    pack_quantity = 50,
    pack_price = 500,
    per_piece_price = 10,
    min_order_quantity = 50,
    sort_order = 2
WHERE sort_order = 2;

UPDATE products
SET name = 'Tagore plates',
    type = 'Dinner Plate',
    size_inches = 10,
    quality = 'Standard',
    microwave_safe = true,
    pack_quantity = 50,
    pack_price = 300,
    per_piece_price = 6,
    min_order_quantity = 50,
    sort_order = 3
WHERE sort_order = 3;

UPDATE products
SET name = 'Tagore plates',
    type = 'Dinner Plate',
    size_inches = 8,
    quality = 'Standard',
    microwave_safe = true,
    pack_quantity = 50,
    pack_price = 200,
    per_piece_price = 4,
    min_order_quantity = 50,
    sort_order = 4
WHERE sort_order = 4;

UPDATE products
SET name = 'Tagore plates',
    type = 'Bowl',
    size_inches = 6,
    quality = 'Standard',
    microwave_safe = true,
    pack_quantity = 50,
    pack_price = 150,
    per_piece_price = 3,
    min_order_quantity = 50,
    sort_order = 5
WHERE sort_order = 5;

UPDATE products
SET name = 'Tagore plates',
    type = 'Bowl',
    size_inches = 4,
    quality = 'Standard',
    microwave_safe = true,
    pack_quantity = 25,
    pack_price = 50,
    per_piece_price = 2,
    min_order_quantity = 25,
    sort_order = 6
WHERE sort_order = 6;
