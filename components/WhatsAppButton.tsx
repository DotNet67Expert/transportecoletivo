import { siteConfig, whatsappUrl } from "@/lib/site";

type WhatsAppButtonProps = {
  label?: string;
  className?: string;
};

export const WhatsAppButton = ({
  label = "Falar no WhatsApp",
  className = "",
}: WhatsAppButtonProps) => {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center bg-[#1f8f4e] px-5 py-3 font-display text-sm font-semibold tracking-wide text-white transition hover:bg-[#187a42] ${className}`}
      aria-label={`${label}: ${siteConfig.whatsappDisplay}`}
    >
      {label}
    </a>
  );
};
