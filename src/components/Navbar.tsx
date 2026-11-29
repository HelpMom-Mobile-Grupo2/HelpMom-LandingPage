"use client";
import { useState } from "react";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { Container, Logo } from "./ui";

// Rutas absolutas ("/#...") para que funcionen también desde /terminos.
const NAV_LINKS = [
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#funciones", label: "Funciones" },
  { href: "/#planes", label: "Planes" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 z-50 w-full border-b border-line/70 bg-white/85 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between sm:h-18">
          <Logo />

          <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-muted transition-colors hover:text-brand-500">
                {l.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/#descargar"
            className="hidden min-h-11 items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-600 lg:inline-flex"
          >
            <Download className="h-4 w-4" />
            Probar la beta
          </Link>

          <button
            className="-mr-2.5 rounded-xl p-2.5 text-ink lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="flex flex-col gap-1 pb-5 lg:hidden">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold text-muted hover:bg-brand-50 hover:text-brand-500"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/#descargar"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-500 px-5 py-3 text-sm font-bold text-white"
            >
              <Download className="h-4 w-4" />
              Probar la beta
            </Link>
          </div>
        )}
      </Container>
    </header>
  );
}
