"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AcademicNote, BetaButton, Container, Eyebrow, SectionHeader } from "@/components/ui";
import { CONTACT_EMAIL, FIREBASE_INVITE_URL } from "@/lib/site";
import {
  Check,
  MessageCircle,
  Users,
  BookOpen,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  Cpu,
  Stethoscope,
  Mail,
  Download,
  CalendarHeart,
  Siren,
  Megaphone,
  TriangleAlert,
  Quote,
  ClipboardList,
  BellRing,
  UserRound,
  HandHeart,
  Activity,
  CirclePlay,
} from "lucide-react";

// IDs de YouTube (lo que va después de "watch?v="). Si un ID está vacío se muestra
// un recuadro de "Video disponible pronto".
const YOUTUBE_PRODUCT_ID = "byt8gBcuR3w"; // "About the Product"
// TODO(equipo): poner el ID real del video "About the Team".
const YOUTUBE_TEAM_ID = ""; // "About the Team"

const HERO_POINTS = [
  { icon: CalendarHeart, label: "Seguimiento semana a semana" },
  { icon: Siren, label: "Semáforo de salud y alerta SOS" },
  { icon: Megaphone, label: "Pasa la Voz a tu pareja" },
];

/* ---------- Shared pieces ---------- */

/* ---------- Sections ---------- */

