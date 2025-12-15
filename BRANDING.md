# Wassel Brand Identity & Design System Guidelines

This document is the single source of truth for the Wassel brand identity and user interface design. Following these guidelines ensures a consistent, professional, and trustworthy experience for all our users.

## 1. Brand Mission & Voice

- **Mission:** To connect people with safe, affordable, and reliable transportation, making travel simple and accessible for everyone.
- **Voice & Tone:**
    - **Reliable & Trustworthy:** Our language is clear, direct, and honest. We provide assurance and build confidence.
    - **Friendly & Approachable:** We are warm and welcoming. Our tone is conversational and helpful, never robotic.
    - **Modern & Simple:** We get straight to the point. Our UI and language are clean, intuitive, and uncluttered.

## 2. Logo

- **Primary Logo:** `[Link to Primary Logo Asset]`
- **Icon/Mark:** `[Link to Icon Asset]`
- **Usage:** Use the primary logo in main branding contexts (e.g., landing page hero). Use the icon mark for smaller spaces like favicons or avatars.

---

## 3. Color Palette

Our color palette is designed to be modern, energetic, and accessible. All colors are defined in `tailwind.config.ts` and should be used via their semantic names (e.g., `bg-primary`, `text-destructive`).

### Primary Colors
- **Primary:** `(primary)` The main brand color for calls-to-action, links, and highlights. It should be energetic and attention-grabbing.
    - *Suggested Hex:* `#00A79D` (A vibrant Teal)
- **Primary Foreground:** `(primary-foreground)` Text or icons that sit on top of the primary color.
    - *Suggested Hex:* `#FFFFFF` (White)

### Secondary & Accent Colors
- **Secondary:** `(secondary)` For less-prominent components and secondary actions.
    - *Suggested Hex:* `#F3F4F6` (A light Gray)
- **Accent:** `(accent)` For elements that need to stand out without using the primary color.
    - *Suggested Hex:* `#E5E7EB` (A slightly darker Gray)

### Functional Colors
- **Success:** `(success)` For successful operations, confirmations, and positive feedback.
    - *Suggested Hex:* `#22C55E` (Green)
- **Destructive:** `(destructive)` For error messages, deletion confirmation, and critical warnings.
    - *Suggested Hex:* `#EF4444` (Red)
- **Warning:** `(warning)` For non-critical warnings and alerts.
    - *Suggested Hex:* `#F97316` (Orange)

### Neutral Colors
- **Background:** `(background)` The primary background color of the app.
    - *Suggested Hex:* `#FFFFFF` (White)
- **Foreground:** `(foreground)` The default text color.
    - *Suggested Hex:* `#09090B` (Near Black)
- **Card/Muted:** `(card, muted)` For card backgrounds and muted text.
- **Border:** `(border)` The default color for borders and separators.

---

## 4. Typography

Consistency in typography is key to a clean UI. Our font is chosen for its clarity and modern feel.

- **Font Family:** **Inter**. It is a clean, highly-readable sans-serif font suitable for UIs. (This can be imported from Google Fonts).
- **Typographic Scale:** Use utility classes that correspond to a defined scale.
    - `text-4xl`, `text-3xl`: For page titles and hero sections (H1, H2).
    - `text-2xl`, `text-xl`: For section titles (H3, H4).
    - `text-lg`: For sub-headings.
    - `text-base`: For default body text (p).
    - `text-sm`, `text-xs`: For captions, labels, and helper text.

---

## 5. Spacing & Layout

We use a 4-point grid system. All padding, margins, and gaps should use multiples of 4px, which corresponds to Tailwind's default spacing scale.

- **Rule:** Do **not** use arbitrary values (e.g., `margin-top: 13px`). Always use theme values (e.g., `mt-2`, `p-4`, `gap-8`).
- **Layout:** Main content containers should have a max-width to ensure readability on large screens (e.g., `max-w-7xl` in Tailwind).

## 6. Iconography

- **Library:** **Lucide Icons** (`lucide-react`) is our official icon library.
- **Style:** Use a consistent `strokeWidth` (e.g., `1.5` or `2`) for all icons.
- **Size:** Use standard sizes that align with text sizes (e.g., `h-4 w-4` for icons inside buttons, `h-6 w-6` for section icons).

## 7. Component Style (The "Wassel" Look)

- **Borders:** Components have a subtle border-radius for a soft, modern feel. A radius of `md` or `lg` from Tailwind's theme is standard.
- **Shadows:** Use subtle shadows (`shadow-sm` or `shadow-md`) to create depth, especially for cards and modal dialogs.
- **Buttons:**
    - **Primary:** Solid `bg-primary` color.
    - **Secondary:** `bg-secondary` with `text-secondary-foreground`.
    - **Destructive:** `bg-destructive` color.
    - **Ghost/Link:** No background, used for tertiary actions.
