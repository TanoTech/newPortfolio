
import { useState } from "react";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-portfolio-border bg-background/95 backdrop-blur-md">
      <div className="relative mx-auto flex min-h-[68px] w-[calc(100%-36px)] max-w-[1120px] items-center justify-between gap-6 md:min-h-[76px]">
        <a
          href="#home"
          onClick={closeMenu}
          aria-label="Gaetano Napoli - Home"
          className="shrink-0 font-mono text-xl font-medium tracking-tight text-white"
        >
          <span className="text-portfolio-green">{"<"}</span>
          GN
          <span className="text-portfolio-green">{"/>"}</span>
        </a>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`${
            menuOpen ? "flex" : "hidden"
          } absolute top-full right-0 left-0 flex-col gap-0 border-b border-portfolio-border bg-background px-5 pb-5 md:static md:flex md:flex-row md:items-center md:gap-9 md:border-0 md:bg-transparent md:p-0`}
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="border-b border-portfolio-border py-4 font-mono text-xs text-portfolio-muted transition-colors hover:text-portfolio-green md:border-0 md:py-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden shrink-0 items-center gap-3 border border-portfolio-border px-4 py-3 font-mono text-[11px] text-portfolio-green transition-colors hover:border-portfolio-green hover:bg-portfolio-green/5 md:inline-flex"
        >
          Let's talk <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[5px] border border-portfolio-border md:hidden"
        >
          <span
            className={`h-px w-[19px] bg-portfolio-green transition-transform ${
              menuOpen ? "translate-y-[6px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-[19px] bg-portfolio-green transition-opacity ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-px w-[19px] bg-portfolio-green transition-transform ${
              menuOpen ? "-translate-y-[6px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>
    </header>
  );
}
