-- Guestbook. Apply locally:
--   npx wrangler d1 execute rtwksai --local --file=schema.sql
-- and remotely once the DB exists:
--   npx wrangler d1 execute rtwksai --remote --file=schema.sql

CREATE TABLE IF NOT EXISTS entries (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT    NOT NULL,
  url         TEXT,
  message     TEXT,
  -- Drawing as stroke point arrays (JSON), rendered to SVG polylines at read
  -- time so it re-colours with the theme. No image pipeline, no bucket.
  strokes     TEXT,
  stickers    TEXT,
  card_style  TEXT    NOT NULL DEFAULT 'plain',
  created_at  INTEGER NOT NULL,
  -- sha256(ip + salt). Used only to rate limit; the raw IP is never stored.
  ip_hash     TEXT    NOT NULL,
  approved    INTEGER NOT NULL DEFAULT 1
);

CREATE INDEX IF NOT EXISTS entries_created ON entries (created_at DESC);
CREATE INDEX IF NOT EXISTS entries_iphash  ON entries (ip_hash, created_at);
