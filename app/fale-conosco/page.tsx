import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SocialLinks } from "@/components/SocialLinks";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { siteConfig, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fale Conosco",
  description: `Entre em contato com o ${siteConfig.name} por WhatsApp, e-mail ou redes sociais.`,
};

export default function FaleConoscoPage() {
  return (
    <div className="container-site py-10 md:py-14">
      <header className="max-w-3xl">
        <p className="font-display text-xs tracking-[0.18em] text-amber uppercase">Fale Conosco</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-navy md:text-5xl">
          Estamos a um clique de distância
        </h1>
        <p className="mt-4 text-muted">
          Sugestões de pauta, dúvidas, parcerias ou feedback sobre o portal: escolha o canal
          mais conveniente.
        </p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <ContactForm />

        <aside className="space-y-6">
          <div className="border border-line bg-sand/70 p-6">
            <h2 className="font-display text-xl font-bold text-navy">WhatsApp</h2>
            <p className="mt-2 text-sm text-muted">
              Atendimento direto pelo número {siteConfig.whatsappDisplay}.
            </p>
            <div className="mt-4">
              <WhatsAppButton />
            </div>
            <a
              href={whatsappUrl}
              className="mt-3 inline-block text-sm text-navy underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir conversa
            </a>
          </div>

          <div className="border border-line bg-paper p-6">
            <h2 className="font-display text-xl font-bold text-navy">E-mail e redes</h2>
            <p className="mt-2 text-sm text-muted">
              E-mail:{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-navy underline">
                {siteConfig.email}
              </a>
            </p>
            <div className="mt-4">
              <SocialLinks />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
