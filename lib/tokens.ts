export const tokens = {
  source: { url: "__SOURCE_URL__", host: "__SOURCE_HOST__" },
  name: "__SKILL_NAME__",
  description: "__SKILL_DESCRIPTION__",
  colors: {} as Record<string, string[]> | string[],
  typography: {
    families: [] as string[],
    sizes: [] as number[],
    weights: [] as number[],
  },
  radii: [] as string[],
  shadows: [] as string[],
  spacing: [] as string[],
  fontMap: {
    primary: "Inter",
    body: "Inter",
  },
} as const;

export type Tokens = typeof tokens;
