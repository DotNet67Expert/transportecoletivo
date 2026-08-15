import type { Metadata } from "next";
import { SocialLinks } from "@/components/SocialLinks";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Quem Somos",
  description:
    "Um canal para falarmos de transporte coletivo e mobilidade urbana — a história do idealizador Wilianson A. Corrêa.",
};

export default function QuemSomosPage() {
  return (
    <div className="container-site py-10 md:py-14">
      <header className="max-w-3xl">
        <p className="font-display text-xs tracking-[0.18em] text-amber uppercase">Quem Somos</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-navy md:text-5xl">
          Um canal para falarmos de transporte coletivo e mobilidade urbana
        </h1>
      </header>

      <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-ink">
        <p>
          Comecei a gostar do transporte coletivo de sete para oito anos, em 1986. Lembro que
          meu irmão mais velho mostrou-me um desenho feito por ele e perguntou-me o que era, e
          então respondi que seria um caminhão do Exército visto por trás e dentro, soldados
          com suas armas.
        </p>
        <p>
          Na verdade, o desenho referia-se ao ônibus 449 da Empresa Cristo Rei, um Caio Amélia
          motor traseiro (Expresso) que operava a linha Centenário na época, visto de frente. Os
          soldados eram as pessoas e suas armas eram os limpadores de para-brisas.
        </p>
        <p>
          Desde então, surgiu o meu hobby (bem atípico), acompanhando o transporte coletivo de
          Curitiba e região metropolitana em suas modificações, alterações, novidades.
        </p>
        <p>
          Imaginava que seria algo passageiro, característico da infância / adolescência — não
          foi. Em 2001 alterei a categoria de minha carteira de habilitação para &quot;D&quot;,
          visando a possibilidade de dirigir ônibus e em 2005 alterei novamente, então para a
          &quot;E&quot;, que habilita a direção de veículos articulados e carretas, exceto
          inflamáveis.
        </p>
        <p>
          Nesse mesmo ano concluí o curso de Administração e tive a oportunidade de fazer meu
          TCC com o tema: A importância da integração do transporte coletivo de Quatro Barras e
          Campina Grande do Sul, obtendo a nota 9,7.
        </p>
        <p>
          Mais tarde, tive a benção de conhecer minha então esposa que não somente me compreendeu
          quanto ao hobby, mas também colabora com ideias e sugestões e, em nosso casamento, o
          enfeite sobre o bolo foi feito especialmente com o tema: ônibus.
        </p>
        <p>
          A concretização do site é um sonho que se torna realidade e o objetivo é divulgar o
          nosso transporte coletivo, ser um canal de interatividade sobre o tema, visando
          colaborar com a população a fim de informar, mantendo viva a história do transporte e,
          quem sabe, poder contribuir para a evolução do modal.
        </p>
        <div className="border-l-4 border-amber pl-4 pt-2">
          <p className="font-display text-lg font-bold text-navy">Wilianson A. Corrêa</p>
          <p className="text-sm text-muted">Idealizador</p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-1 inline-block text-sm text-navy underline underline-offset-2"
          >
            {siteConfig.email}
          </a>
        </div>
      </div>

      <section className="mt-10 max-w-3xl border border-line bg-sand/70 p-6">
        <h2 className="font-display text-2xl font-bold text-navy">O que você encontra aqui</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
          <li>Notícias e atualizações sobre o setor</li>
          <li>Informações práticas para o dia a dia do passageiro</li>
          <li>Contexto histórico da mobilidade urbana</li>
          <li>Blog com atualização diária</li>
        </ul>
        <div className="mt-6">
          <SocialLinks />
        </div>
      </section>
    </div>
  );
}
