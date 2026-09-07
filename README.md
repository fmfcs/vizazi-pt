# House in Dafundo — rental listing site

A static site (plain HTML, CSS and JavaScript) showing the house photos and the
video tour, in English and Portuguese. No build step, no dependencies, no
framework — open `index.html` and it works.

## Editing the content

Everything a visitor reads lives in **`content.js`** — both languages, the photo
captions, the facts strip and the contact details. Reload the page after editing;
there is no build step.

Contact is `dafundo@vizazi.pt` and WhatsApp `+351 915 559 977`. The WhatsApp link
opens with a short message already typed, in whichever language the visitor is
reading, and the email link prefills a subject.

### The facts strip

The row of numbers under the hero is generated from the `facts` object in
`content.js`, in the order written there. To add a row, add the key and a
matching label in both languages (`epc` needs `factEpc`); to remove one, delete
the key. A value is either a plain string, or an `{ en, pt }` pair when the
wording differs — as `rent` does, for `3,000 € / month` vs `3.000 € / mês`.
`null` renders as an em dash, so a half-filled field is visible rather than
silently blank.

## Files

```
index.html      page shell — sections and the lightbox markup
styles.css      all styling
content.js      ALL text (EN + PT), photo list and captions, contact, facts
app.js          rendering, language switch, gallery filter, lightbox, video
media/          web-ready photos (generated — see below)
media-source/   the original WhatsApp photos (git-ignored, keep a backup)
tools/          the image pipeline
```

## Language handling

Two languages, `en` and `pt`. On a first visit the site follows the browser's
language (Portuguese browsers get Portuguese, everyone else gets English), and
after that it remembers the visitor's choice in `localStorage`. The toggle sits
in the header and again in the footer.

Every string lives in `content.js` under `i18n.en` / `i18n.pt`. Both objects
must have the same keys.

## Photos

`media-source/` holds the 27 original WhatsApp files. It is **git-ignored**, so
keep your own backup — a fresh clone cannot re-run the pipeline without it.
`tools/build-media.py` renames the files to readable names, orders them, and
writes two web sizes in both WebP and JPEG:

```
media/full/   1200px wide — the lightbox
media/thumb/   600px wide — the gallery grid
```

WhatsApp had already capped the originals at 1200x1600, so `media/full` is the
same pixel size as the source and only re-encoded (9.8 MB -> 5.9 MB). The real
saving is `media/thumb`: the gallery grid is about 1 MB of WebP, loaded lazily.

To re-run after adding, removing or reordering photos, edit the `PHOTOS` list in
`tools/build-media.py`, then:

```sh
python -m pip install Pillow      # once
python tools/build-media.py
```

Then update the matching `photos` array in `content.js` — the two lists share
the same slugs and order.

## Video

The YouTube tour (`E_9EA0qzRO8`) is not embedded until the visitor clicks play:
until then the page shows one of the house photos with a play button, so nothing
is requested from YouTube and the page stays light. On click it loads through
`youtube-nocookie.com`.

That video has no high-resolution YouTube thumbnail (`maxresdefault` returns
404), which is why the still is one of our own photos — set by `videoPoster` in
`content.js`.

## Publishing on GitHub Pages at vizazi.pt/dafundo

Every path in the site is relative, so it runs from a subfolder unchanged.
Verified by serving it at `/dafundo/`.

**On the Free plan, a Pages repository must be public.** Private-repo Pages
needs a paid plan. Making this one repo public has no effect on the private
repos in the same account.

A custom domain cannot be pointed at a *path*, only at a whole site. The way to
reach `vizazi.pt/dafundo` is to put the domain on your **user site**, which then
covers your project sites at their repo name:

1. Create a public repo named exactly **`fmfcs.github.io`**. This is the user
   site and it claims `vizazi.pt/`. It can hold nothing but a placeholder
   `index.html` — the root will simply 404 or show that page.
2. In its **Settings → Pages → Custom domain**, enter `vizazi.pt`. That commits
   a `CNAME` file. Tick **Enforce HTTPS** once the certificate is issued.
3. At the DNS host for `vizazi.pt`, add four A records for the apex, all with
   host `@`:

   ```
   185.199.108.153   185.199.109.153   185.199.110.153   185.199.111.153
   ```

   Optionally the AAAA records too, and a CNAME for `www` pointing at
   `fmfcs.github.io` (the user site — never include a repo name here).
4. Create a second public repo named exactly **`dafundo`**, push this project to
   it, and enable Pages in **Settings → Pages** (branch `main`, folder `/`).

The site is then served at `https://vizazi.pt/dafundo/`, because a custom domain
set on the user site applies to project sites too. The repo name *is* the path,
so it has to stay `dafundo`. A visitor typing `vizazi.pt/dafundo` without the
trailing slash gets a redirect that adds it.

DNS and the certificate take anywhere from a few minutes to a day.

### If the domain changes

Three places hard-code `https://vizazi.pt/dafundo/`, all in the `<head>` of
`index.html`: `og:url` and `og:image`. These have to be absolute URLs —
a relative `og:image` silently breaks the WhatsApp and Facebook link preview,
which matters for a listing people forward to each other.

`media/social-card.jpg` is the preview image: a 1200×630 landscape crop of the
pool photo, regenerated by `tools/build-media.py` (see `SOCIAL_CARD` there).
Every source photo is portrait, and previews crop to landscape, so it is worth
choosing that crop rather than letting each platform guess.

### A note on the repo being public

The whole repo is served over Pages, and the commit history is public. The
photos carry no EXIF or GPS data — WhatsApp had already stripped it, and the
pipeline writes none — so the images give away nothing beyond what they show.
`media-source/` is git-ignored, so the originals are not published.

## Other hosts

Nothing here is GitHub-specific. Netlify, Cloudflare Pages or ordinary shared
hosting all work: upload `index.html`, `styles.css`, `app.js`, `content.js` and
`media/`. `media-source/` and `tools/` are not needed at runtime.

To preview locally:

```sh
npx http-server -p 8000 .      # then open http://127.0.0.1:8000
```

Opening `index.html` directly from the filesystem also works.
