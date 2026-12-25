import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

// Always reuse the singleton across warm serverless invocations and dev HMR
globalForPrisma.prisma = prisma;

/**
 * Checks whether a PostgreSQL connection string is configured.
 * Allows public pages to gracefully inform developers when the DB is not yet attached,
 * without ever fabricating saved user progress.
 */
export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}
