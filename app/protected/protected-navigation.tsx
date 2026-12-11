"use client";

import { LogoutButton } from "@/components/logout-button";
import { cn } from "@/lib/utils";
import {
  Bot,
  ClipboardCheck,
  Factory,
  LayoutDashboard,
  Menu,
  PackageCheck,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const enlaces = [
  {
    href: "/protected",
    texto: "Panel de control",
    icono: LayoutDashboard,
  },
  {
    href: "/protected/ordenes",
    texto: "Órdenes de fabricación",
    icono: PackageCheck,
  },
  {
    href: "/protected/planta",
    texto: "Partes e incidencias",
    icono: Factory,
  },
  {
    href: "/protected/calidad",
    texto: "Calidad",
    icono: ClipboardCheck,
  },
  {
    href: "/protected/asistente",
    texto: "Asistente IA",
    icono: Bot,
  },
] as const;

function estaActivo(pathname: string, href: string) {
  return href === "/protected"
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);
}

function Navegacion({
  pathname,
  alNavegar,
}: {
  pathname: string;
  alNavegar?: () => void;
}) {
  return (
    <nav aria-label="Navegación principal" className="flex flex-1 flex-col">
      <ul className="space-y-1">
        {enlaces.map(({ href, texto, icono: Icono }) => {
          const activo = estaActivo(pathname, href);

          return (
            <li key={href}>
              <Link
                href={href}
                onClick={alNavegar}
                aria-current={activo ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors",
                  activo
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                <Icono className="h-5 w-5 shrink-0" aria-hidden="true" />
                {texto}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function ProtectedNavigation() {
  const pathname = usePathname();
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <>
      <aside className="fixed inset-y-0 left-0 hidden w-72 flex-col border-r bg-card p-5 lg:flex">
        <Link href="/protected" className="mb-8 px-3 text-lg font-black">
          TXIRBIL <span className="text-primary">Planta 4.0</span>
        </Link>
        <Navegacion pathname={pathname} />
        <div className="border-t pt-4">
          <LogoutButton className="w-full" />
        </div>
      </aside>

      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-background/95 px-5 backdrop-blur lg:hidden">
        <Link href="/protected" className="font-black">
          TXIRBIL <span className="text-primary">Planta 4.0</span>
        </Link>
        <button
          type="button"
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
          onClick={() => setMenuAbierto((abierto) => !abierto)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border bg-card"
        >
          {menuAbierto ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </header>

      {menuAbierto && (
        <div className="fixed inset-x-0 top-16 z-30 border-b bg-background p-5 shadow-lg lg:hidden">
          <Navegacion
            pathname={pathname}
            alNavegar={() => setMenuAbierto(false)}
          />
          <div className="mt-5 border-t pt-4">
            <LogoutButton className="w-full" />
          </div>
        </div>
      )}
    </>
  );
}
