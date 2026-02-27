import Link from "next/link";

export default function MarketingLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div>
      <header className="border-b border-slate-200 bg-white">
        <div className="container-page flex h-16 items-center justify-between">
          <Link href="/" className="text-lg font-semibold">
            InvoicePro
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/pricing">Pricing</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/login">Login</Link>
          </nav>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
