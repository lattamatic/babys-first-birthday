# Baby's First Birthday Website

A party page with a month-by-month photo story and a shared party-photos gallery,
built so it's easy to edit now and turn into "Chapter 2" for next year's birthday.

## Files you'll actually touch

- **`content.js`** — all the text: baby's name, party details, the photo
  story titles, and the party-photos settings. Edit this file for 95% of updates.
- **`apps-script/Code.gs`** — the small script that lists the party-photos folder.
  It lives in a Google Sheet, not on the website (see below).
- **`images/story/`** — the web-ready photos used by the story (see below).
- **`images/hero-party.jpg`** — the photo at the top of the homepage.

Everything else (`index.html`, `photos.html`, `css/style.css`, `js/main.js`,
`js/photos.js`, `js/to-top.js`) is layout/design — you shouldn't need to touch it
for routine updates.

## Pages

- **`index.html`** — the main page (hero, the month-by-month photo story, and a
  short party-photos teaser that links onward).
- **`photos.html`** — the party photos: an "Add your photos" button that opens the
  shared Google Drive folder, and a gallery of everything in it with All / Photos /
  Videos filters and a pop-up viewer.

## The photo story

The story on the homepage is the `story.chapters` list in `content.js` — one
entry per photo, in order (`month` 0 = newborn, 12 = first birthday). Each one
has a title, the photo, an `alt` description for screen readers (not shown on
the page), and a `focus` that says which part of the photo stays in frame when
it's cropped to a portrait card ("50% 0%" keeps the top, "50% 100%" keeps the
bottom).

**Swapping or adding a photo:** the originals are phone photos (many are HEIC,
which most browsers can't show, and they carry camera metadata like model and
timestamps). Don't drop those straight into the site. Ask Claude to prepare
them, or convert/resize them to JPEGs (about 900px wide) with metadata removed,
save them in `images/story/`, and add a tight, square face-only crop (about
200px) to `images/story/thumbs/` with the same file name for the row of faces at
the top.

The chapter marked `featured: true` (the first-birthday photo) isn't a small
card like the others: it gets its own section at the end and is shown large and
uncropped, edge to edge on a phone.

The original HEIC/JPG files in `images/` are ignored by git on purpose, so only
the cleaned copies ever get published.

## The party-photos gallery

Guests add photos to a shared **Google Drive folder** (they need a Google
sign-in to upload; anyone with the site link can look). The page shows what is in
that folder. In `content.js` the `photos` block holds:

- `folderId` — the part of the folder's link after `/folders/`. The folder must be
  shared as **Anyone with the link** (Editor lets people upload).
- `endpoint` — the web app URL of the script below.
- `title`, `intro` — the words on the page.

The gallery gets its list of files from a small Google Apps Script. Set it up
**once** (about 5 minutes):

1. In Google Sheets, open any spreadsheet you own and go to **Extensions > Apps
   Script**. Delete the starter code and paste in `apps-script/Code.gs`.
2. Set `PHOTOS_FOLDER_ID` near the top to your folder's id.
3. Pick **setup** in the toolbar and click **Run**. Google asks permission to read
   your Drive: choose your account, then **Advanced > Go to (project name) > Allow**.
4. Click **Deploy > New deployment**, choose **Web app**, **Execute as: Me**,
   **Who has access: Anyone**, then **Deploy**. Copy the **Web app URL** (it ends in
   `/exec`) into `photos.endpoint` in `content.js`, then publish.

If you ever edit the script, redeploy it: **Deploy > Manage deployments > pencil
icon > Version: New version > Deploy**. The URL stays the same.

New uploads show up on the page within about 5 minutes (the script saves its
answer briefly so the page stays fast). Only photos and videos directly in the
folder are shown, up to 500. If the script can't be reached, the page falls back
to Google's own embedded view of the folder.

## Viewing it locally

Run a tiny local server in this folder (for example `python3 -m http.server 4321`)
and open <http://localhost:4321>. The gallery needs the live script, so it needs
an internet connection.

## Publishing it for guests

Any static-site host works since there's no backend. Easiest options:
- **GitHub Pages** — push this folder to a GitHub repo and enable Pages.
- **Netlify** (netlify.com) — drag-and-drop the whole folder in their dashboard.
- **Vercel** (vercel.com) — same idea, or connect a GitHub repo.

Any of these give you a free link you can text or email to guests.

## Next year: adding "Chapter 2"

When birthday #2 comes around:
1. Duplicate this whole folder (e.g. `babys-website-year-2`).
2. Update `content.js` with the new year's photo story and party details.
3. Optionally add a small nav on the hero linking back to last year's chapter,
   once both are published, so the site becomes a running memory book.
