import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UCSC Course Planner",
  description:
    "An unofficial, source-grounded degree planning tool for UC Santa Cruz students.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
