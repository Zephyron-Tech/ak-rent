"use client";

import { startTransition, useState } from "react";

type BookingFlowProps = {
  today: string;
};

type DateRange = {
  start: string | null;
  end: string | null;
};

type BlockedRange = {
  from: string;
  to: string;
  label: string;
};

const weekdays = ["Po", "Út", "St", "Čt", "Pá", "So", "Ne"];

function toDate(key: string) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function toKey(date: Date) {
  return [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, "0"),
    String(date.getUTCDate()).padStart(2, "0"),
  ].join("-");
}

function addDays(key: string, amount: number) {
  const date = toDate(key);
  date.setUTCDate(date.getUTCDate() + amount);
  return toKey(date);
}

function shiftMonth(key: string, amount: number) {
  const date = toDate(key);
  return toKey(new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + amount, 1)));
}

function monthStart(key: string) {
  const date = toDate(key);
  return toKey(new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1)));
}

function daysBetween(start: string, end: string) {
  return Math.round((toDate(end).getTime() - toDate(start).getTime()) / 86_400_000);
}

function formatDate(key: string, options?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("cs-CZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
    ...options,
  }).format(toDate(key));
}

function createBlockedRanges(today: string): BlockedRange[] {
  // Demo source. Replace this adapter with availability returned by booking API.
  return [
    { from: addDays(today, 5), to: addDays(today, 9), label: "Rezervováno" },
    { from: addDays(today, 18), to: addDays(today, 22), label: "Rezervováno" },
    { from: addDays(today, 34), to: addDays(today, 36), label: "Servis" },
  ];
}

function isBlocked(key: string, ranges: BlockedRange[]) {
  return ranges.some((range) => key >= range.from && key <= range.to);
}

function crossesBlockedDate(start: string, end: string, ranges: BlockedRange[]) {
  return ranges.some((range) => start <= range.to && end >= range.from);
}

