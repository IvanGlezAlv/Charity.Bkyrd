import type { Metadata } from "next";
import { Container } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Registro de invitados cerrado" };

// Registration closed on race day (2026-11-28). The database no longer accepts
// new guest lists; the lists already sent are kept for the caseta.
export default function InvitadosPage() {
  return (
    <Container className="max-w-2xl pt-10 pb-16">
      <p className="eyebrow">Crew e invitados</p>
      <h1 className="display mt-2 text-6xl sm:text-7xl">Registro cerrado.</h1>
      <p className="mt-4 text-lg">
        El registro de crew e invitados ya está cerrado y no se aceptan más listas. Las personas que ya registraste siguen en la lista de acceso
        de la caseta de Las Riberas.
      </p>
    </Container>
  );
}
