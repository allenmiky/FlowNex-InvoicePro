import { Card } from "@/components/ui/Card";
import { PLAN_LIMITS } from "@/lib/billing/planLimits";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Pricing | InvoicePro",
  description: "Simple pricing for freelancers. Start free, upgrade when you grow.",
  path: "/pricing"
});

export default function PricingPage() {
  return (
    <section className="container-page py-16">
      <h1 className="text-3xl font-bold">Pricing</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card>
          <p className="text-xl font-semibold">Free</p>
          <p className="mt-2 text-sm text-slate-600">
            {PLAN_LIMITS.free.invoicesPerMonth} invoices/month, watermark enabled.
          </p>
        </Card>
        <Card>
          <p className="text-xl font-semibold">Pro</p>
          <p className="mt-2 text-sm text-slate-600">
            Unlimited invoices, no watermark, logo upload enabled.
          </p>
        </Card>
      </div>
    </section>
  );
}
