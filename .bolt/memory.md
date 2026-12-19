# Project memory

## Product intent & audience

- Content/copywriting site for **Malan Tours**, a Sri Lanka custom private tour operator.
- Pages: Home, About, Plan your trip, FAQ.
- Audience: travelers researching bespoke, private Sri Lanka trips; content sells customization and local expertise.
- The operator is referred to as **Malan** everywhere visible on the site. "Sanjeewa" references were all replaced per client request.

## Brand personality & voice

- Warm, trustworthy, locally knowledgeable; emphasizes tailor-made itineraries over packaged tours.
- Recurring strengths: family-friendly, safe and confident driver, off-the-beaten-path local experiences, flexibility with plans/weather, easy airport pickup.
- **No en dashes or em dashes in visible copy**; use commas, colons, or rephrasing. **Sole exception: testimonial attributions use an en dash before the guest name**. Client copy with dashes gets converted on entry.
- Logo tagline (client-set): **"Guided Sri Lanka travel"**. Hero heading reads **"Private tours by a trusted local driver and guide"**.
- Approved bio phrasing (home first-person card): "As an English-speaking guide fluent in the local language, I have spent over a decade helping travellers explore Sri Lanka. I know the best scenic routes and hidden gems you wouldn't find in a guidebook."
- **No eyebrow/label microcopy anywhere on the site** (removed site-wide per client request).
- Copy favors first person "contact me" phrasing on Plan your trip intro, not "contact Malan".
- Client copy edits are applied with typos tidied and grammar lightly smoothed while preserving the client's wording and intent.

## Visual design & UX direction

- Stack: Vite + React, JSX, Tailwind CSS, lucide-react icons; `@/` path alias for `src/` imports.
- Desktop header: logo/tagline left, navigation right, WhatsApp contact far right; WhatsApp-style contact buttons site-wide.
- **All visible text uses sentence case, never title case or all caps.** Ampersands in visible copy are spelled out.
- **Green contact banner** at the end of every page; shared component. **Current copy per client request: heading "Ready to plan your trip?" and button "Get in touch"** (opens WhatsApp with pre-filled message). Do not revert to older banner copy.
- Home page flow: hero → pull quote → "Why use Malan Tours?" → "More about Malan" button (links to About) → "What your quote includes" → "How it works" → testimonials → "Guest memories" 12-photo gallery.
- Hero button copy: **"Contact me to plan your trip"** (opens WhatsApp).
- "What your quote includes" (**redesigned per client request; do not revert to the dark teal panel**): light rounded cards with soft shadow, heading and subtitle directly above. Two cards side by side: "Included in your quote" (left, teal ticks) and "Kept separate, so you stay in control" (right) with the "See where we can go" button beneath. The paired three-point pricing-reassurance light card was removed; do not reintroduce it.
- "How it works" home section: vertical numbered timeline (solid teal circle with icon per step), centered on white. Closing flexibility line: **"Plans can stay flexible: we adjust on the spot for weather, energy levels, or new discoveries."** Styled as **bold, teal, centered, slightly larger than body text, no icon**. `PANEL_POINTS` data extracted, dedicated reveal hook.
- "How it works" content (client-approved, **three steps**):
  1. "Share your ideas": dates, group size, ages, interests, plus Malan's suggestions.
  2. "Your tailored plan": route built around dates and time of year, sent for review with transparent costs; guests can book hotels before or after the itinerary is agreed, with recommendations provided if required.
  3. "Agreement and deposit": confirm with a deposit; Malan happy to discuss changes before the trip begins.
- About page: bio portrait in rounded-square shape echoing the logo mark, soft shadow; "Meet Malan" intro plus closing "When you book with Malan Tours..." line. Local-experiences passion paragraph follows the word-of-mouth story. **New client-requested service paragraph now sits just before the WhatsApp button**: "I offer private, tailor-made tours for solo travellers, couples, and families, travelling in a clean, air-conditioned car or spacious mini-bus with me as your driver and guide throughout, including airport pickup and drop-off." Keep it in that position; do not revert.
- Testimonials: horizontal looping carousel, two cards side by side (three on larger screens), arrow navigation, text-only cards. **Hover state: cards sit on soft cream and shift to a gentle teal tint on hover (client request); keep the lift.**
- Plan your trip page: heading **"Where we can go"** with subheading "Regions and highlights". Region sections (Cultural Triangle & village life, Hill Country, Wildlife & national parks, South & East coasts) use an **alternating left/right card layout** with **copyright-free stock photos** (Sigiriya, Nine Arch Bridge, wild elephants, Galle lighthouse), each defined in one spot for easy swap.
- FAQ page: grouped Q&A; some answers support a `boldPrefix` flag to bold lead-in phrases (used for monsoon seasons). Current FAQ content (client-approved):
  - Pricing: no mention of instalments (removed).
  - Accommodation: **"Do we book our own hotels?"**; opens "Yes, you book your own accommodation..." with closing line about recommending reliable hotels.
  - Flexibility: "There is flexibility within the plan. For example, we can adjust..." (replaced "100% flexible").
  - "Can you help us plan our route?" question removed.
  - Vehicles: private car (solo travellers and couples; air-conditioned, insured, plenty of luggage room) and mini-bus (families and small groups; air-conditioned, insured, extra legroom and luggage space).
  - Child seats: "I will arrange suitable child or booster seats."
  - Best time to visit: year-round with two monsoon seasons; **"December to April:" and "May to September:" bolded**.
  - Journey times: a few hours or more depending on itinerary, with stops built in according to your needs.
  - Visa: adds "Check the Sri Lankan government website for guidance before you arrive."
  - Cash: smaller denominations for markets and tuk-tuk rides; USD taken in some places.
  - Tipping: "Do I need to tip?" — customary for good service; Malan can advise on appropriate amounts per situation.
- Footer: mirrors the top menu links (Home, About me, Plan your trip, FAQ); description reads **"Private tours by a trusted local driver and guide."**; keep footer synchronised with the top menu and site voice.

## Decisions, constraints & rationale

- Testimonials: only client-provided quotes, never invented; guests: **Lesley and Mike, UK**, **Alan, UK**, **Kelly, Shaun and the kids, Australia** (comma-separated country style, parentheses banned).
- "Why use Malan Tours?" first card: retitled to **"A lifetime of local knowledge"**. Latest client-approved body (updated per client's rewording request): "Sri Lanka is my home, and I have spent a lifetime getting to know its roads, people, and quieter corners, along with 13+ years as a guide. Travelling with a local means someone who speaks the language, can advise on local etiquette and fair pricing, and share locations and experiences you may otherwise miss." Do not revert to the earlier "hidden corners / open doors" version.
- Remaining cards: tailored flexible tours, safe comfortable journey, transparent direct pricing; safe-journey card states Malan is the personal driver throughout. Tailored-flexible card wording avoids "energy levels": "I easily adapt the pace to suit the weather or how you feel each day."
- About page intro is client-approved ("Ayubowan!" opening, 13+ years guiding, word-of-mouth guests).
- **"Plan your trip"** chosen as the menu/footer label; page lives at the same URL so links don't break.
- Plan your trip framing: journeys built from scratch around interests, pace, and dates rather than rigid 7- or 14-day packages…