import type { Metadata } from "next";
/* __SKILLMD_FONT_IMPORT__ */
import "./globals.css";

/* __SKILLMD_FONT_DECL__ */

export const metadata: Metadata = {
  title: "__SKILL_NAME__",
  description: "__SKILL_DESCRIPTION__",
  /* __SKILLMD_METADATA__ */
};

const fontClassName = "/* __SKILLMD_FONT_CLASS__ */";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${fontClassName}`.trim()}>
      <body>{children}</body>
    </html>
  );
}