const Hero = () => (
  <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-24">
    <div className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-brand-100/70 blur-3xl" />
    <Container>
      <div className="relative grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5">
            <Sparkles className="h-4 w-4 text-brand-500" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-500">Para gestantes y sus parejas</span>
          </div>

          <h1 className="text-[32px] font-extrabold leading-[1.12] tracking-tight text-ink min-[400px]:text-4xl sm:text-5xl lg:text-[52px]">
            Que tu pareja sepa cuándo lo necesitas,{" "}
            <span className="text-brand-500">sin que tengas que explicarlo.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            HelpMom acompaña tu embarazo semana a semana, te avisa con un semáforo cuando algo no está bien y con un
            toque le pide ayuda a tu acompañante.
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {HERO_POINTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-brand-100">
                  <Icon className="h-5 w-5 text-brand-500" />
                </span>
                <span className="text-sm font-bold leading-snug text-ink">{label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center min-[420px]:gap-6">
            <BetaButton />
            <a
              href="#como-funciona"
              className="inline-flex min-h-11 items-center justify-center text-sm font-bold text-ink transition-colors hover:text-brand-600"
            >
              Ver cómo funciona <span className="ml-2" aria-hidden="true">→</span>
            </a>
          </div>

          <AcademicNote className="mt-8" />
        </div>

        <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[36px] bg-brand-100 sm:translate-x-5 sm:translate-y-5" />
          <div className="relative overflow-hidden rounded-[36px] bg-white p-2 shadow-xl shadow-brand-200/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero-embarazo.png"
              alt="Gestante sonriendo mientras usa su celular en casa"
              className="h-[340px] w-full rounded-[30px] object-cover object-[68%_center] min-[400px]:h-[420px] sm:h-[500px]"
            />
          </div>

          <div className="absolute bottom-6 -left-2 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 sm:bottom-8 sm:-left-8 sm:px-5 sm:py-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
            <div className="flex items-center gap-1 rounded-xl bg-emerald-50 p-2.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-200" />
              <span className="h-2.5 w-2.5 rounded-full bg-red-200" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Semáforo · Semana 24</p>
              <p className="text-sm font-extrabold text-ink">Todo se ve bien</p>
            </div>
          </div>

          <div className="absolute top-8 -right-3 hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.12)] sm:flex">
            <div className="rounded-xl bg-brand-50 p-2">
              <Megaphone className="h-4 w-4 text-brand-500" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Pasa la Voz</p>
              <p className="text-xs font-bold text-ink">Tu pareja: «Voy en camino»</p>
            </div>
          </div>
        </div>
      </div>
    </Container>
  </section>
);

const PROBLEM_STAT = {
  value: "69,9 %",
  label: "de las gestantes de un centro de salud de Lima presentó ansiedad prenatal",
  source: "Salgado-Contreras et al., 2023",
};

const PROBLEM_PAINS = [
  { icon: MessageCircle, text: "Dudas a deshoras que terminan en búsquedas en internet." },
  { icon: TriangleAlert, text: "Molestias que se soportan en silencio para no preocupar a nadie." },
  { icon: Users, text: "Una pareja que quiere ayudar, pero no sabe qué está pasando." },
];

const Problem = () => (
  <section id="problema" className="py-16 sm:py-20 lg:py-24">
    <Container>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow>El problema</Eyebrow>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl md:text-[44px] md:leading-[1.15]">
            El embarazo se vive con ansiedad.{" "}
            <span className="text-brand-500">Y la pareja, desde afuera.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
            Muchas gestantes primerizas viven con una preocupación constante por su bebé. Cuando no pueden consultar a
            un profesional, buscan sus síntomas en internet o aguantan las molestias en silencio. Mientras tanto, su
            pareja no sabe qué ocurre en cada etapa ni cómo ayudar, y solo atina a preguntar una y otra vez «¿cómo te
            sientes?».
          </p>
          <ul className="mt-8 space-y-3">
            {PROBLEM_PAINS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-sm text-muted sm:text-base">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50">
                  <Icon className="h-4 w-4 text-brand-500" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-center gap-6">
          <figure className="relative rounded-[32px] bg-ink p-8 text-white sm:p-10">
            <Quote className="mb-6 h-8 w-8 text-brand-300" />
            <blockquote className="text-xl font-bold leading-snug sm:text-2xl">
              Los acompañantes describieron su propio rol en el embarazo como el de un{" "}
              <span className="text-brand-300">«espectador»</span>.
            </blockquote>
            <figcaption className="mt-6 text-sm text-white/75">
              Hallazgo de nuestras entrevistas de validación a gestantes y acompañantes primerizos de Lima.
            </figcaption>
          </figure>

          <figure className="rounded-[32px] border border-line bg-brand-50 p-8 sm:p-10">
            <p className="text-4xl font-extrabold tracking-tight text-brand-500 sm:text-5xl">{PROBLEM_STAT.value}</p>
            <p className="mt-2 text-base font-semibold text-ink">{PROBLEM_STAT.label}</p>
            <figcaption className="mt-4 text-xs text-muted">
              Fuente: <cite className="not-italic">{PROBLEM_STAT.source}</cite>
            </figcaption>
          </figure>
        </div>
      </div>
    </Container>
  </section>
);

const STEPS = [
  {
    icon: ClipboardList,
    title: "Registras cómo te sientes",
    desc: "Anotas tus síntomas y tus mediciones del día en pocos segundos.",
  },
  {
    icon: Siren,
    title: "HelpMom lo interpreta con el semáforo",
    desc: "Verde si todo va bien, amarillo si conviene prestar atención y rojo si debes buscar ayuda médica.",
  },
  {
    icon: BellRing,
    title: "Tu acompañante recibe la alerta",
    desc: "Le llega al celular lo que necesitas y responde «Voy en camino» con un solo toque.",
  },
];

const HowItWorks = () => (
  <section id="como-funciona" className="bg-brand-50/60 py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader
        eyebrow="Cómo funciona"
        title="Tres pasos, cero explicaciones."
        description="Tú solo registras cómo te sientes. HelpMom se encarga de avisarle a quien te acompaña."
      />
      <ol className="grid gap-6 md:grid-cols-3">
        {STEPS.map(({ icon: Icon, title, desc }, idx) => (
          <li key={title} className="relative rounded-3xl border border-line bg-white p-7">
            <div className="mb-6 flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100">
                <Icon className="h-5 w-5 text-brand-500" />
              </span>
              <span className="text-5xl font-extrabold text-brand-100" aria-hidden="true">
                {idx + 1}
              </span>
            </div>
            <h3 className="text-lg font-extrabold text-ink">
              <span className="sr-only">Paso {idx + 1}: </span>
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{desc}</p>
          </li>
        ))}
      </ol>
    </Container>
  </section>
);

const AUDIENCES = [
  {
    icon: UserRound,
    title: "Para la mamá",
    subtitle: "Tu embarazo, bajo control y sin estrés.",
    items: [
      "Seguimiento del embarazo semana a semana",
      "Registro diario de síntomas y mediciones",
      "Semáforo de salud fácil de entender",
      "Asistente IA para tus dudas de rutina",
      "Pasa la Voz y alerta SOS con un toque",
    ],
    card: "bg-white border-line",
  },
  {
    icon: HandHeart,
    title: "Para el acompañante",
    subtitle: "Deja de ser espectador y acompaña de verdad.",
    items: [
      "Vinculación con la cuenta de la mamá por código QR",
      "Alertas de Pasa la Voz y SOS en tu celular",
      "Respuesta «Voy en camino» con un toque",
      "Estado del semáforo de tu pareja",
      "Consejos diarios para cada etapa, sin tecnicismos",
    ],
    card: "bg-brand-50 border-brand-200",
  },
];

const ForWhom = () => (
  <section id="para-quien" className="py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader
        eyebrow="Dos apps, un mismo equipo"
        title="Pensado para los dos."
        description="Cada uno tiene su propia app, conectadas entre sí para que nadie se quede afuera."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {AUDIENCES.map(({ icon: Icon, title, subtitle, items, card }) => (
          <div key={title} className={`rounded-[32px] border p-7 sm:p-10 ${card}`}>
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-100">
                <Icon className="h-6 w-6 text-brand-500" />
              </span>
              <div>
                <h3 className="text-xl font-extrabold text-ink">{title}</h3>
                <p className="text-sm text-muted">{subtitle}</p>
              </div>
            </div>
            <ul className="mt-8 space-y-4">
              {items.map((item) => (
                <PlanFeature key={item}>{item}</PlanFeature>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Container>
  </section>
);

const VIDEOS = [
  { id: YOUTUBE_PRODUCT_ID, title: "About the Product", desc: "Mira cómo funciona HelpMom de principio a fin." },
  { id: YOUTUBE_TEAM_ID, title: "About the Team", desc: "Conoce al equipo HelpMom-Mobile-Grupo2 detrás del proyecto." },
];

const VideoEmbed = ({ id, title }: { id: string; title: string }) => (
  <div className="aspect-video w-full overflow-hidden rounded-3xl bg-ink">
    {id ? (
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={`Video de HelpMom: ${title}`}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    ) : (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-white/80">
        <CirclePlay className="h-12 w-12 text-brand-300" />
        <p className="text-sm font-semibold">Video disponible pronto</p>
      </div>
    )}
  </div>
);

const Videos = () => (
  <section id="videos" className="bg-brand-50/60 py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader
        eyebrow="Conoce HelpMom"
        title="El producto y el equipo, en video."
        description="Dos videos cortos para entender qué hacemos y quiénes somos."
      />
      <div className="grid gap-8 md:grid-cols-2">
        {VIDEOS.map(({ id, title, desc }) => (
          <div key={title}>
            <VideoEmbed id={id} title={title} />
            <h3 className="mt-5 text-lg font-extrabold text-ink">{title}</h3>
            <p className="mt-1 text-sm text-muted">{desc}</p>
          </div>
        ))}
      </div>
    </Container>
  </section>
);

// Citas de las entrevistas de validación (informe, sección 2.2.2).
const TESTIMONIALS = [
  {
    quote:
      "Me gustaría un botón para avisarle a mi pareja sin tener que dar explicaciones, y que mi historial se quede solo para mí.",
    name: "Aixa",
    role: "Gestante · 25 años, Monterrico",
  },
  {
    quote:
      "Como papá primerizo me sentía un espectador. Saber qué necesita ella cada día, sin estar preguntando todo el tiempo, cambiaría mucho las cosas.",
    name: "Manuel",
    role: "Acompañante · 21 años, Lince",
  },
  {
    quote:
      "Ahora vivo lejos de mi pareja, así que poder avisarle rápido y ver un semáforo de cómo estoy me daría mucha tranquilidad.",
    name: "Sofía",
    role: "Gestante · 20 años, Pueblo Libre",
  },
];

const Testimonials = () => (
  <section id="testimonios" className="py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader
        eyebrow="Lo que nos contaron"
        title="Voces de nuestras entrevistas."
        description="Lo que nos contaron gestantes y acompañantes en nuestras entrevistas de validación (Lima, 2026)."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map(({ quote, name, role }) => (
          <figure
            key={name}
            className="flex flex-col rounded-3xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-100"
          >
            <Quote className="mb-4 h-6 w-6 text-brand-300" />
            <blockquote className="flex-grow leading-relaxed text-ink">«{quote}»</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-sm font-extrabold text-brand-600">
                {name.charAt(0)}
              </span>
              <span>
                <span className="block text-sm font-bold text-ink">{name}</span>
                <span className="block text-xs text-muted">{role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Container>
  </section>
);

const Mission = () => {
  const pillars = [
    { icon: Cpu, title: "Tecnología", desc: "Mediciones y datos claros para entender lo que pasa en tu cuerpo." },
    { icon: Sparkles, title: "Inteligencia artificial", desc: "Respuestas inmediatas y orientación cuando más la necesitas." },
    { icon: Stethoscope, title: "Cuidado humano", desc: "Un historial ordenado para revisar con tu médico en cada control." },
  ];
  return (
    <section id="nosotros" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>Nuestra misión</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl md:text-[44px] md:leading-[1.15]">
              Cuidarte también es <span className="text-brand-500">escucharte.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              En HelpMom creemos que ninguna mamá debería sentirse sola al tomar decisiones sobre su salud. Por eso
              conectamos tecnología, inteligencia artificial y el cuidado humano de los profesionales para acompañarte en
              cada etapa.
            </p>
          </div>
          <ul className="space-y-4">
            {pillars.map(({ icon: Icon, title, desc }) => (
              <li key={title} className="flex gap-4 rounded-3xl border border-line p-5 sm:gap-5 sm:p-6 transition hover:border-brand-200 hover:bg-brand-50/50">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50">
                  <Icon className="h-5 w-5 text-brand-500" />
                </div>
                <div>
                  <h3 className="font-extrabold text-ink">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      title: "Mediciones simuladas",
      desc: "El semáforo se alimenta de mediciones simuladas para mostrar cómo funcionaría con un dispositivo real.",
      icon: Activity,
      color: "text-brand-500",
      iconBg: "bg-brand-100",
    },
    {
      title: "Triage inteligente",
      desc: "Resuelve tus dudas al instante con una IA entrenada para acompañarte.",
      icon: MessageCircle,
      color: "text-violet-500",
      iconBg: "bg-violet-100",
    },
    {
      title: "Modo compañero",
      desc: "Comparte cada señal y momento importante con quien te acompaña.",
      icon: Users,
      color: "text-amber-600",
      iconBg: "bg-amber-100",
    },
    {
      title: "Historial de síntomas y mediciones",
      desc: "Todo lo que registras, ordenado por fecha para revisarlo con tu médico.",
      icon: BookOpen,
      color: "text-sky-600",
      iconBg: "bg-sky-100",
    },
  ];

  return (
    <section id="funciones" className="bg-brand-50/60 py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeader
          eyebrow="Todo en un solo lugar"
          title="Hecho para acompañarte."
          description="Pequeñas herramientas que hacen una gran diferencia en tu día a día."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, desc, icon: Icon, color, iconBg }) => (
            <div
              key={title}
              className="rounded-3xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-100"
            >
              <div className={`${iconBg} mb-6 flex h-12 w-12 items-center justify-center rounded-2xl`}>
                <Icon className={`h-5 w-5 ${color}`} />
              </div>
              <h3 className="mb-2 text-lg font-extrabold text-ink">{title}</h3>
              <p className="text-sm leading-relaxed text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

const PlanFeature = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-3 text-sm text-muted">
    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100">
      <Check className="h-3 w-3 text-emerald-600" strokeWidth={3} />
    </span>
    {children}
  </li>
);

const Pricing = () => (
  <section id="planes" className="bg-brand-50/60 py-16 sm:py-20 lg:py-24">
    <Container>
      <SectionHeader
        eyebrow="Elige tu tranquilidad"
        title="Un plan para cada familia."
        description="Empieza gratis y mejora cuando lo necesites. Sin compromisos."
      />

      <div className="mx-auto grid max-w-md items-stretch gap-8 md:max-w-4xl md:grid-cols-2 md:gap-6 lg:gap-8">
        {/* Plan Básico */}
        <div className="flex flex-col rounded-[32px] border border-line bg-white p-7 sm:p-10 md:p-8 lg:p-10">
          <h3 className="text-xl font-extrabold text-ink">Plan Básico</h3>
          <p className="mt-2 text-sm text-muted">Para empezar a sentirte acompañada.</p>
          <div className="mt-6 flex items-baseline gap-2">
            <span className="text-5xl font-extrabold tracking-tight text-ink">Gratis</span>
          </div>
          <p className="mt-1 text-sm text-muted">Para siempre, sin tarjeta.</p>

          <div className="my-8 h-px w-full bg-line" />

          <ul className="mb-10 flex-grow space-y-4">
            <PlanFeature>Monitoreo diario de bienestar</PlanFeature>
            <PlanFeature>Chatbot IA de triage</PlanFeature>
            <PlanFeature>Contenido por etapa</PlanFeature>
          </ul>
          <a
            href="#descargar"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-brand-500 py-3.5 text-sm font-bold text-brand-500 transition hover:bg-brand-50"
          >
            <Download className="h-4 w-4" />
            Probar la beta gratis
          </a>
        </div>

        {/* Plan Cuidado Integral */}
        <div className="relative flex flex-col rounded-[32px] border-2 border-brand-300 bg-white p-7 shadow-xl shadow-brand-100 sm:p-10 md:p-8 lg:p-10">
          <span className="absolute -top-3.5 right-6 rounded-full sm:right-8 bg-brand-500 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white shadow-sm">
            Más elegido
          </span>
          <h3 className="text-xl font-extrabold text-ink">Plan Cuidado Integral</h3>
          <p className="mt-2 text-sm text-muted">El acompañamiento que tú y tu bebé merecen.</p>
          <div className="mt-6 flex items-baseline gap-2">
            <span className="text-5xl font-extrabold tracking-tight text-ink">$19.99</span>
            <span className="text-sm font-medium text-muted">/ mes</span>
          </div>
          <p className="mt-1 text-sm text-muted">Cancela cuando quieras.</p>

          <div className="my-8 h-px w-full bg-brand-200" />

          <ul className="mb-10 flex-grow space-y-4">
            <PlanFeature>Todo lo del Plan Básico</PlanFeature>
            <PlanFeature>Mediciones simuladas y alertas a tu acompañante</PlanFeature>
            <PlanFeature>Historial de síntomas y mediciones</PlanFeature>
            <PlanFeature>Modo Compañero para tu familia</PlanFeature>
          </ul>
          <a
            href="#descargar"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-brand-600"
          >
            <Download className="h-4 w-4" />
            Probar la beta
          </a>
        </div>
      </div>
    </Container>
  </section>
);

const FAQS = [
  {
    q: "¿Las mediciones son reales?",
    a: "No. HelpMom es un proyecto académico: las mediciones que alimentan el semáforo son simuladas para mostrar cómo funcionaría la app con un dispositivo de monitoreo. No las uses para tomar decisiones sobre tu salud.",
  },
  {
    q: "¿El Plan Básico es realmente gratis?",
    a: "Sí. Descargas la app, creas tu cuenta y accedes al monitoreo diario, al chatbot de triage y al contenido por etapa sin costo. Puedes pasar al Plan Cuidado Integral cuando quieras desde la app.",
  },
  {
    q: "¿HelpMom reemplaza la consulta médica?",
    a: "No. HelpMom te ayuda a llevar un registro y a comunicarte con tu acompañante, pero no diagnostica. Consulta siempre a tu médico y, ante una emergencia, llama al 106 (SAMU).",
  },
  {
    q: "¿Puedo compartir el seguimiento con mi familia?",
    a: "Sí, el plan Cuidado Integral incluye el 'Modo Compañero' para que invites a tu pareja o familiares a ver las actualizaciones importantes.",
  },
];

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
          <div>
            <Eyebrow>Estamos para ayudarte</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl md:text-[44px] md:leading-[1.15]">
              Preguntas frecuentes.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Si tienes otra pregunta, escríbenos. Nos encantará escucharte.
            </p>
            <a
              href="#contacto"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-brand-500 transition-colors hover:text-brand-600"
            >
              Hablar con nosotros <span className="ml-2">→</span>
            </a>
          </div>

          <div className="space-y-3 lg:col-span-2">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="rounded-2xl border border-line bg-white transition-colors hover:border-brand-200">
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    aria-expanded={isOpen}
                  >
                    <span className="font-bold text-ink">{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6 sm:pb-6">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

const BETA_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  "Quiero probar la beta de HelpMom"
)}&body=${encodeURIComponent(
  "Hola, quiero probar la beta de HelpMom.\n\nNombre:\nCorreo para la invitación:\nCelular (Android o iPhone):\nSoy (gestante / acompañante):"
)}`;

const BETA_STEPS = [
  "Pídenos acceso por correo.",
  "Recibe la invitación de Firebase App Distribution.",
  "Instala HelpMom y crea tu cuenta.",
];

const DownloadCTA = () => (
  <section id="descargar" className="py-16 sm:py-20 lg:py-24">
    <Container>
      <div className="relative overflow-hidden rounded-[32px] bg-ink px-6 py-12 sm:rounded-[40px] sm:px-12 sm:py-16 lg:px-14">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-300/20 blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <div>
            <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[0.2em] text-brand-300">
              Versión beta
            </span>
            <h2 className="text-[28px] font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-[44px]">
              Prueba HelpMom antes que nadie.
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-white/75">
              La app todavía no está en las tiendas. La distribuimos con{" "}
              <strong className="text-white">Firebase App Distribution</strong>, la herramienta de Google para
              compartir versiones de prueba: pídenos acceso y te llegará una invitación a tu correo.
            </p>
            <ol className="mt-8 space-y-3">
              {BETA_STEPS.map((step, idx) => (
                <li key={step} className="flex items-center gap-3 text-sm text-white/85">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-extrabold text-brand-300">
                    {idx + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-4 rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 sm:p-8">
            <a
              href={BETA_MAILTO}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-ink transition hover:bg-brand-50"
            >
              <Mail className="h-4 w-4" />
              Pedir acceso a la beta
            </a>
            {FIREBASE_INVITE_URL && (
              <a
                href={FIREBASE_INVITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
                Unirme con el enlace de invitación
              </a>
            )}
            <p className="text-center text-xs text-white/75">
              o escríbenos a <span className="break-all font-semibold text-white">{CONTACT_EMAIL}</span>
            </p>
            <p className="flex items-center justify-center gap-2 text-xs text-white/75">
              <ShieldCheck className="h-4 w-4" /> Conexión segura (HTTPS)
            </p>
          </div>
        </div>
      </div>
    </Container>
  </section>
);

// El formulario abre el cliente de correo con el mensaje ya escrito (no hay backend).
const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const body = `Nombre: ${data.get("nombre")}\nEmail: ${data.get("email")}\n\n${data.get("mensaje")}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Contacto desde la web de HelpMom")}&body=${encodeURIComponent(body)}`;
};

const Contact = () => (
  <section id="contacto" className="pb-16 sm:pb-20 lg:pb-24">
    <Container>
      <div className="grid gap-10 rounded-[32px] bg-brand-100 p-6 sm:rounded-[40px] sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
        <div>
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/70">
            <Mail className="h-5 w-5 text-brand-600" />
          </div>
          <h2 className="text-[28px] font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            Estamos a un mensaje de distancia.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            Cuéntanos cómo podemos acompañarte. Nuestro equipo te responderá con mucho cariño.
          </p>
        </div>
        <form className="space-y-4" onSubmit={handleContactSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              name="nombre"
              required
              aria-label="Tu nombre"
              placeholder="Tu nombre"
              className="w-full rounded-2xl bg-white px-5 py-4 text-sm outline-none ring-brand-300 transition placeholder:text-gray-500 focus:ring-2"
            />
            <input
              type="email"
              name="email"
              required
              aria-label="Tu email"
              placeholder="Tu email"
              className="w-full rounded-2xl bg-white px-5 py-4 text-sm outline-none ring-brand-300 transition placeholder:text-gray-500 focus:ring-2"
            />
          </div>
          <textarea
            name="mensaje"
            required
            rows={4}
            aria-label="Mensaje"
            placeholder="¿En qué podemos ayudarte?"
            className="w-full resize-none rounded-2xl bg-white px-5 py-4 text-sm outline-none ring-brand-300 transition placeholder:text-gray-500 focus:ring-2"
          />
          <button
            type="submit"
            className="w-full rounded-2xl bg-brand-500 py-4 font-bold text-white shadow-sm transition hover:bg-brand-600"
          >
            Enviar mensaje
          </button>
        </form>
      </div>
    </Container>
  </section>
);

export default function HelpMomLanding() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white font-sans text-ink selection:bg-brand-200">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <ForWhom />
        <Features />
        <Mission />
        <Videos />
        <Testimonials />
        <Pricing />
        <FAQ />
        <DownloadCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
