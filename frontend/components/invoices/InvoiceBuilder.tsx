"use client";

import { useMemo, useState } from "react";
import jsPDF from "jspdf";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { calculateInvoiceSubtotal } from "@/lib/utils/money";
import { PLAN_LIMITS, type Plan } from "@/lib/billing/planLimits";

type InvoiceItem = {
  description: string;
  quantity: number;
  unit_price: number;
};

const initialItems: InvoiceItem[] = [{ description: "Service", quantity: 1, unit_price: 100 }];

export function InvoiceBuilder({ plan = "free" }: { plan?: Plan }) {
  const [clientName, setClientName] = useState("");
  const [items, setItems] = useState<InvoiceItem[]>(initialItems);
  const subtotal = useMemo(() => calculateInvoiceSubtotal(items), [items]);

  const updateItem = (
    index: number,
    key: keyof InvoiceItem,
    value: string | number
  ) => {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [key]: value } : item))
    );
  };

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { description: "New service", quantity: 1, unit_price: 0 }
    ]);
  };

  const generatePdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Invoice", 14, 20);
    doc.setFontSize(11);
    doc.text(`Client: ${clientName || "N/A"}`, 14, 30);

    let y = 45;
    items.forEach((item) => {
      doc.text(
        `${item.description} - ${item.quantity} x ${item.unit_price.toFixed(2)}`,
        14,
        y
      );
      y += 8;
    });

    doc.setFontSize(12);
    doc.text(`Subtotal: ${subtotal.toFixed(2)}`, 14, y + 8);

    if (PLAN_LIMITS[plan].watermark) {
      doc.setTextColor(190);
      doc.setFontSize(36);
      doc.text("FREE PLAN", 55, 180, { angle: 35 });
    }

    doc.save(`invoice-${Date.now()}.pdf`);
  };

  return (
    <div className="space-y-4 rounded-xl bg-white p-5 shadow-sm">
      <Input
        placeholder="Client name"
        value={clientName}
        onChange={(e) => setClientName(e.target.value)}
      />
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div key={idx} className="grid grid-cols-12 gap-2">
            <Input
              className="col-span-6"
              value={item.description}
              onChange={(e) => updateItem(idx, "description", e.target.value)}
            />
            <Input
              className="col-span-2"
              type="number"
              value={item.quantity}
              onChange={(e) => updateItem(idx, "quantity", Number(e.target.value))}
            />
            <Input
              className="col-span-4"
              type="number"
              value={item.unit_price}
              onChange={(e) => updateItem(idx, "unit_price", Number(e.target.value))}
            />
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <Button type="button" variant="ghost" onClick={addItem}>
          Add item
        </Button>
        <Button type="button" onClick={generatePdf}>
          Download PDF
        </Button>
      </div>
    </div>
  );
}
