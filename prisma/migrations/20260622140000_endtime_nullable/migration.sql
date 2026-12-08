-- Meja reguler open-ended (tanpa jam keluar) → endTime boleh null
ALTER TABLE "Reservation" ALTER COLUMN "endTime" DROP NOT NULL;
