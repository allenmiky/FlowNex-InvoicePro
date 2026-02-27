import Link from "next/link";
import { notFound } from "next/navigation";

const pages: Record<string, { title: string; description: string }> = {
  fiverr: {
    title: "Fiverr Invoice Template",
    description: "Use this clean Fiverr invoice format for freelance services."
  },
  upwork: {
    title: "Upwork Invoice Template",
    description: "Professional invoice template tailored for Upwork projects."
  },
  "website-development": {
    title: "Website Development Invoice Template",
    description: "Prebuilt template for web design and development projects."
  },
  "video-editing": {
    title: "Video Editing Invoice Template",
    description: "Simple invoice template for reels, shorts, and long-form edits."
  }
};

export default function InvoiceTemplatePage({ params }: { params: { slug: string } }) {
  const item = pages[params.slug];
  if (!item) notFound();

  return (
    <section className="container-page py-16">
      <h1 className="text-3xl font-bold">{item.title}</h1>
      <p className="mt-4 max-w-2xl text-slate-700">{item.description}</p>
      <Link href="/signup" className="mt-8 inline-block rounded-lg bg-brand-600 px-4 py-2 text-white">
        Generate invoice
      </Link>
    </section>
  );
}
