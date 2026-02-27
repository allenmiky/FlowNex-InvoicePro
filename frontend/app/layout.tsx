import type { Metadata } from "next";
import "./globals.css";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Invoice Generator for Freelancers",
  description:
    "Create professional invoices in minutes. Built for freelancers and agencies."
});

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
