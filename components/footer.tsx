import Link from "next/link";

const enlacesLegales = [
  { href: "/legal/aviso-legal", texto: "Aviso legal" },
  { href: "/legal/privacidad", texto: "Política de privacidad" },
  { href: "/legal/cookies", texto: "Política de cookies" },
];

export function Footer() {
  return (
    <footer className="border-t bg-secondary/30">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 text-sm md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-bold">TXIRBIL Mecanizados S.L.</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Empresa ficticia con fines educativos.
          </p>
        </div>
        <nav aria-label="Información legal">
          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-6">
            {enlacesLegales.map(({ href, texto }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  {texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
