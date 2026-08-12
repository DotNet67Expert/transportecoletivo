import { siteConfig } from "@/lib/site";

type SocialLinksProps = {
  variant?: "default" | "footer";
};

const iconClass = "h-4 w-4 shrink-0";

const icons = {
  Facebook: (
    <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v7h3v-7h2.5l.5-3H14V9z" />
    </svg>
  ),
  Instagram: (
    <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 4.5A4.5 4.5 0 1 0 16.5 12 4.5 4.5 0 0 0 12 7.5zm0 7.2A2.7 2.7 0 1 1 14.7 12 2.7 2.7 0 0 1 12 14.7zM17.8 6.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1z" />
    </svg>
  ),
  YouTube: (
    <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23 12.2s0-3.2-.4-4.7c-.2-.9-.9-1.6-1.8-1.8C18.5 5.2 12 5.2 12 5.2s-6.5 0-8.8.5c-.9.2-1.6.9-1.8 1.8C1 9 1 12.2 1 12.2s0 3.2.4 4.7c.2.9.9 1.6 1.8 1.8 2.3.5 8.8.5 8.8.5s6.5 0 8.8-.5c.9-.2 1.6-.9 1.8-1.8.4-1.5.4-4.7.4-4.7zM9.8 15.5v-6.6l5.7 3.3-5.7 3.3z" />
    </svg>
  ),
  TikTok: (
    <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.5 4c.5 2.2 1.9 3.8 4 4.3v2.5c-1.4-.1-2.7-.5-3.9-1.3v5.7a5.8 5.8 0 1 1-5.8-5.8c.3 0 .6 0 .9.1v2.7a3.1 3.1 0 1 0 2.2 3V4h2.6z" />
    </svg>
  ),
} as const;

const links = [
  { label: "Facebook" as const, href: siteConfig.social.facebook },
  { label: "Instagram" as const, href: siteConfig.social.instagram },
  { label: "YouTube" as const, href: siteConfig.social.youtube },
  { label: "TikTok" as const, href: siteConfig.social.tiktok },
];

export const SocialLinks = ({ variant = "default" }: SocialLinksProps) => {
  const base =
    variant === "footer"
      ? "border-white/20 text-paper hover:border-amber hover:bg-white/10 hover:text-amber-bright"
      : "border-line bg-paper text-navy hover:border-amber hover:bg-sand hover:text-amber";

  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 border px-3 py-2 font-display text-xs tracking-wide uppercase transition-colors ${base}`}
          >
            {icons[link.label]}
            <span>{link.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
};
