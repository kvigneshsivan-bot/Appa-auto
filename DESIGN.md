Website Design Proposal — அப்பா ஆட்டோ

Goal
- Modern, accessible, mobile-first landing page for local vehicle booking.

Color Palette
- Primary: #2C3E50 (Deep Blue)
- Accent: #F39C12 (Warm Amber)
- CTA / Success: #27AE60 (Green)
- Background: #F8F9FA (Light Gray)
- Card / Surface: #FFFFFF (White)
- Muted Text: #555555

Typography
- Headings: 'Poppins', system-ui fallback; heavy weight for hero
- Body: 'Inter' or system sans-serif; comfortable 16px base
- Sizes: H1 48/32/28 (desktop/tablet/mobile), body 16px, form labels 14px

Layout & Structure
- Sticky top navigation with logo left, nav links right; collapse to hamburger on small screens.
- Full-bleed hero with gradient background, short Tamil headline, one primary CTA button.
- Feature cards grid (3 columns desktop → 1 column mobile) for trust signals.
- Vehicles gallery as card grid with image, badge, short specs, and "Book" button.
- Central booking card (max-width 700px) with clear required fields, big primary action.
- Contact / location / footer sections with clear contrasts.

Components
- Navbar: subtle shadow, active link highlight using accent color.
- Hero CTA: large rounded button using Accent; secondary action under it.
- Vehicle Card: image (cover), badge (top-right), quick specs row, accessible alt text.
- Booking Form: grouped fields, inline validation messages, success toast after submit.
- Modal: centered upload modal with clear close affordance.

Interactions & Feedback
- Smooth scroll for anchors (already present).
- Toast notifications for submit flow; show distinct state when WhatsApp fallback used.
- Micro-animations: card lift on hover, image zoom on hover, fade-in on scroll.

Accessibility
- All images with alt text, labels tied to inputs, 3:1 contrast for text on colored backgrounds, keyboard focus states for all interactive elements.

Assets / Icons
- Use Font Awesome (existing) or switch to Heroicons for lighter footprint.
- Vehicle images: consistent 4:3 or 16:9 crops.

Receiver Notification UX (brief)
- When user submits, try open WhatsApp via `wa.me`.
- If popup blocked / WhatsApp not available, show modal fallback offering:
  - Copy message text button
  - "Send SMS" (requires backend/SMS provider) or "Send Email"
  - Display a badge on booking confirmation: "Sent via WhatsApp" or "Sent via SMS"

Implementation Steps (optional)
1. Add CSS variables and revise `styles.css` to reflect palette & typography.
2. Tweak `index.html` semantics: use `<header>`, `<main>`, `<section>` landmarks.
3. Add accessible toasts and a fallback modal in `script.js` for non-WhatsApp flows.
4. Replace inline icons with semantic elements and aria labels.
5. Test on mobile and run Lighthouse for accessibility/performance.

Want me to implement this design now by updating `styles.css` and small HTML tweaks in `index.html`, or would you prefer a visual mockup first?