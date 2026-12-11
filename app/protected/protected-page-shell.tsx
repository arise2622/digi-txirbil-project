import type { ReactNode } from "react";

export function ProtectedPageShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black tracking-tight">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </div>
      <div className="min-h-72 rounded-2xl border border-dashed bg-card p-5 md:p-8">
        {children ?? (
          <p className="text-sm text-muted-foreground">
            Zona preparada para futuros widgets y tablas.
          </p>
        )}
      </div>
    </div>
  );
}
