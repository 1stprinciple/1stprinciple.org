# [1stprinciple.org](https://1stprinciple.org)

Personal notes and interactive physics experiments built with Astro, Preact, and Mafs.

## Local development

Use Node.js 22.12+ and run `npm ci`, then `npm run dev`. Restart the dev server after editing demo files to refresh the staged copies. Run `npm run build` to generate the static site in `dist/` and `npm run preview` to review it.

Edit the shared bio and social links in src/components/Bio.astro. The display name and navigation live in src/layouts/Site.astro. Change shared colors and fonts in public/assets/theme.css and page styles in public/assets/site.css.

## Add a post

Create posts/my-article/index.md. Use a unique lowercase folder name with hyphens. Its name becomes the URL. Use `category: "fun-ideas"` for /fun-ideas/ and the three most recent homepage entries or `category: "demo"` for the Playground at /demo/. Both lists sort by date. A demo can be plain Markdown, a static illustration, a tool, or an animation. For a demo, add a small static preview.svg next to index.md. The build inlines this file directly into the page, so use trusted SVG markup without scripts or external resources. Omit the preview for a generic symbol. Interactive demos load only on the post page.

```md
---
title: "A new experiment"
summary: "One sentence for the index."
date: "2026-12-23"
category: "fun-ideas"
artifact: true
---

Optional Markdown introduction.
```

- For a full Claude article, put its exported index.html and related files under posts/my-article/artifact/. Keep relative paths intact. The page appends the isolated article after your Markdown. For an inline visualization, omit the artifact field and place the iframe below between Markdown paragraphs. See posts/ptolemys-fourier-machine.

```html
<iframe class="artifact" loading="lazy" title="Interactive figure" sandbox="allow-scripts" src="/demos/my-article/artifact/index.html"></iframe>
```

- For a plain essay, omit the artifact field.

## Add a Mafs scene

Put scene.tsx beside index.md. Set category to "demo" to include the post on /demo/ and omit the artifact field. Export a default Preact component. The build bundles each scene independently and generates demo.html. Existing standalone demo.html files are also supported.

Import geometry and plots directly from mafs. The iframe loads a shared Mafs and Preact runtime. The Scene grid is 360 units wide with the origin in the top left. Use negative y values for Mafs objects below the origin and positive y values for SVG annotations. The projectile in posts/motion uses the same position function for its Mafs curve and moving point.

Use Scene and Slider for the view and controls. Use useTimeline(duration) for playback in seconds or useSpring(target) for a smoothly animated value. Both pause offscreen. See posts/lever for a short example and posts/oscillator for dragging, a spring and a live plot. Run npm run check:scenes to type-check all scenes.

Place this iframe between Markdown paragraphs, replacing my-article with your folder name.

```html
<iframe class="experiment" sandbox="allow-scripts" title="Description of the animation" src="/demos/my-article/demo.html"></iframe>
```

Use trusted Markdown and keep private files out of the published folders. The sandbox allows scripts and restricts same-origin access and storage.

## Styling Claude exports

The build adds the shared theme, public/assets/artifact.css and an optional post-specific theme.css to the rendered copy. Keep the source export intact. Check the result on desktop and mobile. Use theme.css beside index.md to adapt custom selectors, remove duplicate headings or adjust margins. Colors hard-coded into canvas drawing functions need changes to that drawing code.

Suggested instructions for new exports

> Return a complete responsive HTML document with inline scripts. Omit page navigation and the main title. Use natural document height so the parent can measure it. Use CSS variables --bg, --surface, --ink, --ink2, --border, --s1, --display and --text with fallback values. Read canvas colors with getComputedStyle. Avoid external fonts.
