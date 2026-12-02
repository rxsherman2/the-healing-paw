import { useState } from "react";
import PageTitle from "../components/PageTitle";
import { services } from "../data/content";
import type { Navigate } from "../types";

export default function Services({ onNavigate }: { onNavigate: Navigate }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <>
      <PageTitle title="Услуги и цены" subtitle="Полный спектр ветеринарной помощи в одной клинике. Нажмите на услугу, чтобы узнать подробнее." />

      <div className="container-x max-w-4xl space-y-4 py-12">
        {services.map((s, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={s.title} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
              <button
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                className="flex w-full items-center gap-4 p-5 text-left transition hover:bg-slate-50"
              >
                <span className="text-3xl">{s.icon}</span>
                <span className="flex-1">
                  <span className="block text-lg font-semibold">{s.title}</span>
                  <span className="block text-sm text-slate-500">{s.short}</span>
                </span>
                <span className="font-semibold text-brand-600">{s.from}</span>
                <span className={`text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`}>▼</span>
              </button>

              {isOpen && (
                <div className="border-t border-slate-100 bg-slate-50 p-5">
                  <p className="leading-relaxed text-slate-600">{s.details}</p>
                  <ul className="mt-4 divide-y divide-slate-200 rounded-xl bg-white px-4 ring-1 ring-slate-100">
                    {s.items.map((it) => (
                      <li key={it.name} className="flex justify-between py-3 text-sm">
                        <span>{it.name}</span>
                        <span className="font-semibold">{it.price}</span>
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => onNavigate("contacts")} className="btn mt-5 !px-5 !py-2 text-sm">Записаться на эту услугу</button>
                </div>
              )}
            </div>
          );
        })}

        <p className="pt-4 text-center text-sm text-slate-500">
          Цены указаны ориентировочно и могут меняться в зависимости от состояния животного. Точную стоимость назовёт врач после осмотра.
        </p>
      </div>
    </>
  );
}
