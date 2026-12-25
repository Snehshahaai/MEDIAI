import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  email: z.string().trim().email("Please enter a valid email address").toLowerCase(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password must be 72 characters or fewer")
    .refine((v) => v.trim().length >= 8, "Password cannot be mostly spaces"),
  college: z.string().trim().min(2).max(120).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").toLowerCase(),
  password: z.string().min(1, "Password is required"),
});

export const searchQuerySchema = z.object({
  q: z.string().trim().min(1).max(120),
  subject: z.enum(["PATHOLOGY", "PHARMACOLOGY", "MICROBIOLOGY"]).optional(),
  priority: z.enum(["VERIFIED_STARS", "PENDING_REVIEW", "UNMARKED", "ALL"]).optional(),
});

export const aiTutorRequestSchema = z.object({
  prompt: z.string().trim().min(3, "Please enter a question").max(1500),
  topicId: z.string().trim().max(64).optional(),
  mode: z
    .enum([
      "EXPLAIN",
      "MECHANISM",
      "COMPARE",
      "DRUG_PROFILE",
      "MCQ",
      "VIVA",
      "LAB_INTERPRET",
      "SUMMARY",
    ])
    .default("EXPLAIN"),
});
