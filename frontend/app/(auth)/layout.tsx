export default function AuthLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="container-page flex min-h-screen items-center justify-center py-10">
      <div className="w-full max-w-md">{children}</div>
    </main>
  );
}
