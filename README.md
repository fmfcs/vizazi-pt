# vizazi.pt

The public site for vizazi, at **https://vizazi.pt**.

Right now it lists one property — a house in Algés/Dafundo, for long-term rent,
at [vizazi.pt/dafundo](https://vizazi.pt/dafundo/). The site is built so that
adding more later is a matter of adding folders, not restructuring anything.

Plain HTML, CSS and JavaScript. No build step, no dependencies, no framework.

## Layout

```
CNAME                     vizazi.pt — claims the domain for this repo
index.html                the root, deliberately blank for now
README.md                 this file
dafundo/                  one property -> vizazi.pt/dafundo/
  index.html              page shell — sections and the lightbox markup
  styles.css              all styling
  content.js              ALL text (EN + PT), photos, captions, contact, facts
  app.js                  rendering, language switch, filter, lightbox, video
  media/                  web-ready photos (generated — see below)
  media-source/           the original photos (git-ignored, back these up)
  tools/build-media.py    the image pipeline
```

**One folder per property, and the folder name is the URL.** `dafundo/` is
served at `vizazi.pt/dafundo/`. This comes from the folder, not the repo name —
renaming the repo would not move anything.

### The root is blank on purpose

`index.html` at the root is an empty page carrying `noindex`, so `vizazi.pt`
itself shows nothing and stays out of search results. With a single property
there is nothing for it to do, and every link that gets shared points straight
at `/dafundo/`.

Once there is more than one property, this is the file to turn into a real
landing page listing them. Until then, leaving it blank is better than shipping
a placeholder that looks unfinished.

## Adding another property

1. Copy `dafundo/` to a new folder named after the new URL, e.g. `cascais/`.
2. Replace `media-source/` with that property's photos and rewrite the `PHOTOS`
   list in `tools/build-media.py` (see [Photos](#photos)).
3. Rewrite `content.js` — it holds every visible string in both languages, the
   photo list and captions, the facts and the contact details.
4. Update the two absolute URLs in the `<head>` of `index.html`: `og:url` and
   `og:image` must point at the new folder (see [Link previews](#link-previews)).
5. Commit and push. It is live at `vizazi.pt/cascais/` within a minute or so.

Nothing is shared between properties yet — each folder is self-contained, which
keeps them independent at the cost of duplicated CSS and JS. If a third or
fourth property appears, that is the point to pull the shared parts up.

## Editing a listing

Everything a visitor reads lives in that property's **`content.js`** — both
languages, the photo captions, the facts strip and the contact details. Reload
the page after editing; there is no build step.

For Dafundo, contact is `dafundo@vizazi.pt` and WhatsApp `+351 915 559 977`.
The WhatsApp link opens with a short message already typed, in whichever
language the visitor is reading, and the email link prefills a subject.

### The facts strip

The row of numbers under the hero is generated from the `facts` object in
`content.js`, in the order written there. To add a row, add the key and a
matching label in both languages (`epc` needs `factEpc`); to remove one, delete
the key. A value is either a plain string, or an `{ en, pt }` pair when the
wording differs — as `rent` does, for `3,000 € / month` vs `3.000 € / mês`.
`null` renders as an em dash, so a half-filled field shows as visibly missing
rather than silently blank.

### Languages

Two, `en` and `pt`. On a first visit the site follows the browser's language
(Portuguese browsers get Portuguese, everyone else English), and after that it
remembers the visitor's choice in `localStorage`. The toggle sits in the header
and again in the footer.

Every string lives in `content.js` under `i18n.en` / `i18n.pt`. Both objects
must have the same keys.

## Photos

`media-source/` holds the originals. It is **git-ignored**, so keep your own
backup — a fresh clone cannot re-run the pipeline without it.

`tools/build-media.py` renames the files to readable names, orders them, and
writes two web sizes in both WebP and JPEG:

```
media/full/   1200px wide — the lightbox
media/thumb/   600px wide — the gallery grid
```

For Dafundo, WhatsApp had already capped the originals at 1200x1600, so
`media/full` is the same pixel size as the source and only re-encoded
(9.8 MB -> 5.9 MB). The real saving is `media/thumb`: the gallery grid comes to
about 1 MB of WebP, loaded lazily.

To re-run after adding, removing or reordering photos, edit the `PHOTOS` list in
`tools/build-media.py`, then:

```sh
python -m pip install Pillow      # once
python dafundo/tools/build-media.py
```

Then update the matching `photos` array in `content.js` — the two lists share
the same slugs and order.

### Link previews

`tools/build-media.py` also writes `media/social-card.jpg`, a 1200x630 landscape
crop (which source photo, and where to crop it, are the `SOCIAL_CARD` constants).
Every source photo is portrait and link previews crop to landscape, so it is
worth choosing that crop rather than letting each platform guess.

Two tags in the `<head>` of each property's `index.html` hard-code the full URL:
`og:url` and `og:image`. **These have to be absolute.** A relative `og:image`
silently breaks the WhatsApp and Facebook preview — which matters for a listing
people forward to each other. They are the only place a URL is hard-coded;
everything else is relative, which is why a property works from a subfolder
unchanged.

## Video

Dafundo has a YouTube tour (`E_9EA0qzRO8`). It is not embedded until the visitor
clicks play: until then the page shows one of the house photos with a play
button, so nothing is requested from YouTube and the page stays light. On click
it loads through `youtube-nocookie.com`.

That video has no high-resolution YouTube thumbnail (`maxresdefault` returns
404), which is why the still is one of our own photos — set by `videoPoster` in
`content.js`.

## Hosting

GitHub Pages, from this repo alone.

| Repo | Role |
|---|---|
| `fmfcs/vizazi-pt` | holds `CNAME`, serves everything under `vizazi.pt` |
| `fmfcs/fmfcs.github.io` | **not needed.** A leftover from the first setup, when the domain had to sit on the user site. It holds no `CNAME` and serves nothing but a placeholder at `fmfcs.github.io`. Safe to delete. |

`CNAME` at the repo root is what claims the domain. A custom domain can only
belong to one repo at a time, which is why the user site had to release it.

On the Free plan a Pages repo must be public — private-repo Pages needs a paid
plan. That has no effect on other private repos in the account.

Pushing to `main` redeploys, usually within a minute.

### DNS

`vizazi.pt` is on AWS Route 53, with four apex A records pointing at GitHub:

```
185.199.108.153   185.199.109.153   185.199.110.153   185.199.111.153
```

That is **one A record holding four values**, not four separate records. HTTPS
is enforced and the certificate renews itself.

To check a deploy before a DNS change has propagated, ask GitHub's servers
directly:

```sh
curl -H "Host: vizazi.pt" http://185.199.108.153/dafundo/
```

### The repo is public

Pages serves the whole repo, and the commit history is public. Worth knowing:

- `media-source/` is git-ignored, so the original photos are not published.
- The published photos carry no EXIF or GPS data — WhatsApp had already stripped
  it and the pipeline writes none.
- `tools/build-media.py` is reachable over the web. Harmless — no secrets — but
  it could move above the property folders if that ever matters.

## Local preview

```sh
npx http-server -p 8000 .      # then open http://127.0.0.1:8000/dafundo/
```

Opening `dafundo/index.html` straight from the filesystem also works.

Nothing here is GitHub-specific. Netlify, Cloudflare Pages or ordinary shared
hosting would all serve this repo as-is; `media-source/` and `tools/` are not
needed at runtime.
