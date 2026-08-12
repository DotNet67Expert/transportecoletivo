type AdSlotProps = {
  slot?: string;
  format?: "horizontal" | "rectangle" | "sidebar";
  className?: string;
  label?: string;
};

const sizeClasses = {
  horizontal: "min-h-[90px]",
  rectangle: "min-h-[250px]",
  sidebar: "min-h-[280px]",
} as const;

export const AdSlot = ({
  slot = "0000000000",
  format = "horizontal",
  className = "",
  label = "Espaço publicitário",
}: AdSlotProps) => {
  return (
    <aside
      className={`flex w-full items-center justify-center border border-dashed border-line bg-ad-bg text-muted ${sizeClasses[format]} ${className}`}
      aria-label={label}
      data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
      data-ad-slot={slot}
      data-ad-format={format}
    >
      <div className="px-4 text-center">
        <p className="font-display text-xs tracking-[0.18em] uppercase">{label}</p>
        <p className="mt-1 text-xs">Google AdSense — ativar após aprovação</p>
      </div>
    </aside>
  );
};
