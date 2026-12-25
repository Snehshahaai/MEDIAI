import Link from "next/link";
import { MedLearnLogo } from "@/components/shared/medlearn-logo";

const FOOTER_COLUMNS = [
  {
    heading: "Core Subjects",
    links: [
      { label: "Pathology (IMP-First)", href: "/pathology" },
      { label: "Pharmacology (IMP-First)", href: "/pharmacology" },
      { label: "Microbiology (IMP-First)", href: "/microbiology" },
      { label: "IMP Coverage Dashboard", href: "/resources#imp-coverage" },
    ],
  },
  {
    heading: "Learning Studio",
    links: [
      { label: "Student Dashboard", href: "/dashboard" },
      { label: "Virtual Practical Lab", href: "/practicals" },
      { label: "Clinical Case Centre", href: "/clinical-cases" },
      { label: "Examination Centre", href: "/examinations" },
      { label: "Smart Revision Centre", href: "/revision" },
    ],
  },
  {
    heading: "Platform",
    links: [
      { label: "AI Learning Assistant", href: "/ai-tutor" },
      { label: "Academic Resources", href: "/resources" },
      { label: "About MedLearn", href: "/about" },
      { label: "Student Login", href: "/auth/login" },
    ],
  },
];

export function PublicFooter() {
  return (
    <footer className="bg-[var(--color-navy-950)] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <MedLearnLogo invert />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Learn. Understand. Practise. Evaluate. A completely free, IMP-first
              interactive learning ecosystem built for MBBS Second-Year students
              across India.
            </p>
            <p className="mt-4 text-xs text-slate-400/90 leading-relaxed max-w-sm">
              Academic foundation: BMC Government Medical College study materials.
              Clinical cases and virtual labs are educational simulations and do
              not constitute medical advice or supervised laboratory competency.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-white">
                {col.heading}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-[var(--color-teal-500)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MedLearn 2.0. Free educational access.</p>
          <p>
            Supporting references: Ramadas Nayak (4e) · Katzung (14e) · Ananthanarayan &amp; Paniker (7e)
          </p>
        </div>
      </div>
    </footer>
  );
}
