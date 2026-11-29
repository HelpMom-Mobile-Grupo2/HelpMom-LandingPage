import Link from "next/link";
import { Container, Logo } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <Logo size="sm" />
            <span className="text-xs text-muted">Cuidando de ti, cuidando de ambos.</span>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 text-xs font-semibold lg:gap-x-8 text-muted">
            <Link href="/terminos" className="inline-flex min-h-11 items-center transition-colors hover:text-brand-500">Términos y condiciones</Link>
            <Link href="/terminos#privacidad" className="inline-flex min-h-11 items-center transition-colors hover:text-brand-500">Política de privacidad</Link>
            <Link href="/#contacto" className="inline-flex min-h-11 items-center transition-colors hover:text-brand-500">Ayuda</Link>
          </div>

          <div className="text-xs font-semibold text-muted">© {new Date().getFullYear()} HelpMom</div>
        </div>
        <p className="mt-8 border-t border-line pt-6 text-center text-xs text-muted">
          Proyecto académico: HelpMom no reemplaza la atención médica. Ante una emergencia, llama al 106 (SAMU).
        </p>
      </Container>
    </footer>
  );
}
