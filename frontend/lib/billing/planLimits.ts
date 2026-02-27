export type Plan = "free" | "pro";

export const PLAN_LIMITS = {
  free: {
    invoicesPerMonth: 3,
    watermark: true,
    logoUpload: false
  },
  pro: {
    invoicesPerMonth: Number.POSITIVE_INFINITY,
    watermark: false,
    logoUpload: true
  }
} as const;

export function canCreateInvoice(plan: Plan, currentMonthCount: number) {
  const limit = PLAN_LIMITS[plan].invoicesPerMonth;
  if (limit === Number.POSITIVE_INFINITY) return true;
  return currentMonthCount < limit;
}
