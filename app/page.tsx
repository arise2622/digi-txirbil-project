import { SiteHeader } from "@/components/site-header";
import {
  ArrowRight,
  BadgeCheck,
  Box,
  CircleGauge,
  Cog,
  Factory,
  Focus,
  Landmark,
  Plane,
  Ruler,
  TrainFront,
  Wrench,
  Zap,
} from "lucide-react";
import Link from "next/link";

const sectores = [
  {
    nombre: "Aeronáutica",
    descripcion: "Componentes de precisión para exigencias de seguridad y trazabilidad.",
    icono: Plane,
  },
  {
    nombre: "Automoción",
    descripcion: "Series técnicas con control dimensional y entrega fiable.",
    icono: Cog,
  },
  {
    nombre: "Energía",
    descripcion: "Piezas robustas para instalaciones eólicas, hidráulicas y eléctricas.",
    icono: Zap,
  },
  {
    nombre: "Maquinaria Industrial",
    descripcion: "Fabricación a plano para equipos, útiles y conjuntos especiales.",
    icono: Factory,
  },
  {
    nombre: "Ferroviario",
    descripcion: "Mecanizados resistentes y repetibles para el transporte ferroviario.",
    icono: TrainFront,
  },
];

const maquinas = [
  {
    titulo: "Centros de mecanizado CNC",
    detalle: "3 y 5 ejes",
    texto: "Geometrías complejas, superficies multicaras y mecanizado de alta precisión.",
    icono: CircleGauge,
  },
  {
    titulo: "Tornos CNC",
    detalle: "2 ejes y cabezal móvil",
    texto: "Producción flexible de piezas cilíndricas, series cortas y grandes cantidades.",
    icono: Cog,
  },
  {
    titulo: "Rectificadoras CNC",
    detalle: "Acabado de precisión",
    texto: "Tolerancias ajustadas y acabados superficiales de alta exigencia.",
    icono: Wrench,
  },
  {
    titulo: "Metrología y CMM",
    detalle: "Control dimensional",
    texto: "Verificación de cotas, formas y posiciones para asegurar la conformidad.",
    icono: Ruler,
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

        <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24 lg:py-28">
          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-2 text-sm font-medium shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Mecanizado de precisión desde 1994
            </div>
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Precisión industrial, capacidad productiva y confianza.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground sm:text-xl">
              En TXIRBIL mecanizamos piezas complejas a plano con rigor técnico,
              control dimensional y una planta preparada para responder a
              clientes exigentes.
            </p>
            <div className="mt-8">
              <Link
                href="/auth/login"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 font-semibold text-primary-foreground shadow-lg shadow-blue-950/20 transition hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
              >
                Acceso a planta
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Quiénes somos
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Experiencia que se nota en cada pieza
            </h2>
          </div>
          <div className="space-y-5 text-base leading-7 text-muted-foreground">
            <p>
              TXIRBIL Mecanizados S.L. es un taller industrial especializado en
              mecanizado de precisión para subcontratación. Desde 1994,
              desarrollamos piezas a plano para sectores donde la calidad no
              admite margen de error.
            </p>
            <p>
              Combinamos experiencia, tecnología CNC y una cultura de control
              rigurosa. Cada proyecto se aborda con planificación, trazabilidad
              y verificaciones dimensionales acordes a su nivel de exigencia.
            </p>
            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              {[
                ["1994", "Años de experiencia"],
                ["34", "Profesionales"],
                ["8", "Máquinas de producción"],
              ].map(([valor, etiqueta]) => (
                <div key={etiqueta} className="rounded-xl border bg-card p-4">
                  <p className="text-2xl font-black text-primary">{valor}</p>
                  <p className="mt-1 text-sm">{etiqueta}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-secondary/50">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Sectores
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Soluciones para industrias exigentes
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sectores.map(({ nombre, descripcion, icono: Icono }) => (
              <article
                key={nombre}
                className="rounded-2xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Icono className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold">{nombre}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {descripcion}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="parque" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Parque de máquinas
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Tecnología para fabricar con precisión
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            Una combinación de mecanizado CNC, acabado y metrología permite
            abordar piezas y series con diferentes requisitos técnicos.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {maquinas.map(({ titulo, detalle, texto, icono: Icono }) => (
            <article
              key={titulo}
              className="grid gap-5 rounded-2xl border bg-card p-6 shadow-sm sm:grid-cols-[auto_1fr]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 text-white">
                <Icono className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  {detalle}
                </p>
                <h3 className="mt-1 text-xl font-bold">{titulo}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {texto}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          {[
            ["Trazabilidad", BadgeCheck],
            ["Control dimensional", Focus],
            ["Piezas a plano", Box],
            ["Capacidad productiva", Landmark],
          ].map(([texto, Icono]) => (
            <span
              key={texto as string}
              className="inline-flex items-center gap-2 rounded-full border bg-background px-4 py-2 font-medium"
            >
              <Icono className="h-4 w-4 text-primary" aria-hidden="true" />
              {texto as string}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
