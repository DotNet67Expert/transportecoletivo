import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-site flex flex-col items-start py-20">
      <p className="font-display text-xs tracking-[0.18em] text-amber uppercase">404</p>
      <h1 className="mt-3 font-display text-4xl font-bold text-navy">Página não encontrada</h1>
      <p className="mt-4 max-w-lg text-muted">
        O endereço pode ter sido alterado ou removido. Volte à página inicial ou explore as
        notícias.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="bg-navy px-5 py-3 font-display text-sm text-paper">
          Página inicial
        </Link>
        <Link
          href="/noticias/"
          className="border border-line px-5 py-3 font-display text-sm text-navy"
        >
          Notícias
        </Link>
      </div>
    </div>
  );
}
