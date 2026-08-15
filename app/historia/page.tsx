import type { Metadata } from "next";
import Link from "next/link";
import { historiaTopics } from "@/lib/historia";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "História",
  description:
    "Linha do tempo da mobilidade urbana e da trajetória do Transporte Coletivo nas redes e no digital.",
};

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
          momento em que o {siteConfig.name} estrutura sua presença na web. Clique em cada
          tópico para ler mais.
        </p>
      </header>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {historiaTopics.map((topic) => (
          <Link
            key={topic.slug}
            href={`/historia/${topic.slug}/`}
            className="group flex h-full flex-col border border-line bg-paper/90 p-5 shadow-sm transition hover:border-amber hover:shadow-md"
          >
            <p className="font-display text-xs tracking-[0.16em] text-amber uppercase">
              {topic.year}
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-navy transition group-hover:text-navy-soft">
              {topic.title}
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{topic.summary}</p>
            <span className="mt-4 font-display text-sm text-navy underline-offset-4 group-hover:underline">
              Ler tópico
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
