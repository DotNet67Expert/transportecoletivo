import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Políticas de Uso",
  description:
    "Política de privacidade, cookies, termos de uso e informações sobre publicidade e Google AdSense.",
};

export default function PoliticasPage() {
  return (
    <div className="container-site py-10 md:py-14">
      <header className="max-w-3xl">
        <p className="font-display text-xs tracking-[0.18em] text-amber uppercase">
          Políticas de Uso
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-navy md:text-5xl">
          Privacidade, cookies e termos
        </h1>
        <p className="mt-4 text-sm text-muted">Última atualização: 7 de agosto de 2026</p>
      </header>

      <div className="prose-article mt-8 max-w-3xl">
        <h2>1. Quem somos</h2>
        <p>
          O site {siteConfig.name} ({siteConfig.url}) publica conteúdo informativo sobre
          transporte coletivo e mobilidade urbana. Para contato: {siteConfig.email} ou
          WhatsApp {siteConfig.whatsappDisplay}.
        </p>

        <h2>2. Política de privacidade</h2>
        <p>
          Respeitamos a privacidade dos visitantes. Podemos coletar dados fornecidos
          voluntariamente em formulários (nome, e-mail e mensagem) e dados técnicos básicos de
          navegação, como páginas visitadas, tipo de dispositivo e endereço IP aproximado, para
          fins de segurança, estatística e melhoria do site.
        </p>
        <p>
          Não vendemos listas de contatos. Informações enviadas por e-mail ou WhatsApp são
          usadas apenas para responder à solicitação.
        </p>

        <h2>3. Cookies</h2>
        <p>
          Utilizamos cookies essenciais ao funcionamento do site e, quando ativados, cookies de
          medição e publicidade (incluindo tecnologias do Google AdSense). Você pode gerenciar
          cookies nas configurações do navegador. A desativação de alguns cookies pode limitar
          recursos do site.
        </p>

        <h2>4. Publicidade e Google AdSense</h2>
        <p>
          Este site está preparado para exibir anúncios do Google AdSense. O Google pode usar
          cookies para exibir anúncios com base em visitas anteriores a este ou a outros sites.
          Os usuários podem desativar a publicidade personalizada nas configurações de anúncios
          do Google.
        </p>
        <p>
          Comprometemo-nos a cumprir as políticas do AdSense, incluindo a proibição de cliques
          artificiais, conteúdo enganoso e práticas que violem as regras da plataforma.
        </p>

        <h2>5. Conteúdo e propriedade intelectual</h2>
        <p>
          Os textos publicados no portal pertencem ao {siteConfig.name}, salvo indicação em
          contrário. É permitida a citação com crédito e link para a página original. Reprodução
          integral sem autorização prévia não é permitida.
        </p>

        <h2>6. Isenção de responsabilidade</h2>
        <p>
          O conteúdo tem caráter informativo e educacional. Horários, tarifas e regras
          operacionais podem mudar sem aviso prévio pelas autoridades e operadores. Confirme
          sempre informações críticas nos canais oficiais do seu município.
        </p>

        <h2>7. Links externos</h2>
        <p>
          Podemos linkar redes sociais e sites de terceiros. Não nos responsabilizamos pelo
          conteúdo ou pelas políticas desses destinos.
        </p>

        <h2>8. Alterações</h2>
        <p>
          Esta página pode ser atualizada para refletir mudanças legais, técnicas ou de
          produto. A data de atualização será revisada sempre que houver alteração relevante.
        </p>

        <h2>9. Contato</h2>
        <p>
          Dúvidas sobre privacidade ou estes termos: {siteConfig.email} | WhatsApp{" "}
          {siteConfig.whatsappDisplay}.
        </p>
      </div>
    </div>
  );
}
