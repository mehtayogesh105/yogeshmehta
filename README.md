# Yogesh Mehta — portfolio site

A static portfolio: `index.html`, `style.css`, `script.js`, plus `assets/`. No build step, no framework,
no dependencies to install. Drop the folder on any static host and it works.

Live domain the metadata points at: **https://yogeshmehta.vercel.app/**

---

## What's in here

```
index.html              the page
style.css               all styles (retheme from the :root block at the top)
script.js               menu, click-to-load players, footer year
favicon.svg             browser tab icon
favicon-32.png          fallback icon
apple-touch-icon.png    iOS home-screen icon
robots.txt              allow all + sitemap pointer
sitemap.xml             one URL
assets/img/
  hero-520/760/1040     portrait, AVIF + WebP + JPEG
  about-480/720         black-and-white portrait, AVIF + WebP + JPEG
  work-<slug>-640/1280  video posters, WebP
  og-1200.jpg           1200×630 share card for WhatsApp / social
```

## Deploy

1. Drag the folder onto Vercel (or Netlify, Cloudflare Pages, GitHub Pages). Nothing to configure.
2. If the domain changes, update it in four places:
   - `index.html`: `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, and the JSON-LD `url`
   - `robots.txt`: the `Sitemap:` line
   - `sitemap.xml`: the `<loc>`
   - `assets/img/og-1200.jpg`: regenerate if the URL is printed on it

## Things to edit

**Phone number.** It appears in 6 links, all as `https://wa.me/9779825368438` (header, hero, mobile menu,
contact list, footer, floating button). Search for `9779825368438` and replace all.

**Email.** `mehtayogesh004@gmail.com` appears in the mobile menu, contact list, footer and JSON-LD.

**Instagram.** `https://www.instagram.com/yogeshmehta_` appears in the contact list only.

**Adding a video.** Copy one `<article class="work-card">` block and change:
- `data-video-id` on `.work-frame` (the YouTube ID)
- `data-video-title` (used as the player's accessible title)
- the poster `src` / `srcset`, `alt`, `width`/`height`
- the tag line, title, views and the "Watch on YouTube" href

The player is not loaded until someone clicks the poster, so extra cards cost almost nothing.

**Posters.** Download `https://i.ytimg.com/vi/<ID>/maxresdefault.jpg` and save it as WebP at 1280 and 640
wide. If a video has no `maxresdefault`, use `hq720.jpg` or `sddefault.jpg`.

## Deliberate choices

- **No contact form.** The old form was a `setTimeout` that showed "Message Sent!" and sent nothing. It is
  replaced with a WhatsApp row, an email row and an Instagram row, all real links. If you later want a form,
  point a Formspree endpoint at a `<form>` and keep the direct links as the fallback.
- **No showreel video.** There is no video file to host, so the hero is the portrait with a static treatment
  rather than a `<video>` that can 403.
- **No testimonials, no stat counters, no Instagram grid.** Nothing real was available for them.
- **YouTube is not linked** as a personal channel. The featured work links to Project Kura,
  which is where the videos actually live.

## Performance notes

- Hero image: 11.5 MB JPEG → 101 KB AVIF at 1040px, 25 KB at 760px, 13 KB at 520px, served by `srcset`.
- Font Awesome removed (was a whole icon font for a handful of icons); icons are now inline SVG.
- The 2.5s forced loader is gone.
- Video posters are `loading="lazy"`; YouTube embeds load only on click, from `youtube-nocookie.com`.
- No JavaScript is required to read the page. Without JS the mobile menu renders inline as a link list.

## Accessibility

- Body text is `#4F5455` on cream and beige: 5.73:1 on the beige sections (the old `#5F6465` was 4.48:1).
- Real `<button>` for the mobile menu with `aria-expanded` / `aria-controls`, Escape to close, focus returned
  to the button.
- Visible `:focus-visible` rings, skip link, `prefers-reduced-motion` respected, keyboard-operable players.
