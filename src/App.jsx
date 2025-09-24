import React, { useState } from "react";
import logo from "./assets/logo.png";

export default function LawFirmLanding() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // ---- Datos ----
  const areas = [
    {
      title: "Mercantil & Societario",
      desc: "Constituciones, pactos de socios, gobierno corporativo y M&A.",
      points: ["Due diligence ágil", "Pactos a medida", "Asesoría de consejo"],
      icon: <BriefcaseIcon />,
    },
    {
      title: "Laboral",
      desc: "Contratación, despidos, ERTEs y negociación colectiva.",
      points: ["Compliance laboral", "Auditoría salarial", "Defensa procesal"],
      icon: <UsersIcon />,
    },
    {
      title: "Fiscal",
      desc: "Planificación, inspecciones y reestructuraciones.",
      points: ["Optimización fiscal", "Precios de transferencia", "Recursos y reclamaciones"],
      icon: <ReceiptIcon />,
    },
    {
      title: "Tecnología & Privacidad",
      desc: "RGPD, contratos IT, ciberseguridad y propiedad intelectual.",
      points: ["Evaluaciones de impacto", "Políticas y formación", "Gestión de incidentes"],
      icon: <ShieldIcon />,
    },
    {
      title: "Litigación & Arbitraje",
      desc: "Estrategia procesal con enfoque negociador.",
      points: ["Medidas cautelares", "Ejecución de resoluciones", "ADR"],
      icon: <GavelIcon />,
    },
    {
      title: "Inmobiliario",
      desc: "Compraventas, arrendamientos, financiación y urbanismo.",
      points: ["Due diligence técnica", "Arrendamientos build-to-rent", "Project finance"],
      icon: <HomeIcon />,
    },
  ];

  const team = [
    {
      name: "María Gómez, Socia",
      role: "Mercantil & M&A",
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop",
      linkedin: "#",
    },
    {
      name: "Diego Pérez, Socio",
      role: "Litigación & Arbitraje",
      photo: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=800&auto=format&fit=crop",
      linkedin: "#",
    },
    {
      name: "Laura Sánchez, Senior",
      role: "Laboral",
      photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop",
      linkedin: "#",
    },
    {
      name: "Javier Ruiz, Senior",
      role: "Fiscal",
      photo:
        "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?_gl=1*1ii58jr*_ga*MTYxMTM0NTU2My4xNzMyMDE5Mjk5*_ga_8JE65Q40S6*czE3NTg3NDQyNDYkbzgkZzEkdDE3NTg3NDU1MjckajUyJGwwJGgw",
      linkedin: "#",
    },
  ];

  const testimonials = [
    {
      quote:
        "Transformaron un conflicto complejo en un acuerdo beneficioso para ambas partes.",
      name: "Ana Martín",
      role: "CEO, TecnoNova",
      photo:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
    },
    {
      quote:
        "Claridad, rapidez y una estrategia impecable. Muy recomendables.",
      name: "Luis Ortega",
      role: "Director Jurídico, FinCap",
      photo:
        "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=200&auto=format&fit=crop",
    },
    {
      quote:
        "Nos ayudaron a escalar con seguridad legal y privacidad desde el día uno.",
      name: "Carmen Vidal",
      role: "COO, HealthFirst",
      photo:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop",
    },
  ];

  const officeImages = [
    {
      src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
      alt: "Open space con luz natural",
    },
    {
      src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop",
      alt: "Sala de reuniones contemporánea",
    },
    {
      src: "https://images.pexels.com/photos/572056/pexels-photo-572056.jpeg?_gl=1*w588kq*_ga*MTYxMTM0NTU2My4xNzMyMDE5Mjk5*_ga_8JE65Q40S6*czE3NTg3NDQyNDYkbzgkZzEkdDE3NTg3NDQ1MTYkajQ3JGwwJGgw",
      alt: "Equipo colaborando en oficina moderna",
    },
    {
      src: "https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg?_gl=1*1rxm51j*_ga*MTYxMTM0NTU2My4xNzMyMDE5Mjk5*_ga_8JE65Q40S6*czE3NTg3NDQyNDYkbzgkZzEkdDE3NTg3NDQ0NjAkajM5JGwwJGgw",
      alt: "Recepción minimalista y luminosa",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 antialiased scroll-smooth selection:bg-[#1B3E66]/20 selection:text-neutral-900">
      {/* Skip link */}
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] rounded bg-[#1B3E66] px-3 py-2 text-white"
      >
        Saltar al contenido
      </a>

      {/* Top Bar */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a href="#home" className="flex items-center gap-2">
              <img
                className="h-10 w-auto mr-3"
                src={logo}
                alt="Lexia Abogados - logotipo"
                loading="eager"
                decoding="async"
              />
              <span className="font-semibold tracking-tight">Lexia Abogados</span>
            </a>

            <nav className="hidden md:flex items-center gap-8 text-sm">
              <a
                href="#servicios"
                className="rounded hover:text-[#1B3E66] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1B3E66] transition"
              >
                Áreas
              </a>
              <a
                href="#equipo"
                className="rounded hover:text-[#1B3E66] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1B3E66] transition"
              >
                Equipo
              </a>
              <a
                href="#clientes"
                className="rounded hover:text-[#1B3E66] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1B3E66] transition"
              >
                Clientes
              </a>
              <a
                href="#contacto"
                className="rounded hover:text-[#1B3E66] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1B3E66] transition"
              >
                Contacto
              </a>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <a
                href="#contacto"
                className="rounded-xl border border-[#1B3E66]/30 text-[#1B3E66] px-4 py-2 text-sm hover:bg-[#1B3E66]/5 transition"
              >
                Agendar llamada
              </a>
              <a
                href="#contacto"
                className="rounded-xl bg-[#1B3E66] px-4 py-2 text-sm text-white hover:bg-[#1B3E66]/90 transition"
              >
                Consulta gratuita
              </a>
            </div>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Abrir menú"
              className="md:hidden inline-flex items-center justify-center rounded-xl border border-neutral-300 p-2 hover:bg-neutral-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M3.75 6.75h16.5v1.5H3.75zM3.75 11.25h16.5v1.5H3.75zM3.75 15.75h16.5v1.5H3.75z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-neutral-200 bg-white">
            <div className="mx-auto max-w-7xl px-4 py-3 space-y-2">
              <a
                onClick={() => setMobileOpen(false)}
                href="#servicios"
                className="block rounded-lg px-3 py-2 hover:bg-neutral-100"
              >
                Áreas
              </a>
              <a
                onClick={() => setMobileOpen(false)}
                href="#equipo"
                className="block rounded-lg px-3 py-2 hover:bg-neutral-100"
              >
                Equipo
              </a>
              <a
                onClick={() => setMobileOpen(false)}
                href="#clientes"
                className="block rounded-lg px-3 py-2 hover:bg-neutral-100"
              >
                Clientes
              </a>
              <a
                onClick={() => setMobileOpen(false)}
                href="#contacto"
                className="block rounded-lg px-3 py-2 hover:bg-neutral-100"
              >
                Contacto
              </a>
              <a
                onClick={() => setMobileOpen(false)}
                href="#contacto"
                className="block rounded-lg border border-[#1B3E66]/30 text-[#1B3E66] px-3 py-2"
              >
                Agendar llamada
              </a>
              <a
                onClick={() => setMobileOpen(false)}
                href="#contacto"
                className="block rounded-lg bg-[#1B3E66] px-3 py-2 text-white"
              >
                Consulta gratuita
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          {/* Halos con color de marca */}
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-30 bg-gradient-to-tr from-[#1B3E66]/20 via-[#1B3E66]/10 to-[#1B3E66]/5" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full blur-3xl opacity-30 bg-gradient-to-tr from-[#1B3E66]/20 via-[#1B3E66]/10 to-[#1B3E66]/5" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-3 py-1 text-xs font-medium shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1B3E66] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1B3E66]" />
                </span>
                Respuesta en &lt; 24 h
              </span>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                Asesoría legal clara, ágil y orientada a resultados
              </h1>
              <p className="mt-5 text-neutral-700 text-lg leading-relaxed">
                En <strong>Lexia</strong> combinamos la excelencia técnica con una
                comunicación directa. Acompañamos a empresas y particulares en sus
                decisiones clave con soluciones eficaces y medibles.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#contacto"
                  className="rounded-xl bg-[#1B3E66] px-5 py-3 text-white shadow hover:bg-[#1B3E66]/90"
                >
                  Solicitar consulta
                </a>
                <a
                  href="#servicios"
                  className="rounded-xl border border-[#1B3E66]/30 text-[#1B3E66] px-5 py-3 hover:bg-[#1B3E66]/5"
                >
                  Ver áreas de práctica
                </a>
              </div>
              <div className="mt-6 flex items-center gap-6 text-sm text-neutral-600">
                <div className="flex items-center gap-2">
                  <StarIcon />
                  <span>+250 clientes</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldIcon />
                  <span>ISO 27001</span>
                </div>
                <div className="flex items-center gap-2">
                  <ClockIcon />
                  <span>Disponibles 24/7</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#1B3E66]/15 via-[#1B3E66]/10 to-[#1B3E66]/5 blur-2xl" />
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1529400971008-f566de0e6dfc?q=80&w=1400&auto=format&fit=crop"
                  alt="Sala de reuniones de un despacho de abogados"
                  width="1400"
                  height="1050"
                  fetchpriority="high"
                  decoding="async"
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-neutral-600">
                <Stat label="Tasa de éxito" value="92%" />
                <Stat label="Tiempo medio de respuesta" value="3h" />
                <Stat label="Valoración media" value="4.9/5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section
        id="servicios"
        aria-labelledby="servicios-title"
        className="border-t border-neutral-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2
                id="servicios-title"
                className="text-3xl sm:text-4xl font-semibold tracking-tight"
              >
                Áreas de práctica
              </h2>
              <p className="mt-2 text-neutral-600">
                Especialización con visión transversal del negocio.
              </p>
            </div>
            <a
              href="#contacto"
              className="hidden sm:inline-flex rounded-xl border border-[#1B3E66]/30 text-[#1B3E66] px-4 py-2 text-sm hover:bg-[#1B3E66]/5"
            >
              Habla con un abogado
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((a) => (
              <div
                key={a.title}
                className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="absolute right-4 top-4 rounded-full bg-[#1B3E66]/10 text-[#1B3E66] p-2">
                  {a.icon}
                </div>
                <h3 className="text-lg font-semibold pr-12">{a.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{a.desc}</p>
                <ul className="mt-4 space-y-2 text-sm text-neutral-700">
                  {a.points.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <CheckIcon />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contacto"
                  aria-label={`Consultar ahora área ${a.title}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#1B3E66] hover:underline"
                >
                  Consultar ahora <ArrowRightIcon />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators + Collage */}
      <section className="relative overflow-hidden border-t border-neutral-200 bg-gradient-to-b from-neutral-50 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                Un despacho moderno para retos actuales
              </h2>
              <p className="mt-3 text-neutral-700">
                Adoptamos herramientas digitales y metodologías ágiles para
                ofrecer un servicio cercano, eficiente y totalmente transparente.
              </p>
              <ul className="mt-6 space-y-3 text-neutral-800">
                {[
                  "Presupuestos cerrados y sin sorpresas",
                  "Panel de cliente con seguimiento de expedientes",
                  "Informes ejecutivos en lenguaje claro",
                  "Cumplimiento y seguridad de la información (ISO 27001)",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <SparkleIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex gap-3">
                <a
                  href="#contacto"
                  className="rounded-xl bg-[#1B3E66] px-5 py-3 text-white shadow hover:bg-[#1B3E66]/90"
                >
                  Empezar proyecto
                </a>
                <a
                  href="#clientes"
                  className="rounded-xl border border-[#1B3E66]/30 text-[#1B3E66] px-5 py-3 hover:bg-[#1B3E66]/5"
                >
                  Casos de éxito
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#1B3E66]/15 via-[#1B3E66]/10 to-[#1B3E66]/5 blur-2xl" />
              <div className="relative grid grid-cols-2 gap-4">
                {officeImages.map((img, i) => (
                  <div
                    key={i}
                    className="aspect-[4/3] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      width="800"
                      height="600"
                      loading="lazy"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="equipo" className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Equipo</h2>
          <p className="mt-2 text-neutral-600">
            Socios y abogados especialistas en cada materia.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <div
                key={m.name}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
              >
                <img
                  src={m.photo}
                  alt={m.name}
                  className="h-40 w-full rounded-xl object-cover"
                  loading="lazy"
                />
                <div className="mt-4">
                  <h3 className="font-semibold">{m.name}</h3>
                  <p className="text-sm text-neutral-600">{m.role}</p>
                </div>
                <div className="mt-4 flex items-center gap-3 text-sm text-neutral-700">
                  <a href="#contacto" className="inline-flex items-center gap-2 hover:underline">
                    <MailIcon /> Contactar
                  </a>
                  <a
                    href={m.linkedin || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`LinkedIn de ${m.name}`}
                    className="inline-flex items-center gap-2 hover:underline"
                  >
                    <LinkedInIcon /> LinkedIn
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients / Testimonials */}
      <section id="clientes" className="border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                Lo que dicen nuestros clientes
              </h2>
              <p className="mt-2 text-neutral-600">Confianza basada en resultados.</p>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-neutral-500">
              <span>4.9</span>
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIcon />
              <StarIconHalf />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
              >
                <blockquote className="text-neutral-800">“{t.quote}”</blockquote>
                <figcaption className="mt-4 flex items-center gap-3 text-sm text-neutral-600">
                  <img
                    src={t.photo}
                    alt={t.name}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-neutral-800">{t.name}</div>
                    <div>{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                Hablemos de tu caso
              </h2>
              <p className="mt-3 text-neutral-700">
                Cuéntanos brevemente tu situación y un abogado especialista te
                contactará en menos de 24 horas.
              </p>
              <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <InfoItem icon={<PhoneIcon />} title="Teléfono" value="+34 900 000 000" />
                <InfoItem icon={<PinIcon />} title="Oficinas" value="Madrid · Barcelona · Valencia" />
                <InfoItem icon={<ClockIcon />} title="Horario" value="L-V 9:00–19:00 (24/7 urgencias)" />
                <InfoItem icon={<MailIcon />} title="Email" value="contacto@lexia.legal" />
              </dl>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm"
              noValidate
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label htmlFor="nombre" className="block text-sm font-medium">
                    Nombre
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    autoComplete="name"
                    required
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-[#1B3E66]"
                    placeholder="Tu nombre"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="email" className="block text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-[#1B3E66]"
                    placeholder="tucorreo@email.com"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="tel" className="block text-sm font-medium">
                    Teléfono
                  </label>
                  <input
                    id="tel"
                    name="telefono"
                    autoComplete="tel"
                    inputMode="tel"
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-[#1B3E66]"
                    placeholder="+34"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="area" className="block text-sm font-medium">
                    Área de interés
                  </label>
                  <select
                    id="area"
                    name="area"
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-[#1B3E66]"
                  >
                    {areas.map((a) => (
                      <option key={a.title}>{a.title}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="msg" className="block text-sm font-medium">
                    Mensaje
                  </label>
                  <textarea
                    id="msg"
                    name="mensaje"
                    rows={4}
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-[#1B3E66]"
                    placeholder="Describe brevemente tu consulta"
                  />
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-neutral-600">
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    required
                    className="h-4 w-4 rounded border-neutral-300 accent-[#1B3E66]"
                  />
                  <label htmlFor="consent">
                    Acepto la <a href="/privacidad" className="underline">política de privacidad</a>
                  </label>
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-[#1B3E66] px-5 py-3 text-white hover:bg-[#1B3E66]/90"
                >
                  Enviar
                </button>
              </div>
              <p className="mt-3 text-xs text-neutral-500">
                Protegemos tus datos conforme al RGPD. Enviaremos un acuse de recibo a tu
                correo.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <img
                  src={logo}
                  alt="Lexia Abogados - logotipo"
                  className="h-8 w-auto"
                  loading="lazy"
                />
                <span className="font-semibold tracking-tight">Lexia Abogados</span>
              </div>
              <p className="mt-3 text-sm text-neutral-600">
                Estrategia legal moderna para empresas y particulares.
              </p>
            </div>
            <div>
              <h4 className="font-semibold">Áreas</h4>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                {areas.slice(0, 5).map((a) => (
                  <li key={a.title}>
                    <a href="#servicios" className="hover:underline">
                      {a.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Despacho</h4>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                <li>
                  <a href="#equipo" className="hover:underline">
                    Equipo
                  </a>
                </li>
                <li>
                  <a href="#clientes" className="hover:underline">
                    Clientes
                  </a>
                </li>
                <li>
                  <a href="#contacto" className="hover:underline">
                    Contacto
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Aviso legal
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline">
                    Privacidad
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Suscripción</h4>
              <p className="mt-3 text-sm text-neutral-600">
                Novedades legales para tu sector.
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-3 flex gap-2"
              >
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-[#1B3E66]"
                />
                <button className="rounded-xl bg-[#1B3E66] px-4 py-2 text-white hover:bg-[#1B3E66]/90">
                  Suscribirme
                </button>
              </form>
            </div>
          </div>
          <div className="mt-8 border-t border-neutral-200 pt-6 text-xs text-neutral-500 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <span>
              © {new Date().getFullYear()} Lexia Legal, S.L.P. Todos los derechos
              reservados.
            </span>
            <div className="flex items-center gap-3">
              <a href="#" className="hover:underline">
                Cookies
              </a>
              <a href="#" className="hover:underline">
                Accesibilidad
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ---- Helpers (JSX puro) ---- */
function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-3 text-center shadow-sm">
      <div className="text-lg font-semibold">{value}</div>
      <div className="text-xs text-neutral-600">{label}</div>
    </div>
  );
}

function InfoItem({ icon, title, value }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2 text-neutral-800">
        {icon}
        <span className="font-medium">{title}</span>
      </div>
      <div className="mt-1 text-sm text-neutral-600">{value}</div>
    </div>
  );
}

/* --- Iconos inline (SVG) --- */
function ArrowRightIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
    >
      <path
        d="M13.5 4.5l6 6-6 6m5.25-6H4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
function StarIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}
function StarIconHalf() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M12 2l2.81 6.63 7.19.61-5.46 4.73L18.18 21 12 17.27V2z" />
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="mt-0.5 h-4 w-4 text-[#1B3E66]">
      <path d="M9 16.2l-3.5-3.5 1.4-1.4L9 13.4l7.7-7.7 1.4 1.4z" />
    </svg>
  );
}
function ShieldIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm.75 5.5h-1.5v6l5.25 3.15.75-1.23-4.5-2.67V7.5z" />
    </svg>
  );
}
function BriefcaseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M9 2h6a2 2 0 012 2v2h3a2 2 0 012 2v3H1V8a2 2 0 012-2h3V4a2 2 0 012-2zm8 4V4H7v2h10z" />
      <path d="M1 11h22v7a2 2 0 01-2 2H3a2 2 0 01-2-2v-7zm11 2a3 3 0 00-3 3h6a3 3 0 00-3-3z" />
    </svg>
  );
}
function UsersIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M16 11c1.66 0 3-1.34 3-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V20h14v-3.5C15 14.17 10.33 13 8 13zm8 0c-.29 0-.62.01-.97.03 1.61.9 2.97 2.22 2.97 3.97V20h6v-3.5C24 14.17 19.33 13 16 13z" />
    </svg>
  );
}
function ReceiptIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M6 2l1.5 1.5L9 2l1.5 1.5L12 2l1.5 1.5L15 2l1.5 1.5L18 2v20l-1.5-1.5L15 22l-1.5-1.5L12 22l-1.5-1.5L9 22l-1.5-1.5L6 22V2z" />
      <path d="M8 7h8v2H8zm0 4h8v2H8zm0 4h5v2H8z" />
    </svg>
  );
}
function GavelIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M5 19h14v2H5z" />
      <path d="M2.7 7.3l4-4 3 3-4 4-3-3zm5.6 5.6l4-4 8 8-4 4-8-8z" />
    </svg>
  );
}
function HomeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 3l9 8h-3v9h-5v-6H11v6H6v-9H3l9-8z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M2 4h20a2 2 0 012 2v12a2 2 0 01-2 2H2a2 2 0 01-2-2V6a2 2 0 012-2zm0 2v.01L12 13 22 6.01V6H2zm0 12h20V8l-10 7L2 8v10z" />
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7 0h3.8v2.2h.05C12.15 8.9 13.7 8 15.9 8 20 8 21 10.6 21 14.4V24h-4v-8.4c0-2-.03-4.6-2.8-4.6-2.8 0-3.2 2.2-3.2 4.4V24h-4V8z" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M6.6 10.8a15.05 15.05 0 006.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1 .3 2.1.5 3.1.5.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.4 21 3 13.6 3 4c0-.6.4-1 1-1h3.6c.6 0 1 .4 1 1 0 1 .2 2.1.5 3.1.1.4 0 .8-.3 1.1l-2.2 2.2z" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M12 2C8.1 2 5 5.1 5 9c0 5.3 7 13 7 13s7-7.7 7-13c0-3.9-3.1-7-7-7zm0 9.5c-1.4 0-2.5-1.1-2.5-2.5S10.6 6.5 12 6.5s2.5 1.1 2.5 2.5S13.4 11.5 12 11.5z" />
    </svg>
  );
}
function SparkleIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="mt-0.5 h-4 w-4 text-[#1B3E66]">
      <path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6zm8 12l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3zM3 9l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z" />
    </svg>
  );
}
