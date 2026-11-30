-- Up Migration

-- shells: best score per lesson, stored as {"lessonId": 0..3}.
-- Empty object by default; lessons done before shells existed start at 0.
ALTER TABLE kid_profile
  ADD COLUMN shells jsonb NOT NULL DEFAULT '{}'::jsonb;

-- Down Migration

ALTER TABLE kid_profile DROP COLUMN shells;