function CalendarMonth({
  month,
  today,
  range,
  blockedRanges,
  onSelect,
  className = "",
}: {
  month: string;
  today: string;
  range: DateRange;
  blockedRanges: BlockedRange[];
  onSelect: (key: string) => void;
  className?: string;
}) {
  const first = toDate(month);
  const year = first.getUTCFullYear();
  const monthIndex = first.getUTCMonth();
  const leadingDays = (first.getUTCDay() + 6) % 7;
  const dayCount = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const cells = Array.from({ length: leadingDays + dayCount }, (_, index) => {
    if (index < leadingDays) return null;
    return toKey(new Date(Date.UTC(year, monthIndex, index - leadingDays + 1)));
  });

  while (cells.length % 7 !== 0) cells.push(null);

  const title = new Intl.DateTimeFormat("cs-CZ", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(first);

  return (
    <div className={className}>
      <h3 className="mb-5 text-lg font-semibold capitalize tracking-[-0.02em]" aria-live="polite">{title}</h3>
      <div className="grid grid-cols-7 border-t border-l border-border">
        {weekdays.map((day) => (
          <div
            key={day}
            className="flex h-9 items-center justify-center border-r border-b border-border font-mono text-[11px] tracking-[0.06em] text-muted uppercase"
          >
            {day}
          </div>
        ))}
        {cells.map((key, index) => {
          if (!key) {
            return <div key={`empty-${index}`} className="min-h-11 border-r border-b border-border bg-background/30" />;
          }

          const blocked = isBlocked(key, blockedRanges);
          const past = key < today;
          const disabled = blocked || past;
          const selectedStart = key === range.start;
          const selectedEnd = key === range.end;
          const inRange = Boolean(range.start && range.end && key > range.start && key < range.end);
          const current = key === today;

          return (
            <button
              key={key}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(key)}
              aria-label={`${formatDate(key)}${current ? ", dnes" : ""}${past ? ", minulý termín" : ""}${blocked ? ", obsazeno" : ""}${inRange ? ", ve vybraném rozsahu" : ""}`}
              aria-pressed={selectedStart || selectedEnd}
              className={`relative min-h-11 overflow-hidden border-r border-b border-border text-sm transition-colors duration-150 focus:z-10 disabled:cursor-not-allowed ${
                selectedStart || selectedEnd
                  ? "bg-accent font-bold text-[#141416]"
                  : inRange
                    ? "bg-accent/16 text-foreground"
                    : disabled
                      ? "bg-background/35 text-muted/35"
                      : "bg-background/80 text-foreground hover:bg-surface"
              }`}
            >
              <span>{toDate(key).getUTCDate()}</span>
              {current && !selectedStart && !selectedEnd && (
                <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 bg-accent" />
              )}
              {blocked && (
                <span className="absolute inset-0 bg-[linear-gradient(to_bottom_right,transparent_calc(50%-0.5px),rgba(242,241,237,0.38)_50%,transparent_calc(50%+0.5px))]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function BookingFlow({ today }: BookingFlowProps) {
  const [visibleMonth, setVisibleMonth] = useState(monthStart(today));
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [travelers, setTravelers] = useState("2");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const blockedRanges = createBlockedRanges(today);

  const nights = range.start && range.end ? daysBetween(range.start, range.end) : 0;

  function selectDate(key: string) {
    setError("");
    setDemoSubmitted(false);

    if (!range.start || range.end) {
      setRange({ start: key, end: null });
      return;
    }

    if (key <= range.start) {
      setRange({ start: key, end: null });
      return;
    }

    if (crossesBlockedDate(range.start, key, blockedRanges)) {
      setError("Vybraný rozsah protíná obsazený termín. Zvolte jiné datum vrácení.");
      return;
    }

    setRange({ start: range.start, end: key });
  }

  function goToStep(nextStep: 1 | 2 | 3) {
    setError("");
    startTransition(() => setStep(nextStep));
  }

  function continueToDetails() {
    if (!range.start || !range.end) {
      setError("Vyberte datum převzetí a vrácení.");
      return;
    }
    goToStep(2);
  }

  function continueToReview() {
    if (!email.trim() || !phone.trim()) {
      setError("Doplňte e-mail a telefon, abychom mohli rezervaci potvrdit.");
      return;
    }
    goToStep(3);
  }

  function submitDemo() {
    setDemoSubmitted(true);
  }

  return (
    <section className="border-y border-border">
      <div className="mx-auto max-w-[1440px] border-x border-border">
        <div className="grid border-b border-border sm:grid-cols-3">
          {["Termín", "Posádka a kontakt", "Kontrola"].map((label, index) => {
            const number = (index + 1) as 1 | 2 | 3;
            const active = step === number;
            const complete = step > number;

            return (
              <button
                key={label}
                type="button"
                aria-current={active ? "step" : undefined}
                disabled={number > step || (number === 2 && !range.end)}
                onClick={() => goToStep(number)}
                className={`flex items-center gap-4 border-b border-border px-5 py-4 text-left transition-colors last:border-b-0 sm:border-r sm:border-b-0 sm:last:border-r-0 ${
                  active ? "bg-surface text-foreground" : complete ? "text-foreground" : "text-muted"
                } disabled:cursor-not-allowed disabled:text-muted/45`}
              >
                <span className={`font-mono text-[10px] ${active || complete ? "text-accent" : ""}`}>0{number}</span>
                <span className="text-sm font-semibold">{label}</span>
              </button>
            );
          })}
        </div>

        <div className="xl:grid xl:grid-cols-[1.35fr_0.65fr]">
          <div className="px-5 py-10 sm:px-8 xl:border-r xl:border-border xl:px-12 xl:py-14">
            {step === 1 && (
              <div>
                <div className="flex flex-col items-start gap-5 min-[375px]:flex-row min-[375px]:items-center min-[375px]:justify-between">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">Dostupnost vozu</p>
                    <h2 className="mt-3 text-xl font-semibold tracking-[-0.035em] min-[375px]:text-2xl sm:text-3xl">Vyberte převzetí a vrácení</h2>
                  </div>
                  <div className="flex border border-border">
                    <button
                      type="button"
                      onClick={() => setVisibleMonth(shiftMonth(visibleMonth, -1))}
                      disabled={visibleMonth <= monthStart(today)}
                      aria-label="Předchozí měsíc"
                      className="flex h-11 w-11 items-center justify-center border-r border-border text-lg transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:text-muted/30"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisibleMonth(shiftMonth(visibleMonth, 1))}
                      aria-label="Další měsíc"
                      className="flex h-11 w-11 items-center justify-center text-lg transition-colors hover:bg-surface"
                    >
                      →
                    </button>
                  </div>
                </div>

                <div className="-mx-4 mt-9 grid gap-10 min-[375px]:mx-0 md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                  <CalendarMonth
                    month={visibleMonth}
                    today={today}
                    range={range}
                    blockedRanges={blockedRanges}
                    onSelect={selectDate}
                  />
                  <CalendarMonth
                    month={shiftMonth(visibleMonth, 1)}
                    today={today}
                    range={range}
                    blockedRanges={blockedRanges}
                    onSelect={selectDate}
                    className="hidden md:block xl:hidden 2xl:block"
                  />
                </div>

                <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-xs text-foreground/75">
                  <span className="flex items-center gap-2"><span className="h-3 w-3 bg-accent" />Vybraný termín</span>
                  <span className="flex items-center gap-2"><span className="h-3 w-3 border border-border-strong bg-surface" />Volno</span>
                  <span className="flex items-center gap-2"><span className="h-3 w-3 border border-border-strong bg-[linear-gradient(to_bottom_right,transparent_calc(50%-0.5px),rgba(242,241,237,0.65)_50%,transparent_calc(50%+0.5px))]" />Obsazeno</span>
                  <span className="font-mono text-[11px] tracking-[0.06em] text-muted uppercase">Demo dostupnost</span>
                </div>

                <button
                  type="button"
                  onClick={continueToDetails}
                  className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-4 rounded-[2px] border border-accent bg-accent px-6 text-sm font-semibold text-[#141416] transition-colors hover:bg-accent-soft sm:w-auto"
                >
                  Pokračovat
                  <span className="font-mono" aria-hidden="true">→</span>
                </button>
              </div>
            )}

            {step === 2 && (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  continueToReview();
                }}
              >
                <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">Údaje k rezervaci</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">Kdo pojede?</h2>

                <div className="mt-9 grid gap-6 sm:grid-cols-2">
                  <label className="text-sm font-semibold">
                    Počet cestujících
                    <select
                      value={travelers}
                      onChange={(event) => setTravelers(event.target.value)}
                      className="mt-2 min-h-12 w-full rounded-[2px] border border-border-strong bg-background px-4 text-base text-foreground focus:border-accent focus:outline-2"
                    >
                      <option value="1">1 osoba</option>
                      <option value="2">2 osoby</option>
                      <option value="3">3 osoby</option>
                      <option value="4">4 osoby</option>
                    </select>
                  </label>
                  <label className="text-sm font-semibold">
                    E-mail
                    <input
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      autoComplete="email"
                      required
                      placeholder="vas@email.cz"
                      className="mt-2 min-h-12 w-full rounded-[2px] border border-border-strong bg-background px-4 text-base text-foreground placeholder:text-muted focus:border-accent focus:outline-2"
                    />
                  </label>
                  <label className="text-sm font-semibold">
                    Telefon
                    <input
                      type="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      autoComplete="tel"
                      required
                      placeholder="+420 000 000 000"
                      className="mt-2 min-h-12 w-full rounded-[2px] border border-border-strong bg-background px-4 text-base text-foreground placeholder:text-muted focus:border-accent focus:outline-2"
                    />
                  </label>
                  <label className="text-sm font-semibold sm:col-span-2">
                    Poznámka k cestě <span className="font-normal text-muted">(volitelné)</span>
                    <textarea
                      value={note}
                      onChange={(event) => setNote(event.target.value)}
                      placeholder="Dotaz k výbavě, trase nebo předání vozu"
                      className="mt-2 min-h-32 w-full resize-y rounded-[2px] border border-border-strong bg-background px-4 py-4 text-base text-foreground placeholder:text-muted focus:border-accent focus:outline-2"
                    />
                  </label>
                </div>

                <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
                  <button type="button" onClick={() => goToStep(1)} className="min-h-12 rounded-[2px] border border-border-strong px-6 text-sm font-semibold transition-colors hover:bg-surface">Zpět</button>
                  <button type="submit" className="min-h-12 rounded-[2px] border border-accent bg-accent px-6 text-sm font-semibold text-[#141416] transition-colors hover:bg-accent-soft">Zkontrolovat rezervaci</button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">Poslední kontrola</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">Sedí termín i kontakt?</h2>

                <dl className="mt-9 border-t border-border">
                  <div className="grid gap-2 border-b border-border py-5 sm:grid-cols-[180px_1fr]">
                    <dt className="text-sm text-muted">Termín</dt>
                    <dd className="min-w-0 break-words text-sm font-semibold [overflow-wrap:anywhere]">{range.start && range.end ? `${formatDate(range.start)} – ${formatDate(range.end)}` : "Nevybráno"}</dd>
                  </div>
                  <div className="grid gap-2 border-b border-border py-5 sm:grid-cols-[180px_1fr]">
                    <dt className="text-sm text-muted">Posádka</dt>
                    <dd className="min-w-0 break-words text-sm font-semibold [overflow-wrap:anywhere]">{travelers} {travelers === "1" ? "osoba" : travelers === "2" || travelers === "3" || travelers === "4" ? "osoby" : "osob"}</dd>
                  </div>
                  <div className="grid gap-2 border-b border-border py-5 sm:grid-cols-[180px_1fr]">
                    <dt className="text-sm text-muted">Kontakt</dt>
                    <dd className="min-w-0 break-words text-sm font-semibold [overflow-wrap:anywhere]">{email}<br />{phone}</dd>
                  </div>
                  {note && (
                    <div className="grid gap-2 border-b border-border py-5 sm:grid-cols-[180px_1fr]">
                      <dt className="text-sm text-muted">Poznámka</dt>
                      <dd className="min-w-0 break-words text-sm leading-6 [overflow-wrap:anywhere]">{note}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
                  <button type="button" onClick={() => goToStep(2)} className="min-h-12 rounded-[2px] border border-border-strong px-6 text-sm font-semibold transition-colors hover:bg-surface">Upravit údaje</button>
                  <button type="button" onClick={submitDemo} className="min-h-12 rounded-[2px] border border-accent bg-accent px-6 text-sm font-semibold text-[#141416] transition-colors hover:bg-accent-soft">Odeslat rezervaci</button>
                </div>

                {demoSubmitted && (
                  <div role="status" className="mt-6 border border-accent/50 bg-accent/10 p-5 text-sm leading-6">
                    Interaktivní prototyp funguje. Data nebyla odeslána; další krok je napojení dostupnosti, cen a potvrzovacího e-mailu na backend.
                  </div>
                )}
              </div>
            )}

            {error && <p role="alert" className="mt-6 border-l-2 border-accent pl-4 text-sm leading-6 text-foreground">{error}</p>}
          </div>

          <aside className="border-t border-border px-5 py-10 sm:px-8 xl:border-t-0 xl:px-10 xl:py-14">
            <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">Vaše cesta</p>
            <h2 className="mt-4 text-2xl font-semibold tracking-[-0.035em]">VW Grand California 680</h2>

            <dl className="mt-8 border-t border-border">
              <div className="flex justify-between gap-6 border-b border-border py-5 text-sm">
                <dt className="text-muted">Převzetí</dt>
                <dd className="text-right font-medium">{range.start ? formatDate(range.start, { day: "numeric", month: "short" }) : "Vyberte datum"}</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-border py-5 text-sm">
                <dt className="text-muted">Vrácení</dt>
                <dd className="text-right font-medium">{range.end ? formatDate(range.end, { day: "numeric", month: "short" }) : "Vyberte datum"}</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-border py-5 text-sm">
                <dt className="text-muted">Délka</dt>
                <dd className="font-mono">{nights > 0 ? `${nights} ${nights === 1 ? "noc" : nights < 5 ? "noci" : "nocí"}` : "—"}</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-border py-5 text-sm">
                <dt className="text-muted">Posádka</dt>
                <dd className="font-mono">{travelers} os.</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-border py-5 text-sm">
                <dt className="text-muted">Kilometry</dt>
                <dd className="font-mono">Bez limitu</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-border py-5 text-sm">
                <dt className="text-muted">Cena</dt>
                <dd className="max-w-40 text-right text-xs leading-5 text-muted">Doplní se po nastavení sazeb</dd>
              </div>
            </dl>

            <p className="mt-7 text-xs leading-5 text-muted">
              Dostupnost je nyní ukázková. Datový adapter je připravený pro napojení rezervačního API.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
