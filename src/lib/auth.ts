import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import type { UserRole } from "@prisma/client";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(72),
});

// Constant-time decoy hash used when user does not exist (reduces timing oracle)
const DUMMY_PASSWORD_HASH =
  "$2b$12$C6UzMDM.H6dfI/f/IKcEeO9z0oY5v9C5E7b7f5t4v6e8a9c1d2e3f";
const ROLE_REFRESH_MS = 60 * 60_000; // 1 hour — avoids stalling requests with frequent DB checks

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },
  pages: {
    signIn: "/auth/login",
    error: "/auth/login",
  },
  providers: [
    Credentials({
      name: "Email & Password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;
        if (!isDatabaseConfigured()) return null;

        const emailLower = parsed.data.email.toLowerCase();
        const ip =
          req?.headers?.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
          req?.headers?.get("x-real-ip")?.trim() ||
          req?.headers?.get("x-forwarded-for")?.split(",")[0]?.trim() ||
          "unknown-ip";

        // Key on BOTH IP and email+IP so attackers cannot lock out a victim from another IP
        const ipRate = checkRateLimit(`auth:login:ip:${ip}`, 30, 15 * 60_000);
        const pairRate = checkRateLimit(`auth:login:pair:${ip}:${emailLower}`, 10, 15 * 60_000);
        if (!ipRate.allowed || !pairRate.allowed) return null;

        const user = await prisma.user.findUnique({
          where: { email: emailLower },
          select: {
            id: true,
            email: true,
            name: true,
            passwordHash: true,
            role: true,
            college: true,
          },
        });

        if (!user || !user.passwordHash) {
          await bcrypt.compare(parsed.data.password, DUMMY_PASSWORD_HASH);
          return null;
        }

        const isValid = await bcrypt.compare(parsed.data.password, user.passwordHash);
        if (!isValid) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          college: user.college ?? undefined,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: UserRole }).role ?? "STUDENT";
        token.college = (user as { college?: string }).college;
        token.roleCheckedAt = Date.now();
        return token;
      }

      // Periodically revalidate role & existence from DB so demoted/deleted users lose access promptly
      const lastChecked = typeof token.roleCheckedAt === "number" ? token.roleCheckedAt : 0;
      if (token.id && isDatabaseConfigured() && Date.now() - lastChecked > ROLE_REFRESH_MS) {
        try {
          const fresh = await prisma.user.findUnique({
            where: { id: String(token.id) },
            select: { role: true, college: true },
          });
          if (!fresh) {
            return {};
          }
          token.role = fresh.role;
          token.college = fresh.college ?? undefined;
          token.roleCheckedAt = Date.now();
        } catch {
          // Keep existing token transiently on DB blip; retry next request
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = String(token.id);
        session.user.role = (token.role as UserRole) ?? "STUDENT";
        session.user.college = token.college as string | undefined;
      }
      return session;
    },
  },
});

export { isAdminOrFaculty } from "@/lib/permissions";
