This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Spec

# ESP Gallery Guitars — Landing Page Build Spec

**For:** Web developer
**Language of the site:** German (all visible copy stays in German — do **not** translate it on the page)
**Purpose of this doc:** English build instructions + English translations so you understand the intent. German copy is provided verbatim in code-style blocks — paste those exactly as written.

---

## 1. Overview

Single-page landing page for a premium/luxury guitar offering (ESP Gallery Guitars). Goal: make visitors curious enough to **book a free consultation** (and optional configuration).

**Tone / feel:** Luxury, restrained, lots of whitespace. Think high-end watch or supercar brand — quiet confidence, not loud sales. Do not add stock "salesy" elements (no countdowns, no badges, no exclamation-heavy CTAs). Let images and whitespace carry weight.

**Primary conversion action:** "Beratung buchen / anfragen" (Book / request a consultation) — appears twice (hero + closing).

**Sections in order:**
1. Hero
2. Intro
3. Three Tiers (Signatur / Kuratiert / Unikat)
4. Gallery
5. About ESP ("Die Manufaktur")
6. Closing / CTA
7. Contact / Footer

---

## 2. Global design direction

- **Layout:** Generous whitespace (or dark negative space in image sections). Narrow text columns, centered. Content should feel sparse, not dense.
- **Typography:** One elegant serif or a clean high-contrast sans for headlines; restrained body text. Headlines set large but not shouting. Avoid bold everywhere — let size and space create hierarchy.
- **Color:** Dark, muted palette (blacks, deep neutrals) to match the hero loft image; high-contrast type. Keep accents minimal.
- **Motion:** Subtle only (gentle fade-in on scroll is fine). No aggressive animation.
- **Responsive:** Mobile-first. On mobile, tiers and gallery stack vertically.
- **Performance:** Optimize images (this is image-heavy). Lazy-load gallery.

---

## 3. Section-by-section

### SECTION 1 — HERO

**Layout:** Full-viewport background image. Snakebite (ESP Snakebyte) guitar standing in a New York-style loft. Logo top, headline + one button over the image. Heavy negative space; do not crowd.

**Background image:** `hero-loft-snakebyte.jpg` (full-bleed, dark). Add a subtle dark overlay/gradient if needed for text legibility.

**German copy (use verbatim):**
```
[Logo] ESP Gallery Guitars

Etwas, das nicht jeder haben kann.

[Button] Kostenlose Beratung anfragen
```

**English (intent only, do not display):**
> ESP Gallery Guitars
> "Something not everyone can have."
> [Button] Request a free consultation

**Button behavior:** Scroll to Contact section (or open booking modal — see §4).

---

### SECTION 2 — INTRO

**Layout:** Narrow centered text column. Lots of vertical padding. No image. Three short paragraphs, each separated by clear spacing.

**German copy (use verbatim):**
```
Es gibt Dinge, die man besitzt, weil sie nützlich sind. Und Dinge, die man besitzt, weil sie einen heraushebt.

Eine ESP gehört zur zweiten Art. Handgefertigt in Japan, in einer Seltenheit, die sich nicht an ihrem Nutzen misst.

Sie zieht Blicke auf sich. Und auf den, dem sie gehört.
```

**English (intent only):**
> There are things you own because they're useful. And things you own because they set you apart.
> An ESP belongs to the second kind. Handcrafted in Japan, in a rarity not measured by its usefulness.
> It draws attention. And onto the one it belongs to.

---

### SECTION 3 — THREE TIERS

**Layout:** Three columns side by side (desktop) / stacked (mobile). Each column: one image on top, a short heading, 1–2 lines of text. Keep equal height, generous gutters.

**Section heading (German, verbatim):**
```
Drei Wege zu Ihrer Gitarre
```
**English (intent):** "Three paths to your guitar."

**Images:** `tier-signatur.jpg`, `tier-kuratiert.jpg`, `tier-unikat.jpg`

**Column 1 — German (verbatim):**
```
Signatur
Die Modelle, die Legenden gespielt haben. Wer eine besitzt, teilt etwas mit den Größten ihres Fachs.
```
**English (intent):** *Signature* — The models that legends have played. To own one is to share something with the greatest in the field.

**Column 2 — German (verbatim):**
```
Kuratiert
Nach Ihren Vorstellungen gebaut – ein Stück, das es so nur ein einziges Mal gibt. Ihres.
 ```
**English (intent):** *Curated* — Built to your specifications — a piece that exists only once. Yours.

**Column 3 — German (verbatim):**
```
Unikat
Ein einziges Exemplar auf der Welt. Danach nie wieder.
```
**English (intent):** *One-of-a-kind* — A single example in the world. Never again after that.

---

### SECTION 4 — GALLERY

**Layout:** Calm image grid (suggest 6–8 images, 2–3 columns desktop, 1–2 mobile). Even spacing. Lazy-load. Optional lightbox on click (keep it minimal/elegant if used).

**Important art direction:** Guitars shown **in context** (loft, lobby, law office / upscale interiors) — **not** cut out on white backgrounds. The setting carries the status.

**Section heading (German, verbatim):**
```
Jede Gitarre erzählt eine Geschichte
```
**English (intent):** "Every guitar tells a story."

