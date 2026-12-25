import Link from "next/link";
import {
  ArrowRight,
  Microscope,
  Pill,
  Bug,
  FlaskConical,
  Stethoscope,
  ClipboardCheck,
  Repeat2,
  Bot,
  BookMarked,
  ShieldCheck,
  Layers,
  Box,
} from "lucide-react";
import { PublicNavbar } from "@/components/navigation/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";
import { HeroBentoShowcase } from "@/components/landing/hero-bento-showcase";
import { CrossSubjectShowcase } from "@/components/landing/cross-subject-showcase";
import { FaqAccordion } from "@/components/landing/faq-accordion";
import { Tilt3DCard } from "@/components/shared/tilt-3d-card";
import { FadeIn } from "@/components/shared/motion-primitives";
import { Button } from "@/components/ui/button";
import { SUBJECT_LIST } from "@/lib/academic-config";
import { getHomeMetrics } from "@/services/content-service";

const SUBJECT_ICONS = {
  pathology: Microscope,
  pharmacology: Pill,
  microbiology: Bug,
};

const PLATFORM_PILLARS = [
  {
    icon: BookMarked,
    title: "IMP-First Academic Core",
    description:
      "Built directly around the three uploaded IMP documents first, then expanded with structured explanations from Nayak, Katzung, and Ananthanarayan & Paniker.",
  },
  {
    icon: Layers,
    title: "Interconnected Curriculum",
    description:
      "Instead of three isolated textbooks, connect pathology changes, causative organisms, and pharmacology regimens inside a unified knowledge graph.",
  },
  {
    icon: ShieldCheck,
    title: "Traceable & Honest Citations",
    description:
      "Every reference distinguishes primary IMPs, supporting textbooks, and external updates. Page numbers and star markings are displayed only when verified.",
  },
];

const ECOSYSTEM_MODULES = [
  {
    icon: Box,
    title: "3D Interactive Learning Studio",
    description:
      "Three real-time Three.js models — Bacterial Cell, RBC & Anaemia Morphology, and GPCR Drug Binding — plus PK, DRC, and Drug Comparison Matrix.",
    href: "/interactive?tool=rbc3d",
    cta: "Launch 3D Studio",
  },
  {
    icon: FlaskConical,
    title: "Virtual Practical Laboratory",
    description:
      "Guided simulations for Gram staining, acid-fast staining, blood smears, Kirby-Bauer AST, prescription writing, and 12-step practical guides.",
    href: "/practicals",
    cta: "Explore Virtual Lab",
  },
  {
    icon: Stethoscope,
    title: "Clinical Case Study Centre",
    description:
      "8-step fictional patient reasoning workflows linking chief complaints, lab reports, pathology, organisms, and drug selection.",
    href: "/clinical-cases",
    cta: "Browse Case Centre",
  },
  {
    icon: ClipboardCheck,
    title: "Examination Centre & Mistake Notebook",
    description:
      "Server-graded mock exams, 60-second Viva & Spotter drills, filterable Question Bank, and automatic Mistake Notebook.",
    href: "/examinations",
    cta: "Open Exam Centre",
  },
  {
    icon: Repeat2,
    title: "Smart Revision Centre",
    description:
      "Active recall flashcards, per-user SM-2 spaced repetition queues, and IMP-priority focus filtering.",
    href: "/revision",
    cta: "View Revision Hub",
  },
  {
    icon: Bot,
    title: "AI Medical Learning Assistant",
    description:
      "Rate-limited, source-grounded RAG tutor citing published IMP lessons honestly and stating uncertainty clearly.",
    href: "/ai-tutor",
    cta: "Open AI Tutor",
  },
];

