import Redis from "ioredis"

const globalForRedis = globalThis as unknown as {
  redis: Redis | undefined
}

function createClient(): Redis {
  const client = new Redis(process.env.REDIS_URL ?? "redis://localhost:6379", {
    maxRetriesPerRequest: 2,
    // Lazy: koneksi baru dibuat saat command pertama (mencegah error saat build / Redis belum siap).
    lazyConnect: true,
  })
  // Cegah "Unhandled error event" mematikan proses bila Redis sempat down.
  client.on("error", (err) => {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[redis] error:", err?.message)
    }
  })
  return client
}

export const redis = globalForRedis.redis ?? createClient()

if (process.env.NODE_ENV !== "production") {
  globalForRedis.redis = redis
}
