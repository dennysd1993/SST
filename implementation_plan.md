# Implementation Plan for Training Section

## Goal Description
Create a high‑impact commercial web section titled **“Treinamentos das Normas Regulamentadoras”** with a subtitle, intro text, a commercial call‑to‑action, individual cards for each NR, a personalized training card, modalities, a highlighted commercial banner, and updates to the main navigation, hero indicators, and budget form. The design should be premium, using modern aesthetics (glass‑morphism, vibrant gradients, subtle micro‑animations) and be responsive.

## User Review Required
> [!IMPORTANT]
> The plan assumes a clean workspace with no existing HTML/CSS structure. If your site already has an `index.html`, navigation menu, hero section, and form files, please provide their paths so we can modify them instead of creating new ones.

> [!WARNING]
> – Confirm the folder where the new files should be placed (e.g., `training_section/`).
> – Confirm whether you want placeholder images generated now or will provide your own later.

## Open Questions
- **Existing site structure**: Do you have existing `index.html`, `style.css`, or a navigation/menu component that should be updated, or should we create a standalone page?
- **CSS framework**: Are you using any CSS framework (Bootstrap, Tailwind) or plain vanilla CSS?
- **Image assets**: Do you want AI‑generated placeholder images for the cards now (recommended) or will you supply real photos later?
- **Deployment**: Will the new page be linked from the main menu, or is it a separate page accessed via a direct URL?

## Proposed Changes
---
### New Directory: `training_section/`
- **[NEW] `training_section/index.html`** – Full HTML page containing:
  - Section header with title, subtitle, intro paragraph, and commercial callout.
  - Grid of NR cards (NR‑01, NR‑06, NR‑10, NR‑11, NR‑12, NR‑18, NR‑20, NR‑23, NR‑33, NR‑35).
  - Personalized training card.
  - Modalities section with visual icons.
  - Highlighted commercial banner with WhatsApp CTA button.
  - Footer with the required attribution.

- **[NEW] `training_section/style.css`** – Vanilla CSS implementing:
  - A dark‑mode friendly color palette (gradiated backgrounds, glass‑morphism card surfaces).
  - Responsive grid layout (CSS Grid / Flexbox).
  - Hover effects and subtle transition animations.
  - Typography using Google Font **Inter** (or Roboto) via `<link>`.
  - CSS variables for easy theme tweaking.

- **[NEW] `training_section/images/`** – Folder to store placeholder images for each NR card and modality icons.

---
### Navigation Update (if applicable)
- **[MODIFY] `index.html` (or appropriate navigation file)** – Add a new menu item **“Treinamentos”** linking to `training_section/index.html`.

---
### Hero Indicators Update (if applicable)
- **[MODIFY] `index.html` (or hero component)** – Replace the second indicator with **“Treinamentos das NRs”**.

---
### Budget Form Update (if applicable)
- **[MODIFY] `form.html` (or relevant form file)** – Add new `<option>` entries to the "Serviço de interesse" select element for each NR and the personalized training options.

## Verification Plan
### Automated Tests
- Run a simple HTTP server (`npx serve` or `python -m http.server`) and verify that `training_section/index.html` loads without console errors.
- Use a headless browser (e.g., `puppeteer`) to capture a screenshot of the page to ensure layout correctness.

### Manual Verification
- Open the page in Chrome/Edge on desktop and mobile viewports to confirm responsive design.
- Click each **SOLICITAR** button to verify the WhatsApp link opens correctly.
- Check that the navigation menu reflects the new **Treinamentos** item.
- Ensure the footer displays the required attribution text.

---
**Next Steps**
1. Receive your answers to the open questions above.
2. Generate placeholder images (if approved).
3. Create the files outlined in the plan.
4. Perform verification and share the final walkthrough.