export default async function HomePage() {
  const metrics = await getHomeMetrics();

  return (
    <div className="min-h-screen flex flex-col">
      <PublicNavbar />

      <main className="flex-1">
        {/* ── Variant A · Obsidian Spatial Bento Hero ────────── */}
        <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-medical-grid">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Left Editorial Column */}
              <div className="lg:col-span-5">
                <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-teal-600)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-teal-500)] shadow-[0_0_10px_#2dd4bf]" />
                  MBBS Phase II · BMC GMC Foundation
                </p>

                <h1 className="mt-5 font-display text-[48px] font-semibold leading-[1.02] tracking-[-0.025em] text-[var(--color-ink)] sm:text-[60px] lg:text-[68px]">
                  Medicine,
                  <br />
                  decoded in{" "}
                  <em className="italic font-normal text-[var(--color-teal-600)]">3D.</em>
                </h1>

                <p className="mt-6 max-w-md text-[15.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  One calm obsidian studio uniting Pathology, Pharmacology, and
                  Microbiology. Built IMP-first around Nayak 4e, Katzung 14e,
                  and Ananthanarayan 7e — with interactive 3D anatomy, virtual
                  labs, and server-graded exams.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link href="/dashboard">
                    <Button
                      variant="default"
                      size="lg"
                      className="rounded-xl px-6 font-bold"
                    >
                      Start Learning
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/interactive?tool=rbc3d">
                    <Button
                      variant="outline"
                      size="lg"
                      className="rounded-xl px-5"
                    >
                      Open 3D Studio
                    </Button>
                  </Link>
                </div>

                {/* Live 4-Column Tabular Metrics Strip */}
                <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[var(--color-border)] pt-6 sm:grid-cols-4 tabular-nums">
                  {[
                    { value: String(metrics.publishedImps), label: "Published IMPs" },
                    { value: "3", label: "Live 3D Models" },
                    { value: String(metrics.practiceQuestions), label: "Practice Qs" },
                    { value: "₹0", label: "Free Access" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p className="font-display text-[26px] font-semibold leading-none tracking-[-0.02em] text-[var(--color-ink)]">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-[11px] text-[var(--color-ink-muted)]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Asymmetric 2×2 Spatial Bento */}
              <div className="lg:col-span-7">
                <HeroBentoShowcase
                  publishedImps={metrics.publishedImps}
                  crossLinks={metrics.crossLinks}
                  bySubject={metrics.bySubject}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Three Flagship Subject Cards ─────────────────── */}
        <section id="subjects" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-teal-600)]">
                  Core Curriculum
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl">
                  Three Subjects. One Connected Studio.
                </h2>
              </div>
              <p className="max-w-md text-sm text-[var(--color-ink-secondary)]">
                Every subject is organised around its primary IMP document first,
                then expanded using the prescribed standard textbook.
              </p>
            </div>
          </FadeIn>

          <div className="grid gap-5 md:grid-cols-3 perspective-1200">
            {SUBJECT_LIST.map((subject, idx) => {
              const Icon = SUBJECT_ICONS[subject.key];
              const count = metrics.bySubject[subject.key];
              return (
                <FadeIn key={subject.key} delay={idx * 0.05}>
                  <Tilt3DCard maxTilt={5} className="h-full">
                    <Link
                      href={subject.href}
                      className="glass-card group flex h-full flex-col rounded-[22px] border border-[var(--color-border)] p-6 transition-colors duration-200 hover:border-[var(--color-teal-500)]/40"
                    >
                      <div className="mb-5 flex items-center justify-between">
                        <span
                          className={`flex h-11 w-11 items-center justify-center rounded-xl border ${subject.borderClass} ${subject.softBgClass} ${subject.textAccentClass}`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-canvas-alt)]/70 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--color-ink-muted)] tabular-nums">
                          {count} IMPs
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold tracking-tight text-[var(--color-ink)]">
                        {subject.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                        {subject.shortTagline}
                      </p>

                      <div className="mt-5 space-y-1.5 border-t border-[var(--color-border)] pt-4 text-xs text-[var(--color-ink-muted)]">
                        <p>
                          <span className="font-semibold text-[var(--color-ink-secondary)]">
                            Textbook:
                          </span>{" "}
                          {subject.supportingTextbook} ({subject.textbookEdition})
                        </p>
                        <p>
                          <span className="font-semibold text-[var(--color-ink-secondary)]">
                            Structure:
                          </span>{" "}
                          {subject.units.length} IMP-first units
                        </p>
                      </div>

                      <div className="mt-auto pt-5 flex items-center gap-1.5 text-sm font-semibold text-[var(--color-teal-600)] group-hover:gap-2.5 transition-all">
                        Explore {subject.name}
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </Link>
                  </Tilt3DCard>
                </FadeIn>
              );
            })}
          </div>
        </section>

        {/* ── Why MedLearn 2.0 ─────────────────────────────── */}
        <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)]/40">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="mb-10 max-w-2xl">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-teal-600)]">
                  Why MedLearn 2.0
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl">
                  Built for Conceptual Clarity &amp; Exam Confidence
                </h2>
              </div>
            </FadeIn>

            <div className="grid gap-5 md:grid-cols-3">
              {PLATFORM_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <FadeIn key={pillar.title} delay={idx * 0.05}>
                    <div className="glass-card flex h-full flex-col rounded-[22px] border border-[var(--color-border)] p-6">
                      <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-gold-200)] bg-[var(--color-gold-100)] text-[var(--color-teal-600)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-lg font-bold text-[var(--color-ink)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                        {pillar.description}
                      </p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Cross-Subject Learning Engine ────────────────── */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-8 max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-teal-600)]">
                Interactive Learning Experience
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl">
                Learn Diseases Across All Three Subjects Together
              </h2>
              <p className="mt-2 text-sm text-[var(--color-ink-secondary)]">
                Every topic links to corresponding concepts in the other two
                departments so you build integrated clinical reasoning early.
              </p>
            </div>
          </FadeIn>

          <CrossSubjectShowcase />
        </section>

        {/* ── Ecosystem Capabilities ───────────────────────── */}
        <section className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/30">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="mb-10 max-w-2xl">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-teal-600)]">
                  Complete Learning Ecosystem
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl">
                  3D Viewers, Virtual Lab, Cases &amp; AI Assistance
                </h2>
              </div>
            </FadeIn>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 perspective-1200">
              {ECOSYSTEM_MODULES.map((mod, idx) => {
                const Icon = mod.icon;
                return (
                  <FadeIn key={mod.title} delay={idx * 0.04}>
                    <Tilt3DCard maxTilt={4} className="h-full">
                      <div className="glass-card flex h-full flex-col rounded-[22px] border border-[var(--color-border)] p-6 transition-colors hover:border-[var(--color-teal-500)]/40">
                        <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-gold-200)] bg-[var(--color-gold-100)] text-[var(--color-teal-600)]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <h3 className="font-display text-base font-bold text-[var(--color-ink)]">
                          {mod.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                          {mod.description}
                        </p>
                        <Link
                          href={mod.href}
                          className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-teal-600)] hover:underline"
                        >
                          {mod.cta}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </Tilt3DCard>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────── */}
        <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-teal-600)]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-[-0.02em] text-[var(--color-ink)] sm:text-4xl">
              Academic Integrity &amp; Platform Access
            </h2>
          </div>
          <FaqAccordion />
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
