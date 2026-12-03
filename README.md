# website

Hand-written HTML and CSS, no framework, with a light and dark theme switcher.

**Status:** Live at https://gustawjurkowski.dev

## Why I built it

I work mostly on backend systems in Python, and frontend was the part of my CV I felt least sure about. So I started with the basics: one page, written by hand, where I can explain every line. It's also the home for the projects I build next.

## Stack

- **HTML:** semantic elements (`<main>`, `<h1>`, `<dl>`, a real `<button>`), checked with the W3C validator.
- **CSS:** custom properties, flexbox, grid, `light-dark()` for the two themes, media queries for phones and reduced motion. Colours from Catppuccin: Macchiato for dark, Latte for light.
- **JavaScript:** one small script for the theme switcher. No libraries.
- **GitHub Pages:** hosting, with a custom domain and HTTPS.

## How it works

```
index.html   the page, plus a tiny inline script in <head>
style.css    all styles
theme.js     the theme switcher button
CNAME        tells GitHub Pages which domain this repository serves
```

There's no build step: the files in this repository are exactly what the browser gets.

The theme works in three layers:

1. **CSS only:** every colour is a `light-dark(latte, macchiato)` pair, and `color-scheme: light dark` lets the visitor's system setting pick one. This works without any JavaScript.
2. **Inline script in `<head>`:** if the visitor chose a theme before, it sets `data-theme` on `<html>` before the page is first painted, so there's no flash of the wrong theme.
3. **`theme.js` (deferred):** shows the button, switches `data-theme` on click, saves the choice in `localStorage`, and announces the change to screen readers.

## Running it

Requirements: Python 3, for a local web server. Any static file server works.

```bash
git clone https://github.com/gjurkows/website.git
cd website
python3 -m http.server 8000
```

Then open http://localhost:8000. There are no tests; I check changes with the W3C validator and in the browser.

## Decisions

- **Plain HTML and CSS, no framework or build step:** the point was to learn the platform itself. The cost: anything shared between pages (a header, say) will have to be copied by hand once there's more than one page. That's when I'll look at a static site generator.
- **Two layers of CSS variables:** palette colours (`--base`, `--green`…) and roles (`--bg`, `--accent`…). Rules only use roles, so adding the light theme meant changing the palette, not the rules.
- **`light-dark()` instead of a media query:** each colour is written once, side by side for both themes. The cost: browsers older than about 2024 don't support it.
- **First visit follows the system, the button overrides it:** the choice is saved in `localStorage`, not a cookie, because the site is static and no server would ever read a cookie.
- **The button is hidden until `theme.js` runs:** if JavaScript is off or the script fails, visitors don't see a button that does nothing, and the page still follows their system theme.

## What I learned

- **DNS, email and HTTPS:** pointing a domain at GitHub Pages (A, AAAA and CNAME records), verifying the domain, and enforcing HTTPS. Setting up an email address at the domain with MX, SPF, DKIM and DMARC records, and keeping those intact while changing the website's records.
- **The cascade:** two rules with the same selector are settled by order, a media query adds no specificity, and an invalid declaration (I once wrote `position: absolute top right`) is silently dropped. DevTools crosses it out.
- **Scripts and page loading:** a `defer` script runs after the first paint can already have happened, which causes a flash of the wrong theme. A tiny blocking script in `<head>` fixes it, and splitting the work between the two scripts means each part still works if the other fails.
- **Small JavaScript bugs that don't throw:** reading a value without assigning it, and a typo in a storage key (`"theem"`), both fail silently. A shared constant turns a typo into a visible error.
- **Accessibility basics:** a real `<button>` gets keyboard support for free, `aria-label` and visible text should match, and a `role="status"` live region lets screen readers hear changes that are only visual.

## What's next

- A projects section on the home page.
- A favicon and link previews (Open Graph tags).
- A Lighthouse audit, and fixing contrast: in the light theme the muted text is 4.4:1, just under the 4.5:1 that WCAG AA asks for.
