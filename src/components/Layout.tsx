import { useState } from "react";
import type { ReactNode } from "react";
import type { Page, Navigate } from "../types";
import { CLINIC } from "../data/content";
import Footer from "./Footer";

const links: { page: Page; label: string }[] = [
  { page: "home", label: "Главная" },
  { page: "services", label: "Услуги" },
  { page: "doctors", label: "Команда" },
  { page: "tips", label: "Советы" },
  { page: "contacts", label: "Контакты" },
];

interface Props {
  page: Page;
  onNavigate: Navigate;
  children: ReactNode;
}

export default function Layout({ page, onNavigate, children }: Props) {
  const [open, setOpen] = useState(false);

  const go = (p: Page) => {
    onNavigate(p);
    setOpen(false);
  };

  const linkClass = (p: Page) =>
    `font-medium transition hover:text-brand-600 ${page === p ? "text-brand-600" : "text-slate-600"}`;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-10 bg-white/90 shadow-sm backdrop-blur">
        <div className="container-x flex items-center justify-between py-4">
          <button onClick={() => go("home")} className="text-xl font-bold text-brand-700">
            🐾 {CLINIC.name}
          </button>
          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <button key={l.page} onClick={() => go(l.page)} className={linkClass(l.page)}>
                {l.label}
              </button>
            ))}
            <button onClick={() => go("contacts")} className="btn !px-5 !py-2 text-sm">Записаться</button>
          </nav>
          <button className="text-2xl md:hidden" onClick={() => setOpen(!open)} aria-label="Меню">
            {open ? "✕" : "☰"}
          </button>
        </div>
        {open && (
          <nav className="container-x flex flex-col items-start gap-3 pb-4 md:hidden">
            {links.map((l) => (
              <button key={l.page} onClick={() => go(l.page)} className={linkClass(l.page)}>
                {l.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
