-- Minimal durasi booking
ALTER TABLE "Room" ADD COLUMN "minMinutes" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "BranchConfig" ADD COLUMN "regularMinMinutes" INTEGER NOT NULL DEFAULT 0;
