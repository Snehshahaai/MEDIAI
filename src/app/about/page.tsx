import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  BookMarked,
  Layers,
  Box,
  FlaskConical,
  Stethoscope,
  ClipboardCheck,
  Repeat2,
  Bot,
  ArrowRight,
} from "lucide-react";
import { PublicNavbar } from "@/components/navigation/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About MedLearn 2.0",
  description:
    "Mission, academic foundation, integrity principles, and interactive platform capabilities of MedLearn 2.0.",
};

const CAPABILITIES = [
  {
    icon: BookMarked,
    title: "IMP-First Curriculum",
    desc: "Structured around primary MBBS Second-Year IMP documents and expanded with Nayak (4e), Katzung (14e), and Ananthanarayan & Paniker (7e).",
    href: "/pathology",
  },
  {
    icon: Box,
    title: "Interactive 3D Studio",
    desc: "Three live Three.js viewers (Bacterial Cell, RBC Morphology, GPCR Drug Binding) plus PK, DRC, and Drug Comparison simulators.",
    href: "/interactive?tool=rbc3d",
  },
  {
    icon: FlaskConical,
    title: "Virtual Practical Laboratory",
    desc: "Guided simulations for anaemia indices, prescription writing, Kirby-Bauer AST, and 12-step practical workflows.",
    href: "/practicals",
  },
  {
    icon: Stethoscope,
    title: "Clinical Case Centre",
    desc: "8-step educational patient reasoning cases linking pathology, microbiology, and pharmacology together.",
    href: "/clinical-cases",
  },
  {
    icon: ClipboardCheck,
    title: "Examination Centre",
    desc: "Server-graded timed mock exams, 60-second viva & spotter drills, filterable question bank, and automatic Mistake Notebook.",
    href: "/examinations",
  },
  {
    icon: Bot,
    title: "Source-Grounded AI Tutor",
    desc: "Retrieval-augmented educational tutor anchored strictly to published MedLearn lessons with traceable citations.",
    href: "/ai-tutor",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-canvas)] bg-medical-grid">
      <PublicNavbar />
      <main className="flex-1 mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-teal-600)]">
          About MedLearn 2.0
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-[var(--color-ink)] sm:text-5xl">
          Learn. Understand.{" "}
          <em className="italic font-normal text-[var(--color-teal-600)]">
            Practise. Evaluate.
          </em>
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[var(--color-ink-secondary)] max-w-3xl">
          MedLearn 2.0 is a completely free, publicly accessible medical learning
          studio built for MBBS Second-Year students across India, anchored in
          academic materials initially provided by BMC Government Medical College.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: BookMarked,
              title: "IMP-First Foundation",
              text: "Primary IMP documents govern topic priority and sequencing before expanding into broader textbook material.",
            },
            {
              icon: Layers,
              title: "Cross-Subject Design",
              text: "Pathology, Pharmacology, and Microbiology are linked at the concept level rather than siloed into isolated PDFs.",
            },
            {
              icon: ShieldCheck,
              title: "Academic Honesty",
              text: "No fabricated page numbers, no guessed star priorities, no disguised university PYQs, and no fake student metrics.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title}>
                <CardHeader className="pb-2">
                  <Icon className="h-5 w-5 text-[var(--color-teal-600)] mb-2" />
                  <CardTitle className="font-display text-lg font-semibold">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {item.text}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <section className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-teal-600)]">
                Live Ecosystem
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
                Everything Inside the Studio
              </h2>
            </div>
            <Badge variant="teal">
              <Repeat2 className="h-3 w-3" />
              Free Public Access
            </Badge>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <Link
                  key={cap.title}
                  href={cap.href}
                  className="glass-card group flex flex-col rounded-[var(--radius-bento)] border border-[var(--color-border)] p-5 transition-colors hover:border-[var(--color-teal-500)]/45"
                >
                  <Icon className="h-5 w-5 text-[var(--color-teal-600)] mb-3" />
                  <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                    {cap.desc}
                  </p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-teal-600)] group-hover:gap-2 transition-all">
                    Open
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-[var(--color-border)] pt-8">
          <Link href="/dashboard">
            <Button variant="primary" size="lg" className="rounded-xl">
              Open Student Dashboard
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/resources">
            <Button variant="outline" size="lg" className="rounded-xl">
              Explore Academic Sources
            </Button>
          </Link>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
