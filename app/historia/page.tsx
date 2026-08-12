import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "História",
  description:
    "Linha do tempo da mobilidade urbana e da trajetória do Transporte Coletivo BR nas redes e no digital.",
};

const timeline = [
  {
    year: "Século XX",
    title: "Do bonde ao ônibus de massa",
    text: "Cidades brasileiras migraram gradualmente de sistemas sobre trilhos locais para redes de ônibus capazes de acompanhar a expansão urbana.",
  },
  {
    year: "Décadas 1970–1990",
    title: "Redes metropolitanas e periferias",
    text: "O crescimento das periferias consolidou o ônibus como principal ligação entre moradia e trabalho, com desafios de tempo de viagem e integração.",
  },
  {
    year: "Anos 2000",
    title: "Corredores, BRT e bilhetagem eletrônica",
    text: "Prioridade viária e cartões eletrônicos ganharam escala, mostrando que organização da rede pode transformar a experiência do usuário.",
  },
  {
    year: "Anos 2010–2020",
    title: "Dados, apps e debate climático",
    text: "Tempo real, open data e a agenda de descarbonização colocaram o transporte coletivo no centro das discussões sobre cidade sustentável.",
  },
  {
    year: "Hoje",
    title: `${siteConfig.name} no digital`,
    text: "Com base sólida nas redes sociais, o projeto ganha um portal próprio para aprofundar pautas, organizar arquivo e oferecer uma casa permanente para a comunidade.",
  },
] as const;

export default function HistoriaPage() {
  return (
    <div className="container-site py-10 md:py-14">
      <header className="max-w-3xl">
        <p className="font-display text-xs tracking-[0.18em] text-amber uppercase">História</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-navy md:text-5xl">
          Memória da mobilidade e do nosso canal
        </h1>
        <p className="mt-4 text-muted">
          Uma linha do tempo resumida para contextualizar o transporte coletivo no Brasil e o
          momento em que o {siteConfig.name} estrutura sua presença na web.
        </p>
      </header>

      <ol className="mt-10 max-w-3xl space-y-6">
        {timeline.map((item) => (
          <li key={item.year} className="border-l-4 border-amber bg-paper/80 p-5 shadow-sm">
            <p className="font-display text-xs tracking-[0.16em] text-amber uppercase">
              {item.year}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy">{item.title}</h2>
            <p className="mt-2 text-muted">{item.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
