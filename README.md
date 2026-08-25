# AK RENT

Marketingový a rezervační web pro pronájem vozu VW Grand California 680 4MOTION.

## Vývoj

Požadavky: Node.js 20+ a npm.

```bash
npm install
npm run dev
```

Lokální web běží na [http://localhost:3000](http://localhost:3000).

## Kontroly

```bash
npm run lint
npm run build
```

## Trasy

- `/` - landing page
- `/vozovy-park` - detail vozu
- `/rezervace` - interaktivní prototyp rezervace
- `/kontakt` - kontaktní formulář

## Struktura

```text
app/
  _components/home/       Homepage-only sekce
  kontakt/                Kontaktní trasa
  rezervace/              Rezervační trasa a její privátní komponenty
  vozovy-park/            Detail vozu
components/
  layout/                 Sdílený Header a Footer
  ui/                     Sdílené UI komponenty
lib/                      Sdílená navigace a doménová data
public/images/            Statické fotografie
docs/                     Referenční podklady
```

Komponenty používané jedinou trasou jsou umístěné u dané trasy. `components/` obsahuje pouze sdílené prvky.

## Stav

Rezervační dostupnost, ceny a odesílání formulářů jsou zatím ukázkové. Produkční nasazení vyžaduje napojení backendu a doplnění potvrzených kontaktních údajů.
