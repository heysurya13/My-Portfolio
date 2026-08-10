# Surya T Shaji — Portfolio

A premium, animation-rich developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, and **React Three Fiber**.

Live section flow: Preloader → Hero → About → Experience Timeline → Skills → Featured Projects → Services → Achievements → Testimonials → Tech Stack → Contact → Footer.

---

## 1. Getting started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open the site
# http://localhost:3000
```

**Requirements:** Node.js 18.17+ (Next.js 14 requirement).

### Other scripts

```bash
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # lint the project
```

### Deploying

The project is zero-config for [Vercel](https://vercel.com):

```bash
npx vercel
```

Push to GitHub and import the repo in Vercel, or run the CLI command above from the project root.

---

## 2. Folder structure

```
portfolio/
├── app/
│   ├── layout.tsx        # Root layout — fonts, metadata, mounts <CustomCursor/>
│   ├── page.tsx           # Assembles every section in order, gates on preloader
│   └── globals.css        # Tailwind directives + shared utility classes (.glass, .eyebrow, etc.)
├── components/
│   ├── Preloader.tsx
│   ├── Navbar.tsx
│   ├── CustomCursor.tsx
│   ├── About.tsx
│   ├── Timeline.tsx
│   ├── Services.tsx
│   ├── Achievements.tsx
│   ├── Testimonials.tsx
│   ├── TechStack.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── Hero/
│   │   ├── Hero.tsx           # Hero layout + copy
│   │   ├── HeroScene.tsx      # React Three Fiber floating 3D objects
│   │   └── ParticleCanvas.tsx # Canvas particle field (reused by Preloader too)
│   ├── Projects/
│   │   ├── Projects.tsx
│   │   └── ProjectCard.tsx
│   ├── Skills/
│   │   ├── Skills.tsx
│   │   └── SkillRing.tsx      # Animated SVG progress ring
│   └── ui/
│       ├── Reveal.tsx          # Scroll-triggered fade/slide-up wrapper (Framer Motion)
│       ├── GlassCard.tsx
│       └── SectionHeading.tsx
├── data/                   # All copy & content lives here — edit these, not the components
│   ├── nav.ts
│   ├── timeline.ts
│   ├── skills.ts
│   ├── projects.ts
│   ├── services.ts
│   └── misc.ts             # achievements, testimonials, tech stack, contact info
├── hooks/
│   ├── useMagnetic.ts       # Magnetic hover-pull effect (GSAP)
│   └── useCounter.ts        # Count-up-on-scroll-into-view
├── lib/
│   ├── utils.ts             # `cn()` classnames helper
│   └── animations.ts        # Shared Framer Motion variants
├── public/
│   ├── images/              # Portrait, project screenshots, OG image
│   ├── icons/                # Favicons / tech logos if you swap lucide-react out
│   └── models/                # .glb/.gltf files if you extend the 3D scene
├── tailwind.config.ts        # Color tokens, fonts, keyframes
├── next.config.js
└── package.json
```

---

## 3. Design tokens

Defined in `tailwind.config.ts`, used as Tailwind utility classes (`bg-bg`, `text-accent`, `bg-gradient-primary`, etc.):

| Token       | Hex       | Usage                        |
|-------------|-----------|-------------------------------|
| `bg`        | `#050816` | Page background               |
| `card`      | `#111827` | Card surfaces                 |
| `primary`   | `#4F46E5` | Gradient start, primary CTA   |
| `accent`    | `#06B6D4` | Links, highlights, rings      |
| `secondary` | `#9333EA` | Gradient end, achievements    |
| `text`      | `#FFFFFF` | Body text                     |
| `muted`     | `#94A3B8` | Secondary/supporting text     |

**Typography** — set up in `app/layout.tsx` via `next/font/google`:
- **Display:** Bricolage Grotesque (`font-display`) — headings
- **Body:** Inter (`font-body`) — paragraphs, UI copy
- **Mono:** JetBrains Mono (`font-mono`) — eyebrows, labels, stats, code-flavored details

Heading sizes are `clamp()`-based responsive scales: `text-h1` (96px→51px), `text-h2` (58px→38px), `text-h3` (32px→21px).

---

## 4. Editing content

Everything editable lives in `/data`. You won't need to touch component code to update copy:

- **Name, role, resume link, buttons:** `components/Hero/Hero.tsx` (kept inline since it's one-off hero copy)
- **Nav links:** `data/nav.ts`
- **Timeline entries:** `data/timeline.ts`
- **Skills + percentages:** `data/skills.ts`
- **Projects (title, tags, image, links):** `data/projects.ts`
- **Services:** `data/services.ts`
- **Achievements, testimonials, tech stack, contact info/socials:** `data/misc.ts`

Replace the Unsplash placeholder URLs in `data/projects.ts` and `components/About.tsx` with your own images in `public/images/`, then update the `src` to `/images/your-file.jpg`.

Add your résumé PDF at `public/resume.pdf` — the hero "Download Resume" button already points there.

---

## 5. Wiring the contact form

The form in `components/Contact.tsx` currently only simulates a send (shows "Sent ✓" for UI purposes). To make it functional:

1. Create an API route: `app/api/contact/route.ts`
2. Use a provider like [Resend](https://resend.com) or [Nodemailer](https://nodemailer.com) to send the email
3. In `Contact.tsx`, replace the `onSubmit` handler's `setTimeout` with a real `fetch('/api/contact', { method: 'POST', body: ... })` call
4. Add any required secrets to `.env.local` (see `.env.example` for the expected shape)

---

## 6. Notes on the 3D scene

`components/Hero/HeroScene.tsx` renders three floating shapes (icosahedron, torus, octahedron) using `@react-three/fiber` + `@react-three/drei`'s `<Float>` and `<MeshDistortMaterial>`. It's dynamically imported with `ssr: false` in `Hero.tsx` since WebGL requires the browser.

To keep performance solid on lower-end devices, you can:
- Drop the shape count from 3 to 1–2
- Lower `dpr` in the `<Canvas>` props (already capped at `[1, 1.5]`)
- Swap in your own `.glb` model via `useGLTF` from `@react-three/drei` (drop the file in `public/models/`)

---

## 7. Accessibility & polish checklist

- [ ] Add real `alt` text once real images are in place
- [ ] Confirm color contrast on `muted` text against `bg` for body copy
- [ ] Test keyboard navigation (custom cursor is hidden on touch/narrow viewports via `md:` breakpoint, native cursor returns)
- [ ] Respect `prefers-reduced-motion` if you want to gate the heavier GSAP/Framer animations for users who request it
- [ ] Replace placeholder social links, email, and phone number in `data/misc.ts`

---

## 8. Tech stack summary

| Layer        | Choice                                  |
|--------------|-------------------------------------------|
| Framework    | Next.js 14 (App Router)                   |
| Language     | TypeScript                                |
| Styling      | Tailwind CSS                              |
| Animation    | Framer Motion (scroll reveals, carousel) + GSAP (cursor, magnetic buttons, preloader) |
| 3D           | React Three Fiber + Drei                  |
| Icons        | lucide-react                              |
| Particles    | Hand-rolled canvas (lightweight, no extra runtime dependency) |
| Deployment   | Vercel                                    |
