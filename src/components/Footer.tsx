import { CLINIC } from "../data/content";
import type { Navigate, Page } from "../types";

const links: { page: Page; label: string }[] = [
  { page: "home", label: "Главная" },
  { page: "services", label: "Услуги и цены" },
  { page: "doctors", label: "Наша команда" },
  { page: "tips", label: "Полезные советы" },
  { page: "contacts", label: "Контакты" },
];

export default function Footer({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container-x grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="text-xl font-bold text-white">🐾 {CLINIC.name}</div>
          <p className="mt-3 text-sm leading-relaxed">
            Ветеринарная клиника в центре Риги. Лечим, прививаем и заботимся о здоровье ваших питомцев.
          </p>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-white">Навигация</h3>
          <ul className="space-y-2 text-sm">
            {links.map((l) => (
              <li key={l.page}>
                <button onClick={() => onNavigate(l.page)} className="transition hover:text-brand-500">{l.label}</button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-white">Контакты</h3>
          <ul className="space-y-2 text-sm">
            <li>📞 <a href={`tel:${CLINIC.phone.replace(/\s/g, "")}`} className="hover:text-brand-500">{CLINIC.phone}</a></li>
            <li>✉️ <a href={`mailto:${CLINIC.email}`} className="hover:text-brand-500">{CLINIC.email}</a></li>
            <li>📍 {CLINIC.addressLine1}<br /><span className="pl-6">{CLINIC.addressLine2}</span></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-white">Часы работы</h3>
          <ul className="space-y-2 text-sm">
            <li>{CLINIC.hoursWeek}</li>
            <li>{CLINIC.hoursWeekend}</li>
            <li className="text-brand-500">{CLINIC.emergency}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {CLINIC.name}. Все права защищены.
      </div>
    </footer>
  );
}
