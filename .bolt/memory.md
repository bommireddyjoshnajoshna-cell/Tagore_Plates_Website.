# Project memory

## Product intent & audience

- Professional marketing/lead-gen website for a business manufacturing and selling eco-friendly areca leaf plates and bowls (brand: "Tagore plates").
- Seven sections: Home, About, Manufacturing Process, Product Catalogue (sizes + prices), Environmental Benefits, Photo Gallery, Contact.
- Primary conversion actions: WhatsApp enquiries (floating + per-product buttons) and an enquiry form saved to a database.
- Delivery area: Andhra Pradesh and Telangana (displayed in hero, catalogue, and contact section).
- Audience: potential retail and bulk/wholesale buyers of sustainable tableware.

## Brand personality & voice

- Professional, trustworthy, nature-inspired; emphasizes authenticity (no invented claims or details).
- Official tagline: "Commitment to Quality, Responsible to Earth" — shown in golden italic on hero and in footer.

## Visual design & UX direction

- Nature-inspired palette: deep leaf green, olive/sage accents, warm cream background, earthy brown text; golden accent for the tagline.
- Typography: elegant serif headings, clean sans-serif body.
- Mobile-first, responsive; sticky nav collapsing to hamburger; seven-item top menu.
- 8px spacing system; smooth scroll, subtle hover/scroll-in animations.
- Components: hero (tagline + delivery note), process timeline, product grid cards (photo, size, price, quantity selector, WhatsApp CTA), benefit cards, responsive gallery with lightbox, contact section with form and map.
- Product sizes written out as "12inch", "10inch", "8inch", "6inch", "4inch" — never with the inch symbol ("). Applied in catalogue cards, contact form dropdown, and pre-filled WhatsApp messages.
- Product cards include +/− quantity selector; chosen quantity included in WhatsApp enquiry message.
- Avoid: placeholder/fabricated content; clutter.

## Decisions, constraints & rationale

- Nothing may be invented — site built only from user-supplied content.
- Catalogue data (sizes, prices) stored in a database for updates without rebuilding pages; catalogue layout restored from an earlier approved version (Version 5) with only data changed.
- Enquiry form persists messages to a database; WhatsApp deep-links carry size + quantity for direct chat.
- Phone/WhatsApp **+91 9491792024** is designated for **catalogue checking only** — this restriction is shown in the contact section; other contact numbers remain unchanged and serve other purposes.
- Confirmed catalogue (6 products, all "Tagore plates", microwave safe):
  1. Dinner plates 12inch — MOQ 50 — pack ₹400 (₹8/plate)
  2. Dinner plates 12inch "more quality" — MOQ 50 — pack ₹500 (₹10/plate)
  3. Dinner plates 10inch — MOQ 50 — pack ₹300 (₹6/plate)
  4. Dinner plates 8inch — MOQ 50 — pack ₹200 (₹4/plate)
  5. Bowl 6inch — MOQ 50 — pack ₹150 (₹3/plate)
  6. Bowl 4inch — MOQ 25 — pack ₹50 (₹2/plate)
- Pricing is pack-based with per-piece price noted; MOQs enforced per product.
- User attempted to share product photos via ChatGPT share links; these are inaccessible. User must upload images directly (drag into chat/project folder). Current catalogue/gallery photos are placeholders pending real uploads.
- Plan-first workflow: plan approved before any coding.

## Open questions & assumptions

- Still awaiting from user: business location/story, exact manufacturing steps, other contact numbers' purposes, direct image uploads, certifications/claims.
- Whether to include a map and a bulk/wholesale enquiry flow is pending user confirmation.
- Wholesale pricing tiers beyond stated MOQs not yet defined; two 12inch quality tiers may need distinct card labels/images.