import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProtectedPageShell } from "./protected-page-shell";

// PANEL PROVISIONAL – aquí irá el panel de control (Sprint 4).
export default async function ProtectedPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return (
    <ProtectedPageShell
      title="Panel de control"
      description={`Sesión iniciada como ${String(data.claims.email ?? "")}. Aquí se mostrarán los indicadores principales de la planta.`}
    />
  );
}
