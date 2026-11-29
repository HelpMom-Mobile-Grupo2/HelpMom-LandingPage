import React from "react";
import Link from "next/link";
import { Download, Heart, Info } from "lucide-react";

export const Logo = ({ size = "md" }: { size?: "md" | "sm" }) => (
  <Link href="/" className="flex min-h-11 items-center gap-2" aria-label="HelpMom, ir al inicio">
    <span className={`bg-brand-500 rounded-xl ${size === "md" ? "p-1.5" : "p-1"}`}>
      <Heart className={`${size === "md" ? "h-5 w-5" : "h-4 w-4"} text-white fill-white`} />
    </span>
    <span className={`${size === "md" ? "text-xl" : "text-lg"} font-extrabold text-ink tracking-tight`}>
      Help<span className="text-brand-500">Mom</span>
    </span>
  </Link>
);

export const Container = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

export const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[0.2em] text-brand-500">{children}</span>
);

export const SectionHeader = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
}) => (
  <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl md:text-[44px] md:leading-[1.15]">
      {title}
    </h2>
    {description && <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>}
  </div>
);

export const AcademicNote = ({ className = "" }: { className?: string }) => (
  <p
    className={`inline-flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900 ${className}`}
  >
    <Info className="mt-0.5 h-4 w-4 shrink-0" />
    Proyecto académico: HelpMom no reemplaza la atención médica.
  </p>
);

// Único llamado a la acción: lleva a la sección de descarga de la beta.
export const BetaButton = ({ className = "" }: { className?: string }) => (
  <a
    href="#descargar"
    className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-brand-200 transition hover:-translate-y-0.5 hover:bg-brand-600 ${className}`}
  >
    <Download className="h-4 w-4" />
    Probar la app (versión beta)
  </a>
);
