import { useState } from "react";
import ForwardedIconComponent from "@/components/common/genericIconComponent";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/utils";

const DISMISS_KEY = "langflow-1.9-announcement-dismissed";

const features = [
  {
    icon: "Sparkles",
    title: "Hunters X Assistant",
    description:
      "Build components and flows from natural language — right inside the UI.",
  },
  {
    icon: "Wrench",
    title: "Flow DevOps Toolkit",
    description:
      "Deploy, version, and operate flows as first-class artifacts in your CI/CD pipeline.",
  },
  {
    icon: "Network",
    title: "MCP Interoperability",
    description:
      "Expose any flow as an MCP server or connect AI coding agents via the MCP protocol.",
  },
];

export default function ReleaseAnnouncementBanner() {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(DISMISS_KEY) === "true";
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const handleDismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, "true");
    } catch {
      // ignore storage errors
    }
    setDismissed(true);
  };

  return (
    <div
      className={cn(
        "relative mx-4 mt-4 rounded-xl border border-accent-foreground/10 bg-gradient-to-r from-indigo-950/60 via-violet-950/60 to-indigo-950/60 p-5 shadow-md",
      )}
    >
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-2 top-2 h-6 w-6 text-muted-foreground hover:text-foreground"
        onClick={handleDismiss}
        aria-label="Dismiss announcement"
      >
        <ForwardedIconComponent name="X" className="h-3.5 w-3.5" />
      </Button>

      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-500/20">
          <ForwardedIconComponent
            name="Zap"
            className="h-4 w-4 text-violet-400"
          />
        </div>
        <div className="flex-1 pr-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-xs font-semibold text-violet-300">
              NEW
            </span>
            <h3 className="text-sm font-semibold text-foreground">
              Langflow 1.9 is here
            </h3>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            New capabilities for building, operating, and integrating AI
            workflows — available now in your self-hosted instance.
          </p>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex items-start gap-2 rounded-lg bg-white/5 px-3 py-2"
              >
                <ForwardedIconComponent
                  name={f.icon}
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400"
                />
                <div>
                  <p className="text-xs font-medium text-foreground">
                    {f.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {f.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-3">
            <a
              href="https://www.langflow.org/blog/langflow-1-9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-violet-400 hover:text-violet-300 hover:underline"
            >
              Read the release blog
              <ForwardedIconComponent name="ExternalLink" className="h-3 w-3" />
            </a>
            <button
              onClick={handleDismiss}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
