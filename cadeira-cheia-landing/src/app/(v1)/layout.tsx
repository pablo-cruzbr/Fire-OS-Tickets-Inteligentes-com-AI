import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

/** Versão 1 da landing (rota `/v1`): header e rodapé claros originais. */
export default function V1Layout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
