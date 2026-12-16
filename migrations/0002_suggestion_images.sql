-- Photos sent with a suggestion. They are only served publicly once the
-- suggestion is marked checked; the review page can see all of them.
CREATE TABLE IF NOT EXISTS suggestion_images (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  suggestion_id INTEGER NOT NULL,
  created TEXT NOT NULL,
  mime TEXT NOT NULL,
  bytes INTEGER NOT NULL,
  data BLOB NOT NULL
);
CREATE INDEX IF NOT EXISTS suggestion_images_by_suggestion ON suggestion_images (suggestion_id);
