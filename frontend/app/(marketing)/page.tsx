import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "InvoicePro | Freelance Invoice Generator",
  description: "Create invoices, track clients, and send professional PDFs in minutes.",
  path: "/"
});

export default function LandingPage() {
  return (
    <section className="container-page py-20">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">For freelancers</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Generate invoices and get paid faster
        </h1>
        <p className="mt-5 text-lg text-slate-600">
          A simple invoice builder with templates, client management, and plan-based limits.
        </p>
        <div className="mt-8 flex gap-3">
          <Link href="/signup">
            <Button>Start free</Button>
          </Link>
          <Link href="/pricing">
            <Button variant="ghost">See pricing</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
