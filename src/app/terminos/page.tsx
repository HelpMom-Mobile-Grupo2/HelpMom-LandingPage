import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AcademicNote, Container, Eyebrow } from "@/components/ui";
import { CONTACT_EMAIL, COURSE_NAME, TEAM_NAME, UNIVERSITY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos y privacidad — HelpMom",
  description:
    "Términos de uso y política de privacidad de HelpMom, proyecto académico del curso Aplicaciones para dispositivos móviles (UPC).",
};

const LAST_UPDATE = "29 de noviembre de 2026";

const SECTIONS = [
  { id: "simulacion", title: "1. Simulación educativa" },
  { id: "emergencias", title: "2. Emergencias" },
  { id: "privacidad", title: "3. Qué datos guardamos y para qué" },
  { id: "datos-sensibles", title: "4. Datos de salud: datos sensibles" },
  { id: "acompanante", title: "5. Qué ve el acompañante" },
  { id: "derechos-arco", title: "6. Derechos ARCO" },
  { id: "seguridad", title: "7. Seguridad" },
  { id: "etica", title: "8. Compromiso ético" },
  { id: "responsabilidad", title: "9. Responsabilidad" },
  { id: "cambios", title: "10. Cambios a estos términos" },
  { id: "ley-contacto", title: "11. Ley aplicable y contacto" },
];

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} className="scroll-mt-24 border-t border-line pt-10">
    <h2 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">{title}</h2>
    <div className="mt-4 space-y-4 text-base leading-relaxed text-muted [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
      {children}
    </div>
  </section>
);

