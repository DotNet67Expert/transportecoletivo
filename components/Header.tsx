"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems, siteConfig } from "@/lib/site";

const isActive = (pathname: string, href: string) => {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href.replace(/\/$/, ""));
};

export const Header = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="container-site flex items-center justify-between gap-3 py-3 md:gap-4 md:py-4">
        <Link
          href="/"
          className="group flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3"
          onClick={() => setOpen(false)}
        >
          <img
            src="/images/logo-tc.png"
            alt={siteConfig.name}
            width={44}
            height={44}
            className="h-10 w-10 shrink-0 rounded-xl object-cover sm:h-11 sm:w-11"
          />
          <span className="min-w-0">
            <span className="block whitespace-nowrap font-display text-[1.05rem] font-extrabold leading-none tracking-tight text-navy transition-colors group-hover:text-navy-soft sm:text-[1.35rem] md:text-[1.7rem]">
              {siteConfig.name}
            </span>
            <span className="mt-1 block whitespace-nowrap text-[0.65rem] tracking-[0.08em] text-muted uppercase sm:text-xs sm:tracking-[0.14em]">
              Mobilidade Urbana em Foco
            </span>
          </span>
        </Link>

        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-line bg-sand text-navy md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex flex-col gap-1.5">
            <span className={`h-0.5 w-5 bg-navy transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-navy transition ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-navy transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>

        <nav
          id="site-nav"
          className={`${
            open ? "flex" : "hidden"
          } absolute inset-x-0 top-full flex-col border-b border-line bg-paper px-4 py-3 shadow-lg md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`px-3 py-2 font-display text-sm tracking-wide transition-colors ${
                  active
                    ? "bg-navy text-paper md:bg-transparent md:text-amber md:underline md:decoration-2 md:underline-offset-8"
                    : "text-navy hover:text-amber"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href="/admin/"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-lg bg-amber px-3 py-2 text-center font-display text-sm font-semibold tracking-wide text-navy-deep transition hover:bg-amber-bright md:mt-0 md:ml-2"
          >
            Publicar
          </a>
        </nav>
      </div>
    </header>
  );
};
