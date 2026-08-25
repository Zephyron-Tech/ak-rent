import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import CoverImage from "@/components/ui/CoverImage";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontaktujte AK RENT ohledně pronájmu expedičního obytného vozu 4×4.",
};

const fieldClass =
  "mt-2 min-h-12 w-full rounded-[2px] border border-border-strong bg-background px-4 text-base text-foreground transition-colors placeholder:text-muted focus:border-accent focus:outline-none";

export default function KontaktPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kontakt"
        title="Ptejte se před cestou."
        description="Potřebujete ověřit vybavení, vhodnost trasy nebo podmínky pronájmu? Pošlete zprávu. Kontaktní údaje doplníme po jejich potvrzení."
      />

      <section className="border-y border-border">
        <div className="mx-auto grid max-w-[1440px] border-x border-border lg:grid-cols-2">
          <div className="order-2 border-t border-border lg:order-1 lg:border-t-0 lg:border-r">
            <CoverImage
              src="/images/vanlife-mountain-view.jpg"
              alt="Výhled z obytné dodávky na horské jezero"
              className="h-[280px] min-[375px]:h-[320px] sm:h-[420px] lg:h-[720px]"
              sizes="(min-width: 1024px) 50vw, 100vw"
              objectPosition="center 35%"
            />
          </div>

          <form className="order-1 px-5 py-14 sm:px-8 lg:order-2 lg:px-12 lg:py-16">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                Jméno
                <input className={fieldClass} type="text" name="name" autoComplete="name" placeholder="Vaše jméno" />
              </label>
              <label className="text-sm font-semibold">
                E-mail
                <input className={fieldClass} type="email" name="email" autoComplete="email" placeholder="vas@email.cz" />
              </label>
            </div>
            <label className="mt-6 block text-sm font-semibold">
              S čím můžeme pomoci?
              <textarea className={`${fieldClass} min-h-44 resize-y py-4`} name="message" placeholder="Napište dotaz k vozu nebo plánované cestě." />
            </label>
            <button
              type="button"
              disabled
              className="mt-8 min-h-12 w-full cursor-not-allowed rounded-[2px] border border-border-strong bg-background-elevated px-6 text-sm font-semibold text-muted"
              aria-describedby="contact-status"
            >
              Odeslání bude aktivní po doplnění kontaktu
            </button>
            <p id="contact-status" className="mt-3 text-xs leading-5 text-muted">
              Formulář nyní slouží jako vizuální prototyp a neodesílá osobní údaje.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
