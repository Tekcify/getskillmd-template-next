import { PiArrowUpRight, PiSparkleFill } from "react-icons/pi";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Input } from "@/app/components/ui/input";
import { tokens } from "@/lib/tokens";

const HERO_ACCENT_LABEL = "Themed by getskillmd";

export default function HomePage() {
  const swatches = collectSwatches(tokens);
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <section className="flex flex-col items-start gap-6">
        <Badge>
          <PiSparkleFill className="size-3.5" />
          {HERO_ACCENT_LABEL}
        </Badge>
        <div className="space-y-3">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
            __SKILL_NAME__
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
            __SKILL_DESCRIPTION__
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button>Get started</Button>
          <Button variant="outline">View docs</Button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Color tokens
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {swatches.map((swatch) => (
            <Card key={swatch.label} className="flex h-full flex-col gap-3 p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground">{swatch.label}</span>
                <span className="font-mono text-xs text-muted-foreground">{swatch.hex}</span>
              </div>
              <div
                className="h-20 w-full rounded-lg border border-border"
                style={{ background: swatch.hex }}
              />
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Components
        </h2>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card className="space-y-4 p-6">
            <h3 className="text-base font-semibold sm:text-lg">Buttons</h3>
            <div className="flex flex-wrap items-center gap-2">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
          </Card>
          <Card className="space-y-4 p-6">
            <h3 className="text-base font-semibold sm:text-lg">Form</h3>
            <Input placeholder="hello@__SOURCE_HOST__" />
            <Button className="w-full">Subscribe</Button>
          </Card>
        </div>
      </section>

      <section>
        <Card className="flex flex-col items-start gap-3 p-6">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Tell your AI agent what to build
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            The skill rules already live in `.claude/skills/` and `.cursor/rules/`. Open this project in your
            editor and prompt your assistant with something like:
          </p>
          <pre className="w-full overflow-x-auto rounded-lg border border-border bg-card p-4 font-mono text-xs sm:text-sm">
            build me a pricing card using our design system
          </pre>
          <Button variant="outline" asChild>
            <a href="https://getskillmd.com" target="_blank" rel="noreferrer">
              Browse more skills
              <PiArrowUpRight className="size-4" />
            </a>
          </Button>
        </Card>
      </section>
    </main>
  );
}

interface Swatch {
  label: string;
  hex: string;
}

function collectSwatches(input: typeof tokens): Swatch[] {
  const colors = input.colors;
  const result: Swatch[] = [];
  if (Array.isArray(colors)) {
    for (let index = 0; index < colors.length; index += 1) {
      result.push({ label: `Color ${index + 1}`, hex: colors[index] });
    }
  } else if (colors && typeof colors === "object") {
    for (const [group, list] of Object.entries(colors)) {
      list.forEach((hex, index) => {
        const label = list.length > 1 ? `${formatLabel(group)} ${index + 1}` : formatLabel(group);
        result.push({ label, hex });
      });
    }
  }
  return result.slice(0, 9);
}

function formatLabel(value: string): string {
  return value
    .split(/[-_\s]+/)
    .map((part) => (part.length === 0 ? part : part[0].toUpperCase() + part.slice(1)))
    .join(" ");
}
