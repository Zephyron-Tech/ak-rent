export type NavLink = {
  href: string;
  label: string;
};

// Central nav source — reused by Header and Footer so route structure
// only needs to change in one place (also eases a future /[locale] wrap).
export const navLinks: NavLink[] = [
  { href: "/vozovy-park", label: "Vůz" },
  { href: "/rezervace", label: "Rezervace" },
  { href: "/kontakt", label: "Kontakt" },
];
