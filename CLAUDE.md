# Sharique Nazer: portfolio site

One-page portfolio for Sharique Nazer, a digital marketer in Doha, Qatar. Live at https://shariquenazer.vercel.app, moving to https://srqthemarketer.vercel.app (the page, `robots.txt` and `sitemap.xml` already use the new address).

This folder is a copy downloaded from the live site on 1 January 2027, not the original source project. It is plain HTML, CSS and compressed JavaScript with no build step. The edits since then are in the git history.

## Rules from the owner

1. Edit `index.html` and the CSS directly.
2. Leave the JavaScript in `assets` alone. If a change can't be done without it, say so first.
3. Check every change at phone width.

## Files

- `index.html`: all the page's text and structure
- `assets/index-B-ARkHLT.css`: all styles, compressed onto one line. Make small targeted edits; don't reformat or rename it.
- `assets/index-DdxzQQXg.js`: compressed script for the animations and video player. Don't edit.
- `assets/*.webp`: body parts of the animated figure, loaded by the script. Don't rename.
- `img/`, `video/`, `fonts/`, `og.jpg` (share image), `favicon.svg`, `robots.txt`, `sitemap.xml`
- `tools/check-phone.js`: the phone check. It was added to this copy and isn't part of the live site.
- `.vercelignore`: added to keep this file and the tools off the live site
- `vercel.json`: added so Vercel serves these files as they are, with no install or build

## Page order

Section ids: `top` (hero), `skills`, `statement`, `do` (What I do, 4 steps), `work` (9 cards), `edits` (4 videos), `career`, `contact`. The bar fixed to the bottom of the screen shows the position in the page.

Work cards, in order: `k-crm`, `k-compare` (ICON website), `k-ranks` (ICON SEO), `k-search` (Formost map), `k-ads` (ICON Meta Ads), `k-site` (Ethical Broker DXB), `k-image` (Savage Fitness), `k-growth` (Formost Google Ads), `k-tracking` (ICON tracking).

## Look

- Colours are variables in `:root`: `--graphite #1d1e20`, `--panel #2a2c2f`, `--line #45484d`, `--cream #f1ebdf`, `--dim #b3aea4`, `--red #ff4632`, `--coral #f58a6c`, `--teal #4fb3a5`, `--mustard #e2b13c`. Use these, not new colours.
- Cards take their colour from `c-cream`, `c-coral`, `c-teal` or `c-mustard`.
- Fonts: Anybody for headings (`--display`), Martian Mono for text (`--mono`), both served from `fonts/`.
- The main phone/desktop split is at 720px. Phone styles use `max-width:719px`, with an extra one at 345px.
- Copy is plain, short and in first person. Don't invent results or numbers.

## Easy to break

- The script finds elements by class. Don't rename or remove these in `index.html`: `.ads-in`, `.card`, `.card-in`, `.career`, `.clip`, `.clip-y`, `.close`, `.compare`, `.contact`, `.crec`, `.crm`, `.ct`, `.cut`, `.do`, `.dots`, `.edits`, `.end`, `.ev`, `.f-red`, `.fill`, `.fin`, `.flow`, `.growth`, `.hero`, `.in`, `.jc`, `.job`, `.lane`, `.lanes`, `.ln`, `.mover`, `.mq`, `.mq-set`, `.name`, `.nd`, `.pause`, `.ph`, `.phone`, `.play`, `.player`, `.portrait`, `.pulse`, `.q`, `.r1`, `.ranks`, `.row`, `.s1`, `.scrub`, `.search`, `.site`, `.skills`, `.statement`, `.step`, `.ticks`, `.track`, `.tracking`, `.txt`, `.v-auto`, `.view`, `.vis`, `.w`, `.work`. This list came from searching compressed code and may miss some, so keep other existing classes too.
- Each job in `career` has its text twice, in `.base` and `.fill`. Change both. Its `data-a`, `data-z` and `--a`, `--w` values set its place on the timeline.
- Each video needs `name.mp4`, `name-loop.mp4` and `name.webp`. The script works out the loop's name from the link.
- The `<html>` class is `motion` normally and `calm` with reduced motion, or if the script fails. Changes must work in both.
- The page description appears three times in the `<head>`: description, `og:description` and the JSON-LD block. The hero has similar wording. Keep them in step.
- Opening: a loader (`.loader` in `index.html`, styles at the end of the CSS) shows a realistic small figure of the owner inside a hologram shield. He turns once and checks his watch, nothing else: the owner did not want a zoom or an eye roll. One loop lasts 3.9 seconds. Then he leaps and the site's script plays its own animation: letters burst out and he jumps across them. The owner wants all of this, with natural proportions rather than a cartoon look.
- The script has him jump 8 times. The inline script takes out 2 jumps by getting hold of the animation through the script's own `?pause` setting, without changing the script file.
- The fake ad that used to open the site is not wanted. The script still expects its elements, so an empty, hidden `.ad` stays in `index.html`, and the inline script starts after the ad's time. Keep both.
- The inline script at the end of the `<head>` loads the main script. Visitors with reduced motion, or arriving on a link such as `#work`, skip the opening.
- `img/loader.webp` holds 37 pictures, 10 across and 4 down: 23 turning, 12 checking the watch, then a crouch and a leap. They were made from the owner's photo with ElevenLabs (Seedream 5.5, with the owner's approval), cut out and smoothed with in-between pictures. The untouched original is `tools/loader/figure-source.webp`. If the pictures change, the `turn` steps in the CSS must change too.
- In the career section, jobs come first and studies and languages (`.study`) come below them. The owner asked for that order.
- `img/mini-*.webp` are the same man cut into 11 body parts (from the loader's first picture). The inline script puts them, with their positions, on the figure that jumps on the letters, in place of the site script's painted parts. The owner wants both figures to be the same man.

## Check every change

Run `node tools/check-phone.js` (needs Playwright with Chromium). It tests 390px, 320px and 390px with reduced motion, and fails on script errors, missing files or sideways scrolling. Then look at the screenshots in `phone-check/` for the part that changed.

Work cards wipe in as you scroll, so a half-drawn card in a screenshot is normal.

## Going live

Edits here don't change the live site. It has to be deployed to Vercel. If the site is later redeployed from the original project, it will overwrite these edits unless they are made there too.
- `Sharique-Nazer-CV.pdf` is the owner's CV, linked from the intro and the contact section. The numbers under the intro (`.nums`) were given by the owner; keep them in step with the CV.
