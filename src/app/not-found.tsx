import type { Metadata } from "next";
import Link from "next/link";

import { routes } from "@/config/routes";

export const metadata: Metadata = {
  title: "Not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-content px-(--layout-gutter) py-(--layout-section-y)">
      <p className="text-label text-subtle">404</p>
      <h1 className="text-display-md mt-5 text-fg-default">That page isn’t here.</h1>
      <p className="text-body mt-6 max-w-prose text-muted">
        The link may be old, or the page may have moved.
      </p>
      <Link
        href={routes.home}
        className="text-ui mt-8 inline-block text-accent underline-offset-4 hover:underline"
      >
        Back home
      </Link>
    </div>
  );
}
