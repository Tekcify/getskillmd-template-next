# __SKILL_NAME__

__SKILL_DESCRIPTION__

This project was scaffolded with [getskillmd](https://getskillmd.com) and is themed using
the design tokens extracted from `__SOURCE_HOST__`.

## Getting started

```bash
pnpm install
pnpm dev
```

The design system docs (and rules for AI agents) live in:

- `.claude/skills/__SKILL_SLUG__/SKILL.md`
- `.cursor/rules/design-system.mdc`

The shared design tokens used by Tailwind live in:

- `app/globals.css`
- `lib/tokens.ts`

Need to update tokens to a newer version of the upstream skill?

```bash
npx getskillmd sync
```
