export type InvoiceLayoutTemplate = {
  id: string;
  name: string;
  accentColor: string;
  compact: boolean;
};

export const invoiceLayoutTemplates: InvoiceLayoutTemplate[] = [
  {
    id: "clean",
    name: "Clean",
    accentColor: "#109465",
    compact: false
  },
  {
    id: "minimal",
    name: "Minimal",
    accentColor: "#0f172a",
    compact: true
  }
];
