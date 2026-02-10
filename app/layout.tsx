import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "48h Prompt Playbook — Documentation",
  description:
    "AI-accelerated, human-verified full-stack web delivery — from client brief to production deploy in two days.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
