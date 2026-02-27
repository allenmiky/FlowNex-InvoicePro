export type InvoiceTextTemplate = {
  id: string;
  title: string;
  defaultTerms: string;
  defaultItems: Array<{ description: string; quantity: number; unitPrice: number }>;
  paymentBlockType: "bank" | "wallet";
};

export const invoiceTextTemplates: InvoiceTextTemplate[] = [
  {
    id: "website-development",
    title: "Website Development",
    defaultTerms: "Payment due within 7 days. Late fees may apply after due date.",
    defaultItems: [
      { description: "Frontend development", quantity: 1, unitPrice: 450 },
      { description: "Backend integration", quantity: 1, unitPrice: 350 }
    ],
    paymentBlockType: "bank"
  },
  {
    id: "seo-monthly",
    title: "SEO Monthly Retainer",
    defaultTerms: "Monthly retainer, payable in advance.",
    defaultItems: [
      { description: "On-page optimization", quantity: 1, unitPrice: 200 },
      { description: "Reporting", quantity: 1, unitPrice: 100 }
    ],
    paymentBlockType: "wallet"
  },
  {
    id: "video-editing-reel",
    title: "Video Editing (Per Reel)",
    defaultTerms: "Includes one revision round.",
    defaultItems: [{ description: "Short-form reel edit", quantity: 1, unitPrice: 60 }],
    paymentBlockType: "wallet"
  }
];
