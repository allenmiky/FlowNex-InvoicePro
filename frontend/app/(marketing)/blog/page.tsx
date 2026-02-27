import Link from "next/link";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Blog | InvoicePro",
  description: "Invoice guides for freelancers.",
  path: "/blog"
});

const posts = [
  { slug: "how-to-send-invoice-to-client", title: "How to send invoice to client" },
  { slug: "fiverr-invoice-sample", title: "Fiverr invoice sample" },
  { slug: "upwork-invoice-format", title: "Upwork invoice format" }
];

export default function BlogPage() {
  return (
    <section className="container-page py-16">
      <h1 className="text-3xl font-bold">Blog</h1>
      <div className="mt-8 space-y-3">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="block rounded-lg border border-slate-200 bg-white p-4 hover:bg-slate-50"
          >
            {post.title}
          </Link>
        ))}
      </div>
    </section>
  );
}
