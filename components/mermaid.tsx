"use client";

import { useEffect, useId, useState } from "react";

/*
 * Mermaid diagrams (Shield's architecture page). Rendered in the browser, and mermaid is
 * only downloaded on pages that have a diagram. Themed with the Lendara tokens: white
 * nodes with the line color, ink text, Inter. While it loads, the source stays visible.
 */

const THEME = {
  theme: "base" as const,
  fontFamily: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
  themeVariables: {
    fontSize: "14px",
    background: "#FFFFFF",
    primaryColor: "#F5F8FC",
    primaryTextColor: "#20344D",
    primaryBorderColor: "#D9E2EC",
    secondaryColor: "#FFFFFF",
    tertiaryColor: "#FFFFFF",
    lineColor: "#51647A",
    textColor: "#20344D",
    clusterBkg: "#FFFFFF",
    clusterBorder: "#D9E2EC",
    actorBkg: "#F5F8FC",
    actorBorder: "#D9E2EC",
    actorTextColor: "#20344D",
    signalColor: "#51647A",
    signalTextColor: "#20344D",
    noteBkgColor: "#FFF8F2",
    noteBorderColor: "#D9E2EC",
    labelBoxBkgColor: "#F5F8FC",
    labelBoxBorderColor: "#D9E2EC",
    sequenceNumberColor: "#FFFFFF",
  },
};

export function Mermaid({ chart }: { chart: string }) {
  const id = useId().replace(/:/g, "");
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { default: mermaid } = await import("mermaid");
        // "strict": no HTML or scripts from the diagram source end up in the page.
        mermaid.initialize({ startOnLoad: false, securityLevel: "strict", ...THEME });
        const { svg } = await mermaid.render(`mermaid-${id}`, chart);
        if (!cancelled) setSvg(svg);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chart, id]);

  if (svg && !failed) {
    return (
      <figure
        className="not-prose my-6 overflow-x-auto rounded-xl border border-fd-border bg-white p-4 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
        // The SVG comes from mermaid with securityLevel "strict" and a chart in our own repo.
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    );
  }
  return (
    <pre className="not-prose my-6 overflow-x-auto rounded-xl border border-fd-border bg-fd-muted p-4 font-mono text-[13px] leading-relaxed text-fd-muted-foreground">
      {chart}
    </pre>
  );
}
