// Seed admin pertama + baris GlobalSetting. Idempotent (upsert).
// Pakai ENV: SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD, SEED_ADMIN_NAME.
import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  const email = (process.env.SEED_ADMIN_EMAIL ?? "admin@haruna.coffee").toLowerCase().trim()
  const password = process.env.SEED_ADMIN_PASSWORD ?? "haruna123"
  const name = process.env.SEED_ADMIN_NAME ?? "Admin Haruna"

  const passwordHash = await bcrypt.hash(password, 10)

  const admin = await prisma.adminUser.upsert({
    where: { email },
    update: {}, // jangan timpa password admin yang sudah ada
    create: { email, name, passwordHash, role: "admin" },
  })

  await prisma.globalSetting.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1 },
  })

  console.log(`✔ Admin siap: ${admin.email}`)
  console.log(`✔ GlobalSetting baris #1 siap`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
