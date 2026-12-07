import type { Metadata } from "next";
import type { ReactNode } from "react";
import { V2Footer } from "@/features/v2/components/V2Footer";
import { V2Header } from "@/features/v2/components/V2Header";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Landing principal (rota /): tema escuro "barbearia de cinema", header e rodapé próprios. */
export default function V2Layout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="theme-v2 min-h-svh bg-espresso text-cream">
      <V2Header />
      <main id="conteudo" tabIndex={-1}>
        {children}
      </main>
      <V2Footer />
    </div>
  );
}
