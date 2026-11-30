CREATE TABLE IF NOT EXISTS suggestions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created TEXT NOT NULL,
  car_id TEXT NOT NULL,
  car_label TEXT NOT NULL,
  field TEXT NOT NULL,
  suggestion TEXT NOT NULL,
  source TEXT NOT NULL,
  status TEXT NOT NULL,
  review_note TEXT NOT NULL,
  reviewed TEXT
);
