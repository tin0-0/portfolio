"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
  { href: "/login", label: "Login" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Close the menu with the Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="site-header">
      <nav aria-label="Main" className="mx-auto max-w-4xl px-4 py-2 sm:px-6">
        <div className="flex items-center">
          <Link href="/" className="brand mr-auto" onClick={close}>
            TINO<span>.</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-x-5 sm:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="nav-link">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="flex min-h-11 min-w-11 items-center justify-center rounded border border-white/30 text-xl text-white sm:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden="true">{open ? "✕" : "☰"}</span>
          </button>
        </div>

        {/* Mobile dropdown */}
        {open && (
          <div id="mobile-menu" className="flex flex-col pb-3 pt-2 sm:hidden">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="nav-link block py-3 text-lg"
                onClick={close}
              >
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}