export default function TerminosPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white font-sans text-ink selection:bg-brand-200">
      <Navbar />
      <main className="pt-28 pb-16 sm:pt-36 sm:pb-24">
        <Container>
          <header className="max-w-3xl">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl md:text-5xl">
              Términos de uso y privacidad
            </h1>
            <p className="mt-4 text-base text-muted">Última actualización: {LAST_UPDATE}</p>
            <AcademicNote className="mt-6" />
          </header>

          <div className="mt-12 grid gap-12 lg:grid-cols-[240px_1fr] lg:gap-16">
            <nav aria-label="Índice" className="lg:sticky lg:top-28 lg:self-start">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-500">Contenido</p>
              <ol className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold text-muted transition-colors hover:bg-brand-50 hover:text-brand-600"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <article className="max-w-3xl space-y-10">
              <Section id="simulacion" title="1. Simulación educativa">
                <p>
                  HelpMom es un <strong>proyecto académico</strong> desarrollado por estudiantes. La app y esta web
                  sirven para demostrar una idea de producto: <strong>no son un servicio de salud</strong> ni un
                  dispositivo médico.
                </p>
                <p>
                  Las mediciones que alimentan el semáforo de salud son <strong>simuladas</strong>, y las respuestas del
                  asistente son orientativas. Nada de lo que muestre HelpMom es un diagnóstico.{" "}
                  <strong>HelpMom no reemplaza a tu médico</strong>: consulta siempre a un profesional de salud ante
                  cualquier duda sobre tu embarazo.
                </p>
              </Section>

              <Section id="emergencias" title="2. Emergencias">
                <p>
                  HelpMom no es un servicio de emergencias. La alerta SOS solo avisa a tu acompañante; no llama a una
                  ambulancia ni a un centro de salud.
                </p>
                <div className="flex items-start gap-4 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-900">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0" />
                  <p>
                    Si tienes sangrado, dolor intenso, pérdida de líquido, fiebre alta, dejas de sentir a tu bebé o
                    cualquier otra señal de alarma, <strong className="text-red-900">llama al 106 (SAMU)</strong> o acude
                    de inmediato al centro de salud más cercano.
                  </p>
                </div>
              </Section>

              <Section id="privacidad" title="3. Qué datos guardamos y para qué">
                <p>Solo guardamos los datos necesarios para que la app funcione:</p>
                <ul>
                  <li>
                    <strong>Datos de cuenta</strong> (nombre, correo y rol de mamá o acompañante): para identificarte e
                    iniciar sesión.
                  </li>
                  <li>
                    <strong>Datos del embarazo</strong> (fecha de última menstruación y fecha probable de parto): para
                    calcular tu semana de embarazo y mostrarte el seguimiento semana a semana.
                  </li>
                  <li>
                    <strong>Registros diarios</strong> (síntomas y mediciones simuladas de frecuencia cardiaca fetal y
                    temperatura): para calcular el semáforo de salud y armar tu historial.
                  </li>
                  <li>
                    <strong>Conversaciones con el asistente</strong>: para mostrarte tu historial de consultas.
                  </li>
                  <li>
                    <strong>Vinculación con tu acompañante y alertas enviadas</strong> (Pasa la Voz y SOS): para
                    avisarle cuando lo necesitas.
                  </li>
                </ul>
                <p>
                  No vendemos tus datos ni los usamos con fines publicitarios. Al ser un proyecto académico, solo los usa
                  el equipo para que la app funcione y para evaluarla dentro del curso.
                </p>
              </Section>

              <Section id="datos-sensibles" title="4. Datos de salud: datos sensibles">
                <p>
                  La <strong>Ley N.° 29733, Ley de Protección de Datos Personales</strong> del Perú, considera los datos
                  referidos a la salud como <strong>datos sensibles</strong>. Por eso:
                </p>
                <ul>
                  <li>Solo los tratamos con tu consentimiento expreso, que das al crear tu cuenta.</li>
                  <li>Los usamos únicamente para las finalidades descritas en la sección anterior.</li>
                  <li>Puedes retirar tu consentimiento en cualquier momento y pedir que eliminemos tus datos.</li>
                </ul>
              </Section>

              <Section id="acompanante" title="5. Qué ve el acompañante">
                <p>
                  Tu acompañante solo accede a tu información si se vincula con el código que tú generas en la app
                  (código QR o código manual). Una vez vinculado, puede ver:
                </p>
                <ul>
                  <li>Tu nombre y tu semana de embarazo.</li>
                  <li>El color de tu semáforo de salud, con un mensaje general.</li>
                  <li>Las alertas Pasa la Voz y SOS que le envías.</li>
                  <li>Los tips del día para acompañarte.</li>
                </ul>
                <p>
                  <strong>Nunca ve</strong> tus mediciones, tus síntomas ni tus conversaciones con el asistente.
                </p>
                <p>Puedes desvincularlo cuando quieras desde Perfil y deja de ver tu información.</p>
              </Section>

              <Section id="derechos-arco" title="6. Derechos ARCO">
                <p>Como titular de tus datos, puedes ejercer en cualquier momento tus derechos de:</p>
                <ul>
                  <li>
                    <strong>Acceso</strong>: saber qué datos tuyos tenemos y cómo los usamos.
                  </li>
                  <li>
                    <strong>Rectificación</strong>: corregir datos inexactos o incompletos.
                  </li>
                  <li>
                    <strong>Cancelación</strong>: pedir que eliminemos tus datos.
                  </li>
                  <li>
                    <strong>Oposición</strong>: oponerte a un uso concreto de tus datos.
                  </li>
                </ul>
                <p>
                  Escríbenos a{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=Derechos%20ARCO`}
                    className="font-semibold text-brand-600 underline underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>{" "}
                  indicando qué derecho quieres ejercer. Responderemos dentro de los plazos que fija la normativa.
                </p>
              </Section>

              <Section id="seguridad" title="7. Seguridad">
                <p>
                  Toda la comunicación entre la app, esta web y nuestros servidores viaja cifrada mediante{" "}
                  <strong>HTTPS</strong>. El acceso a los datos está restringido a tu cuenta y a la del acompañante que
                  vincules.
                </p>
                <p>
                  Ningún sistema es 100 % seguro. Si detectamos un incidente que afecte tus datos, te lo comunicaremos.
                </p>
              </Section>

              <Section id="etica" title="8. Compromiso ético">
                <p>El equipo se compromete a desarrollar HelpMom siguiendo:</p>
                <ul>
                  <li>
                    El <strong>Código de Ética y Práctica Profesional de la Ingeniería de Software de ACM/IEEE</strong>,
                    que nos pide actuar en favor del interés público, ser honestos sobre las limitaciones del software y
                    no poner en riesgo la salud ni la privacidad de las personas.
                  </li>
                  <li>
                    El <strong>Código de Ética del Colegio de Ingenieros del Perú (CIP)</strong>, que exige ejercer la
                    ingeniería con responsabilidad, veracidad y respeto por la vida y la seguridad de las personas.
                  </li>
                </ul>
                <p>
                  Por eso decimos con claridad que las mediciones son simuladas y que HelpMom no reemplaza la atención
                  médica.
                </p>
              </Section>

              <Section id="responsabilidad" title="9. Responsabilidad">
                <p>
                  HelpMom se ofrece «tal cual», con fines educativos y sin garantías de disponibilidad ni de exactitud.
                  El equipo no se hace responsable de decisiones de salud tomadas en base a la información de la app.
                  Ante cualquier duda, la referencia es siempre tu médico.
                </p>
              </Section>

              <Section id="cambios" title="10. Cambios a estos términos">
                <p>
                  Podemos actualizar estos términos a medida que el proyecto avance. Publicaremos aquí cada nueva versión
                  con su fecha de actualización. Si el cambio es importante, te avisaremos dentro de la app.
                </p>
              </Section>

              <Section id="ley-contacto" title="11. Ley aplicable y contacto">
                <p>Estos términos se rigen por las leyes de la República del Perú.</p>
                <p>
                  HelpMom es desarrollado por el equipo <strong>{TEAM_NAME}</strong> para el curso{" "}
                  <strong>«{COURSE_NAME}»</strong> de la {UNIVERSITY}.
                </p>
                <p>
                  Contacto:{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-brand-600 underline underline-offset-4">
                    {CONTACT_EMAIL}
                  </a>
                </p>
              </Section>

              <p className="pt-4">
                <Link
                  href="/"
                  className="inline-flex min-h-11 items-center text-sm font-bold text-brand-600 hover:text-brand-500"
                >
                  ← Volver al inicio
                </Link>
              </p>
            </article>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
