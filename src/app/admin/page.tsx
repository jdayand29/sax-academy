import type { Metadata } from "next";
import { AdminPanel } from "@/components/admin/admin-panel";

export const metadata: Metadata = {
  title: "Panel de administración",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="py-16 md:py-20">
      <div className="container-page">
        <span className="text-sm font-medium text-accent">Admin</span>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
          Panel de administración
        </h1>
        <p className="mt-3 max-w-2xl text-muted">
          Gestiona notas, escalas, ejercicios y archivos multimedia del sitio.
        </p>

        <div className="mt-10">
          <AdminPanel />
        </div>
      </div>
    </div>
  );
}
