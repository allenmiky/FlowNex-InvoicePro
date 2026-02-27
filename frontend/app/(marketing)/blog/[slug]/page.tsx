import { notFound } from "next/navigation";

const postContent: Record<string, { title: string; body: string }> = {
  "how-to-send-invoice-to-client": {
    title: "How to send invoice to client",
    body: "Use clear terms, due date, and payment instructions. Follow up professionally."
  },
  "fiverr-invoice-sample": {
    title: "Fiverr invoice sample",
    body: "Include project name, order ID reference, and service breakdown."
  },
  "upwork-invoice-format": {
    title: "Upwork invoice format",
    body: "Use milestone-level detail and map hours/services to each line item."
  }
};

export default function BlogSlugPage({ params }: { params: { slug: string } }) {
  const post = postContent[params.slug];
  if (!post) notFound();

  return (
    <article className="container-page py-16">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="mt-4 max-w-2xl text-slate-700">{post.body}</p>
    </article>
  );
}
