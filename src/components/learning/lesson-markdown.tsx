import * as React from "react";

function renderInline(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith("**") && tok.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[var(--color-ink)]">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith("*") && tok.endsWith("*")) {
      return (
        <em key={i} className="italic">
          {tok.slice(1, -1)}
        </em>
      );
    }
    if (tok.startsWith("`") && tok.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded bg-[var(--color-canvas-alt)] px-1 py-0.5 font-mono text-[11px] text-[var(--color-navy-900)] dark:text-slate-100"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    return tok;
  });
}

/**
 * Lightweight, safe React renderer for our structured lesson markdown
 * (paragraphs, **bold**, *italic*, bullet/numbered lists, and GFM tables)
 * without dangerouslySetInnerHTML.
 */
export function LessonMarkdown({ content }: { content: string }) {
  const blocks = content.split(/\n{2,}/);

  return (
    <div className="space-y-3 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
      {blocks.map((block, bIdx) => {
        const lines = block.split("\n").map((l) => l.trimEnd());

        // GFM Table block
        if (
          lines.length >= 2 &&
          lines[0].trim().startsWith("|") &&
          /^\|?\s*[-:]+/.test(lines[1].trim())
        ) {
          const parseRow = (row: string) =>
            row
              .trim()
              .replace(/^\||\|$/g, "")
              .split("|")
              .map((cell) => cell.trim());

          const headers = parseRow(lines[0]);
          const bodyRows = lines.slice(2).filter((l) => l.trim().startsWith("|")).map(parseRow);

          return (
            <div
              key={bIdx}
              className="overflow-x-auto rounded-lg border border-[var(--color-border)]"
            >
              <table className="w-full min-w-[480px] text-left text-xs">
                <thead className="bg-[var(--color-canvas)] text-[var(--color-navy-900)] dark:text-white">
                  <tr>
                    {headers.map((h, i) => (
                      <th
                        key={i}
                        className="border-b border-[var(--color-border)] px-3 py-2 font-semibold"
                      >
                        {renderInline(h)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {bodyRows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-[var(--color-canvas)]/50">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-2 align-top">
                          {renderInline(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        // Bullet or numbered list block
        const isBullet = lines.every((l) => /^\s*[-•*]\s+/.test(l) || l.startsWith("   "));
        const isNumbered = lines.every((l) => /^\s*\d+\.\s+/.test(l) || l.startsWith("   "));

        if (isBullet) {
          return (
            <ul key={bIdx} className="space-y-1.5 pl-4 list-disc marker:text-[var(--color-teal-600)]">
              {lines.map((line, i) => (
                <li key={i} className={line.startsWith("   ") ? "list-none ml-2 text-xs" : ""}>
                  {renderInline(line.replace(/^\s*[-•*]\s+/, ""))}
                </li>
              ))}
            </ul>
          );
        }

        if (isNumbered) {
          return (
            <ol key={bIdx} className="space-y-1.5 pl-5 list-decimal marker:font-semibold marker:text-[var(--color-teal-700)]">
              {lines.map((line, i) => (
                <li key={i} className={line.startsWith("   ") ? "list-none ml-2 text-xs" : ""}>
                  {renderInline(line.replace(/^\s*\d+\.\s+/, ""))}
                </li>
              ))}
            </ol>
          );
        }

        // Mixed paragraph + list lines
        return (
          <div key={bIdx} className="space-y-1.5">
            {lines.map((line, i) => {
              if (/^\s*[-•*]\s+/.test(line)) {
                return (
                  <p key={i} className="flex items-start gap-2 pl-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-teal-600)]" />
                    <span>{renderInline(line.replace(/^\s*[-•*]\s+/, ""))}</span>
                  </p>
                );
              }
              if (/^\s*\d+\.\s+/.test(line)) {
                return (
                  <p key={i} className="pl-2">
                    {renderInline(line)}
                  </p>
                );
              }
              return <p key={i}>{renderInline(line)}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
}
