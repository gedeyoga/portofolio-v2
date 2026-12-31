"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { navItems } from "@/config/nav";

import { ThemeToggle } from "./theme-toggle";

export type MobileMenuProps = { email: string };

export function MobileMenu({ email }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  // Tidak perlu usePathname: setiap link panel memanggil setOpen(false)
  // lewat onClick, jadi tidak ada state sinkron di dalam effect.

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLButtonElement>('button[aria-label="Close menu"]')?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    const trigger = buttonRef.current;

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        className="text-label inline-flex min-h-(--target-touch) min-w-(--target-touch) items-center justify-center text-fg-default"
      >
        {open ? "Close" : "Menu"}
      </button>

      {/* Panel tetap di DOM (hidden saat tutup): kalau di-unmount, Next Link
          kehilangan target klik dan navigasi batal. */}
      <div
        id="mobile-menu-panel"
        ref={panelRef}
        hidden={!open}
        aria-hidden={!open}
        className="motion-menu-open fixed inset-0 z-40 flex flex-col justify-between bg-bg-default px-(--layout-gutter) py-5"
      >
        <div className="flex items-center justify-between border-b border-line-default pb-4">
          <span className="text-label text-subtle">MENU</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="text-label inline-flex min-h-(--target-touch) min-w-(--target-touch) items-center justify-center text-fg-default"
          >
            Close
          </button>
        </div>

        <nav aria-label="Mobile">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-display-sm block py-3 text-fg-default"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-between border-t border-line-default pt-5">
          <a
            href={`mailto:${email}`}
            className="text-ui text-accent underline-offset-4 hover:underline"
          >
            {email}
          </a>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
