import 'dotenv/config'
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  migrations: {
    path: 'prisma/migrations',
  },
  engine: "classic",  // ✅ keep this, DO NOT change to "binary"
  datasource: {
    url: env("DATABASE_URL")!,
  }
})
