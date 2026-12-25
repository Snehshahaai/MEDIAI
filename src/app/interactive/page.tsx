import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { InteractiveStudio, type ToolKey } from "@/components/interactive/interactive-studio";

export const metadata: Metadata = {
  title: "Interactive Learning Studio",
  description:
    "Live 3D medical viewers & simulators: 3D Bacterial Cell, 3D RBC & Anaemia Morphology, 3D GPCR & Drug Binding, Pharmacokinetics (Vd, CL, t½), Log Dose-Response curves, Cell Injury & Necrosis vs Apoptosis, Gram Staining, and Ziehl-Neelsen AFB Staining.",
};

const VALID_TOOLS = new Set<ToolKey>(["cell3d", "rbc3d", "gpcr3d", "matrix", "pk", "drc", "cell", "gram", "afb"]);

export default async function InteractivePage({
  searchParams,
}: {
  searchParams: Promise<{ tool?: string }>;
}) {
  const params = await searchParams;
  const candidate = params.tool as ToolKey | undefined;
  const initialTool: ToolKey = candidate && VALID_TOOLS.has(candidate) ? candidate : "pk";

  return (
    <AppShell
      title="Interactive Learning Studio"
      subtitle="Hands-on visual simulators connecting Pharmacology calculations, Pathology morphology, and Microbiology staining principles."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Interactive Studio" }]}
    >
      <InteractiveStudio initialTool={initialTool} />
    </AppShell>
  );
}
