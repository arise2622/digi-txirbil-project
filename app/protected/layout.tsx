import { ProtectedNavigation } from "./protected-navigation";

// Todo lo que esté dentro de /protected exige haber iniciado sesión
// (lo controla proxy.ts + lib/supabase/proxy.ts).
export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ProtectedNavigation />
      <main className="min-h-screen px-5 py-8 md:px-8 lg:ml-72 lg:px-10 lg:py-10">
        <div className="mx-auto w-full max-w-6xl">
        {children}
        </div>
      </main>
    </div>
  );
}
