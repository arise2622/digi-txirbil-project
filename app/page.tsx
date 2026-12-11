import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  ArrowRight,
  BarChart3,
  CircleCheck,
  Clock3,
  Cog,
  Factory,
  Gauge,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UsersRound,
  Wrench,
} from "lucide-react";
import Link from "next/link";

const sectores = [
  "Eólico",
  "Ferrocarril",
  "Aeronáutica",
  "Hidráulica",
  "Sanitario",
];

const maquinas = [
  ["TC-01", "Torno CNC 2 ejes", "2012", "45 €/h"],
  ["TC-02", "Torno CNC con herramienta motorizada", "2019", "55 €/h"],
  ["TC-03", "Torno CNC de cabezal móvil", "2021", "60 €/h"],
  ["CM-01", "Centro de mecanizado vertical 3 ejes", "2015", "50 €/h"],
  ["CM-02", "Centro de mecanizado vertical 3 ejes", "2020", "55 €/h"],
  ["CM-03", "Centro de mecanizado 5 ejes", "2009", "85 €/h"],
  ["RE-01", "Rectificadora cilíndrica CNC", "2014", "60 €/h"],
  ["FC-01", "Fresadora convencional", "1998", "35 €/h"],
];

const beneficios = [
  {
    icon: Gauge,
    title: "OEE visible",
    text: "Disponibilidad, rendimiento y calidad, en una sola lectura.",
    color: "bg-blue-500",
  },
  {
    icon: Clock3,
    title: "Paradas controladas",
    text: "Detecta dónde se pierde tiempo y qué máquina necesita atención.",
    color: "bg-orange-500",
  },
  {
    icon: ShieldCheck,
    title: "Calidad trazable",
    text: "Rechazos, inspecciones y decisiones reunidos en una plataforma.",
    color: "bg-emerald-500",
  },
  {
    icon: Sparkles,
    title: "IA con contexto",
    text: "Pregunta a la planta y recibe respuestas apoyadas en sus datos.",
    color: "bg-violet-500",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="relative overflow-hidden border-b">
        <div className="industrial-grid absolute inset-0 opacity-70" />
        <div className="absolute -right-32 -top-24 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-2 text-sm font-medium shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Planta 4.0 · Digitalización industrial
            </div>
            <h1 className="max-w-3xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              La planta, con datos claros y decisiones rápidas.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              TXIRBIL transforma la información de producción, calidad y
              mantenimiento en una vista sencilla para el taller.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/protected"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 font-semibold text-primary-foreground shadow-lg shadow-blue-950/20 transition hover:-translate-y-0.5 hover:brightness-110"
              >
                Acceso a planta
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                href="#parque"
                className="inline-flex min-h-12 items-center justify-center rounded-md border bg-background/80 px-6 font-semibold backdrop-blur transition hover:bg-secondary"
              >
                Ver el parque de máquinas
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <CircleCheck className="h-4 w-4 text-emerald-500" />
                34 personas
              </span>
              <span className="inline-flex items-center gap-2">
                <CircleCheck className="h-4 w-4 text-emerald-500" />
                8 máquinas
              </span>
              <span className="inline-flex items-center gap-2">
                <CircleCheck className="h-4 w-4 text-emerald-500" />
                Datos de 2025–2026
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-blue-500/25 via-transparent to-orange-500/25 blur-xl" />
            <div className="relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 text-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                    Estado de planta
                  </p>
                  <p className="mt-1 font-semibold">Turno de mañana</p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  En línea
                </div>
              </div>

              <div className="grid grid-cols-2 gap-px bg-slate-800">
                <div className="bg-slate-950 p-5">
                  <p className="text-xs text-slate-400">OEE global</p>
                  <p className="mt-2 text-3xl font-black text-blue-400">82,4%</p>
                  <p className="mt-2 inline-flex items-center gap-1 text-xs text-emerald-300">
                    <TrendingUp className="h-3 w-3" />
                    +2,1% esta semana
                  </p>
                </div>
                <div className="bg-slate-950 p-5">
                  <p className="text-xs text-slate-400">Máquinas activas</p>
                  <p className="mt-2 text-3xl font-black text-orange-400">6/8</p>
                  <p className="mt-2 text-xs text-slate-400">2 requieren revisión</p>
                </div>
              </div>

              <div className="p-5">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-semibold">Producción por máquina</p>
                  <BarChart3 className="h-5 w-5 text-slate-500" />
                </div>
                <div className="space-y-4">
                  {[
                    ["CM-03", "92%", "bg-blue-500", "w-[92%]"],
                    ["TC-02", "84%", "bg-emerald-500", "w-[84%]"],
                    ["RE-01", "68%", "bg-orange-500", "w-[68%]"],
                  ].map(([machine, value, color, width]) => (
                    <div key={machine}>
                      <div className="mb-1.5 flex justify-between text-xs">
                        <span className="text-slate-300">{machine}</span>
                        <span className="font-semibold">{value}</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800">
                        <div className={`h-full rounded-full ${color} ${width}`} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-slate-900 p-3">
                    <p className="text-lg font-bold text-emerald-400">98,2%</p>
                    <p className="text-[10px] text-slate-400">Calidad</p>
                  </div>
                  <div className="rounded-lg bg-slate-900 p-3">
                    <p className="text-lg font-bold text-blue-400">87,1%</p>
                    <p className="text-[10px] text-slate-400">Rendimiento</p>
                  </div>
                  <div className="rounded-lg bg-slate-900 p-3">
                    <p className="text-lg font-bold text-orange-400">3 h 12 min</p>
                    <p className="text-[10px] text-slate-400">Paradas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Un taller conectado
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            La información correcta, en el momento correcto
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {beneficios.map(({ icon: Icon, title, text, color }) => (
            <article
              key={title}
              className="rounded-2xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${color} text-white`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y bg-secondary/50">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Factory className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-black tracking-tight">
              Mecanizado de precisión desde 1994
            </h2>
            <p className="mt-5 leading-7 text-muted-foreground">
              TXIRBIL Mecanizados S.L. fabrica piezas a plano para clientes
              exigentes desde un taller de la margen izquierda de Bizkaia.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {sectores.map((sector) => (
                <span
                  key={sector}
                  className="rounded-full border bg-background px-3 py-1.5 text-sm font-medium"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border bg-background p-6">
              <UsersRound className="h-6 w-6 text-blue-500" />
              <p className="mt-8 text-3xl font-black">34</p>
              <p className="mt-1 text-sm text-muted-foreground">
                personas en la empresa
              </p>
            </div>
            <div className="rounded-2xl border bg-background p-6">
              <Cog className="h-6 w-6 text-orange-500" />
              <p className="mt-8 text-3xl font-black">8</p>
              <p className="mt-1 text-sm text-muted-foreground">
                máquinas en producción
              </p>
            </div>
            <div className="rounded-2xl border bg-background p-6">
              <Wrench className="h-6 w-6 text-emerald-500" />
              <p className="mt-8 text-3xl font-black">3</p>
              <p className="mt-1 text-sm text-muted-foreground">
                turnos en máquinas críticas
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="parque" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Parque de máquinas
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight">
              Tecnología para cada operación
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">
            Desde tornos de 2 ejes hasta mecanizado de 5 ejes, todas las
            máquinas forman parte de la visión de planta.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-slate-950 text-white">
                <tr>
                  <th className="px-5 py-4 font-semibold">Código</th>
                  <th className="px-5 py-4 font-semibold">Máquina</th>
                  <th className="px-5 py-4 font-semibold">Año</th>
                  <th className="px-5 py-4 font-semibold">Coste hora</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {maquinas.map(([codigo, maquina, año, coste]) => (
                  <tr key={codigo} className="transition hover:bg-secondary/70">
                    <td className="px-5 py-4 font-bold text-primary">{codigo}</td>
                    <td className="px-5 py-4">{maquina}</td>
                    <td className="px-5 py-4 text-muted-foreground">{año}</td>
                    <td className="px-5 py-4 font-medium">{coste}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
