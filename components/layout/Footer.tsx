import Link from "next/link";
import { navLinks } from "@/lib/nav";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background-elevated">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr] lg:px-12">
        <div>
          <span className="text-xl font-black tracking-[-0.04em] uppercase">
            <span className="text-accent">AK</span> RENT
          </span>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
            VW Grand California 680 4MOTION pro cesty, které nekončí na hraně asfaltu.
          </p>
        </div>

        <div>
          <h3 className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            Navigace
          </h3>
          <ul className="mt-5 grid gap-3 text-sm leading-5 text-foreground/80">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            Standard AK RENT
          </h3>
          <ul className="mt-5 grid gap-3 text-sm leading-5 text-foreground/80">
            <li>Neomezené kilometry</li>
            <li>Plné pojištění</li>
            <li>Asistence na cestě</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-3 px-5 py-6 font-mono text-xs leading-5 tracking-wide text-muted sm:px-8 lg:px-12">
          <span>© {new Date().getFullYear()} AK RENT</span>
          <span>PROTOTYP WEBU / KONTAKTNÍ ÚDAJE BUDOU DOPLNĚNY</span>
        </div>
      </div>
      <div className="border-t border-border/70">
        <div className="mx-auto max-w-[1440px] px-5 py-5 text-xs leading-5 text-muted sm:px-8 lg:px-12">
          Fotografie vozu:{" "}
          <a href="https://commons.wikimedia.org/wiki/File:VW_Grand_California,_Berlin_(LRM_20240315_124339).jpg" className="underline decoration-border-strong underline-offset-2 hover:text-foreground">
            VW Grand California in Berlin / Matti Blume
          </a>
          {" a "}
          <a href="https://commons.wikimedia.org/wiki/File:VW_Grand_California_680,_Berlin_(IMG_20220430_202611_1).jpg" className="underline decoration-border-strong underline-offset-2 hover:text-foreground">
            VW Grand California 680 in Berlin / Matti Blume
          </a>
          {" / "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/" className="underline decoration-border-strong underline-offset-2 hover:text-foreground">
            CC BY-SA 4.0
          </a>
          {" / ořez a barevná úprava. Lifestyle fotografie: Alex Azabache a Taryn Elliott / Pexels."}
        </div>
      </div>
    </footer>
  );
}
