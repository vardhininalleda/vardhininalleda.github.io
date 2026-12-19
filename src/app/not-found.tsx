import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="page-width py-24 sm:py-32">
      <h1 className="type-heading">There’s no page at this address</h1>
      <p className="mt-3 max-w-[36rem] text-muted">The portfolio is a single page. Check the link, or start from the top.</p>
      <Link href="/" className="button button-primary mt-8">
        Go to the portfolio
      </Link>
    </main>
  );
}
