"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "@phosphor-icons/react";
import { navLinks } from "@/lib/nav";
import Button from "@/components/ui/Button";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const bodyOverflow = document.body.style.overflow;
    const htmlOverflow = document.documentElement.style.overflow;
    const overscrollBehavior = document.documentElement.style.overscrollBehavior;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.documentElement.style.overscrollBehavior = "none";

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = htmlOverflow;
      document.documentElement.style.overscrollBehavior = overscrollBehavior;
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b ${
        open
          ? "border-background bg-background"
          : "border-border bg-background/92 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          onClick={(event) => {
            setOpen(false);
            if (pathname !== "/") return;

            event.preventDefault();
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
            });
          }}
          className="group flex min-h-11 items-center"
          aria-label="AK RENT, domů"
        >
          <span className="flex h-10 items-center text-[31px] font-black leading-none tracking-[-0.085em] text-accent uppercase">
            AK
          </span>
          <span className="ml-2 border-l border-border-strong pl-2.5 text-[27px] font-black leading-none tracking-[-0.065em] text-foreground uppercase sm:text-[29px]">
            Rent
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Hlavní navigace">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-2 text-[15px] font-bold tracking-[0.06em] uppercase transition-colors after:absolute after:right-0 after:bottom-0 after:left-0 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-300 hover:text-foreground ${
                pathname === link.href
                  ? "text-foreground after:scale-x-100"
                  : "text-muted after:scale-x-0"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/rezervace"
            className="group inline-flex min-h-11 items-center gap-3 rounded-[2px] border border-accent bg-accent px-5 py-2 text-[14px] font-bold tracking-[0.055em] text-[#141416] uppercase transition-[background-color,border-color,transform] duration-200 hover:border-accent-soft hover:bg-accent-soft active:translate-y-px"
          >
            <span>Vybrat termín</span>
            <ArrowUpRight
              aria-hidden="true"
              size={17}
              weight="bold"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Zavřít menu" : "Otevřít menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-[2px] border border-border lg:hidden"
        >
          <span
            className={`h-px w-5 bg-foreground transition-transform duration-200 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-5 bg-foreground transition-transform duration-200 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      <button
        type="button"
        aria-label="Zavřít menu"
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
        className={`absolute inset-x-0 top-full h-[calc(100dvh-68px)] bg-background/50 backdrop-blur-[32px] transition-[opacity,visibility,backdrop-filter] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"
        }`}
      />

      <nav
        id="mobile-navigation"
        aria-label="Mobilní navigace"
        aria-hidden={!open}
        inert={!open}
        className={`absolute inset-x-0 top-full z-10 max-h-[calc(100dvh-68px)] origin-top overflow-y-auto overscroll-contain border-b bg-background shadow-[0_24px_60px_rgba(0,0,0,0.38)] transition-[max-height,opacity,transform,visibility,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          open
            ? "visible max-h-[calc(100dvh-68px)] translate-y-0 border-border opacity-100"
            : "invisible max-h-0 -translate-y-2 border-transparent opacity-0 pointer-events-none"
        }`}
      >
        <div className={`flex flex-col gap-1 px-5 py-5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? "translate-y-0" : "-translate-y-3"}`}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              tabIndex={open ? undefined : -1}
              onClick={() => setOpen(false)}
              className={`border-b border-border py-3 text-base font-bold tracking-[0.06em] uppercase ${
                pathname === link.href
                  ? "text-foreground font-medium"
                  : "text-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Button
            href="/rezervace"
            className="mt-3 w-full font-bold tracking-[0.055em] uppercase"
            onClick={() => setOpen(false)}
          >
            Vybrat termín
          </Button>
        </div>
      </nav>
    </header>
  );
}
