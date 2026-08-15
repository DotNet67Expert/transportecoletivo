import Link from "next/link";
import { navItems, siteConfig, whatsappUrl } from "@/lib/site";
import { SocialLinks } from "@/components/SocialLinks";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-line bg-navy-deep text-paper">
      <div className="container-site grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-bold tracking-tight flex items-center gap-3">
            <img
              src="/images/logo-tc.png"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-xl object-cover"
            />
            {siteConfig.name}
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/75">
            {siteConfig.description}
          </p>
          <div className="mt-5">
            <SocialLinks variant="footer" />
          </div>
        </div>

        <div>
          <p className="font-display text-sm tracking-[0.16em] text-amber uppercase">Navegação</p>
          <ul className="mt-4 space-y-2 text-sm text-paper/85">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-amber-bright">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/politicas-de-uso/" className="transition-colors hover:text-amber-bright">
                Políticas de Uso
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm tracking-[0.16em] text-amber uppercase">Contato</p>
          <ul className="mt-4 space-y-2 text-sm text-paper/85">
            <li>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-amber-bright"
              >
                WhatsApp: {siteConfig.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="transition-colors hover:text-amber-bright"
              >
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href="/admin/"
                className="inline-flex rounded-md bg-amber px-3 py-1.5 font-display text-sm font-semibold text-navy-deep transition hover:bg-amber-bright"
              >
                Entrar no painel
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-4 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.name}. Todos os direitos reservados.</p>
          <p className="max-w-xl sm:text-right">{siteConfig.verse}</p>
        </div>
      </div>
    </footer>
  );
};
