-- Meja reguler tanpa batas kuota: pakai flag enabled (bukan quota)
ALTER TABLE "BranchConfig" ADD COLUMN "regularEnabled" BOOLEAN NOT NULL DEFAULT false;
-- Backfill: cabang yang dulu punya kuota > 0 dianggap menerima reguler
UPDATE "BranchConfig" SET "regularEnabled" = true WHERE "regularQuota" > 0;
