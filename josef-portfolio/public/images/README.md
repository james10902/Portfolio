# Josef S. Muronga — Portfolio Site

This is the personal portfolio of **Josef S. Muronga**, a Full-Stack Developer, Automation Engineer, and BSc Computing student at the University of Namibia (UNAM), based in Windhoek, Namibia.

## What the Site Is

A production-grade personal portfolio built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. It showcases Josef's skills, projects, work experience, and engineering philosophy — and includes a downloadable résumé.

### Sections

| Section | Description |
|---|---|
| **Hero** | Animated introduction with Josef's name, rotating titles, and a call-to-action |
| **About** | Bio, photos, stats (3+ years experience, 4+ projects shipped), and engineering values |
| **Tech Stack** | Full skill breakdown across Languages, Frontend, Backend, Automation/AI, and Systems |
| **Projects** | Featured work including Porky's Meat Market, J.A.R.V.I.S. AI Assistant, and a BI Dashboard |
| **Experience** | Timeline of roles at UNAM and MDC Distribution Centre |
| **Resume** | One-click PDF download via `/api/resume` |
| **Contact** | Email, phone, GitHub, and LinkedIn links |

---

## Images in This Directory

| Filename | Used In | Description |
|---|---|---|
| `hero-1.jpg` | Hero section (right panel) | Portrait photo — navy suit against corrugated metal wall |
| `hero-2.jpg` | Alternate hero | Grey three-piece suit with newsboy cap |
| `about-coding.jpg` | About section (top photo) | Candid coding photo at a café/KFC with laptop |
| `about-formal.jpg` | About section (bottom photo) | Professional portrait — face should be clearly visible |

## Recommended Image Specs

- **hero-1.jpg / hero-2.jpg**: Portrait orientation, min 800×1000px, JPG/WebP
- **about-coding.jpg**: Landscape orientation, min 1200×900px, JPG/WebP
- **about-formal.jpg**: Portrait orientation, min 600×800px — ensure the face is centered in the upper half of the frame
- Compress all images to <500KB each for optimal performance

## Notes

- Next.js `next/image` handles automatic optimization, resizing, and lazy loading
- Images are served from `/public/images/` and referenced as `/images/filename.jpg`
- The `about-formal.jpg` image uses `object-position: top` so the face is always visible regardless of crop
- If an image is missing, the page will show a broken image — ensure all files are present before deploying
