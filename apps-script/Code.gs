/**
 * Photo-list backend for the birthday site. Paste this into the Apps Script editor
 * of a Google Sheet (Extensions > Apps Script) and deploy it as a web app. Setup
 * steps are in the project README.
 *
 * It lists the photos and videos in the shared party-photos Drive folder
 * (GET ?action=photos) so the site can show them in its own gallery.
 */

// The id of the shared party-photos Drive folder (the part of its link after /folders/).
const PHOTOS_FOLDER_ID = "1rTpV8HjhA4-rEYYdnIDa5WGuLX7RvVCg";
const MAX_PHOTOS = 500;
const PHOTOS_CACHE_SECONDS = 300; // new uploads show up within this time

/** Run once from the editor to give the script permission to read the folder. */
function setup() {
  DriveApp.getFolderById(PHOTOS_FOLDER_ID).getName();
}

function doGet(e) {
  if (e && e.parameter && e.parameter.action === "photos") return jsonText_(photosJson_());
  return jsonText_(JSON.stringify({ ok: true }));
}

// Reading hundreds of files from Drive takes seconds, so the answer is kept for a few
// minutes and every visitor in that time gets the saved copy.
function photosJson_() {
  const cache = CacheService.getScriptCache();
  const saved = cache.get("photos");
  if (saved) return saved;
  const fresh = JSON.stringify(listPhotos_());
  try {
    cache.put("photos", fresh, PHOTOS_CACHE_SECONDS);
  } catch (err) {
    // Too big to cache: still answer, just slower next time.
  }
  return fresh;
}

// Only file ids, kinds and dates are returned, never names or owners. The folder is
// already shared by link, so these ids are what anyone with the link can see.
function listPhotos_() {
  const files = DriveApp.getFolderById(PHOTOS_FOLDER_ID).getFiles();
  const photos = [];
  while (files.hasNext() && photos.length < MAX_PHOTOS) {
    const file = files.next();
    const mime = file.getMimeType();
    const kind = mime.indexOf("image/") === 0 ? "image" : mime.indexOf("video/") === 0 ? "video" : "";
    if (kind) photos.push({ id: file.getId(), kind: kind, at: file.getDateCreated().getTime() });
  }
  photos.sort((a, b) => b.at - a.at);
  return { ok: true, photos: photos };
}

function jsonText_(text) {
  return ContentService.createTextOutput(text).setMimeType(ContentService.MimeType.JSON);
}
