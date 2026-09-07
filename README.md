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

## Hosting

Live on GitHub Pages. Both repos exist, are public and have Pages enabled:

| Repo | Role | Serves |
|---|---|---|
| `fmfcs/fmfcs.github.io` | user site, holds the `CNAME` | `vizazi.pt/` |
| `fmfcs/dafundo` | this project | `vizazi.pt/dafundo/` |

A custom domain cannot be pointed at a *path*, only at a whole site. So the
domain lives on the **user site**, and GitHub then serves project sites of the
same account at their repo name — which is why the repo has to stay named
`dafundo`. Nothing in this repo sets the domain; it inherits it.

On the Free plan a Pages repo must be public. Private-repo Pages needs a paid
plan. This has no effect on other private repos in the account.

Pushing to `main` redeploys. Every path in the site is relative, so it works
from the `/dafundo/` subfolder unchanged.

### The one remaining step: DNS

`vizazi.pt` is registered and its nameservers are AWS Route 53, but the apex has
**no A record yet**, so nothing resolves. Until that is fixed the site is
unreachable — and note that `fmfcs.github.io/dafundo/` now 301-redirects to
`vizazi.pt/dafundo/`, so it is not a working fallback.

In the Route 53 console: hosted zone `vizazi.pt` -> Create record -> leave the
name blank (apex), type **A**, and paste all four addresses, one per line:

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

Or from the CLI:

```sh
ZONE=$(aws route53 list-hosted-zones-by-name --dns-name vizazi.pt   --query 'HostedZones[0].Id' --output text)

aws route53 change-resource-record-sets --hosted-zone-id "$ZONE" --change-batch '{
  "Changes": [{ "Action": "UPSERT", "ResourceRecordSet": {
    "Name": "vizazi.pt", "Type": "A", "TTL": 300,
    "ResourceRecords": [
      {"Value": "185.199.108.153"}, {"Value": "185.199.109.153"},
      {"Value": "185.199.110.153"}, {"Value": "185.199.111.153"}
    ]}}]}'
```

Optionally add the IPv6 AAAA records (`2606:50c0:8000::153` through
`2606:50c0:8003::153`) and a CNAME for `www` pointing at `fmfcs.github.io` —
the user site, never a repo name.

Once DNS resolves, turn on **Enforce HTTPS** in the `fmfcs.github.io` repo under
Settings -> Pages. The certificate is issued automatically and can take up to a
day.

To check what is deployed before DNS is live, ask GitHub's servers directly:

```sh
curl -H "Host: vizazi.pt" http://185.199.108.153/dafundo/
```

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