**Optional sub-line under the grid (German, verbatim):**
```
Fotografiert dort, wo sie hingehören.
```
**English (intent):** "Photographed where they belong."

**Images:** `gallery-01.jpg` … `gallery-08.jpg` (placeholder count; final set TBD by client).

---

### SECTION 5 — ABOUT ESP ("Die Manufaktur")

**Layout:** Full-width section, calm/dark background. Two-part: text block + one image (image right on desktop, below on mobile).

**Image:** ESP artist/guitar image. **See legal note in §5 of this doc before using any photo of a musician.** Safe default: a photo of the guitar (e.g. the Snakebyte signature model), file `esp-manufaktur.jpg`.

**Section heading (German, verbatim):**
```
Die Manufaktur
```
**English (intent):** "The Manufactory / The workshop."

**German copy (use verbatim):**
```
Seit den 1980er-Jahren baut ESP in Japan Instrumente für Gitarristen, die keine Kompromisse kennen. Die Modelle entstehen im ESP Custom Shop – von Hand, in kleinen Stückzahlen, für die anspruchsvollsten Spieler der Welt.

Zu ihnen gehören James Hetfield und Kirk Hammett von Metallica, die seit Jahrzehnten auf ESP vertrauen. Ihre Signaturmodelle werden nach ihren exakten Vorgaben gefertigt – dieselbe Handarbeit, die in jedem Stück steckt, das bei uns steht.
```

**English (intent only):**
> Since the 1980s, ESP has built instruments in Japan for guitarists who know no compromise. The models are made in the ESP Custom Shop — by hand, in small numbers, for the most demanding players in the world.
> Among them are James Hetfield and Kirk Hammett of Metallica, who have relied on ESP for decades. Their signature models are made to their exact specifications — the same handwork that goes into every piece we present.

---

### SECTION 6 — CLOSING / CTA

**Layout:** Full-width, quiet background. Centered two-line message + primary button. This is the main conversion moment.

**German copy (use verbatim):**
```
Diese Stücke sind selten – und für einen kleinen Kreis bestimmt.

In einem persönlichen Gespräch finden wir das eine, das zu Ihnen gehört. Kostenlos, unverbindlich, diskret.

[Button] Beratung buchen
```

**English (intent only):**
> These pieces are rare — and meant for a small circle.
> In a personal conversation, we find the one that belongs to you. Free, no obligation, discreet.
> [Button] Book a consultation

**Button behavior:** Same as hero (booking modal or scroll to contact).

---

### SECTION 7 — CONTACT / FOOTER

**Layout:** Simple, minimal. No large multi-field form. Prefer a short "request a callback" (name + phone/email) or direct contact details. Keep it uncluttered.

**German copy (use verbatim):**
```
Ben Klempel
[Telefon] · [E-Mail]
Auf Wunsch persönliche Vorführung.
```

**English (intent only):**
> Ben Klempel
> [Phone] · [Email]
> Personal viewing on request.

**Contact fields to fill in (from client):**
- Phone: _[client to provide]_
- Email: _[client to provide]_

---

## 4. Booking / CTA logic (needs a decision from client)

Both primary buttons ("Kostenlose Beratung anfragen" and "Beratung buchen") should do the **same** thing. Options — confirm with client which to implement:
- **(A)** Embedded scheduling tool (e.g. Calendly) opened in a modal.
- **(B)** Minimal request form (Name + Phone/Email + optional message) → email to Ben Klempel.
- **(C)** Simple scroll-to-contact with click-to-call / click-to-email.

Recommendation for this audience: keep it light — a short callback request (B) or (C), not a long form.

---

## 5. Legal / asset notes (important)

- **Musician photos (Hetfield / Hammett):** Concert and press photos are almost always copyrighted, and using a public figure's name/likeness carries personality-rights considerations. Do **not** pull a live photo from the web. Use official ESP press/media-kit assets (client is an ESP partner and may have access) or properly licensed agency images. Lowest-risk option: show the **guitar** (e.g. the Snakebyte signature model) rather than the person.
- **ESP logo / brand usage:** Confirm the client has permission from ESP to use the ESP logo and the "Gallery Guitars" wording, and follow any brand guidelines ESP provides.
- **Image rights generally:** All gallery and hero images must be owned by the client or properly licensed.
- **Standard legal pages:** Add **Impressum** and **Datenschutzerklärung (DSGVO)** links in the footer — required for a commercial site in Germany. Copy to be supplied by client.
- **Cookie/consent:** If a scheduling embed or analytics is used, add a DSGVO-compliant consent banner.

---

## 6. Asset checklist (client to deliver)

- [ ] `hero-loft-snakebyte.jpg` — hero background (loft + Snakebyte)
- [ ] `tier-signatur.jpg`, `tier-kuratiert.jpg`, `tier-unikat.jpg`
- [ ] `gallery-01.jpg` … `gallery-08.jpg` (in-context interior shots)
- [ ] `esp-manufaktur.jpg` (guitar image, or cleared ESP press photo)
- [ ] ESP Gallery Guitars logo (vector: SVG preferred)
- [ ] Phone number + email for contact section
- [ ] Impressum + Datenschutz copy
- [ ] Booking-tool choice (see §4)

