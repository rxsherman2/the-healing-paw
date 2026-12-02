import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import PageTitle from "../components/PageTitle";
import { CLINIC } from "../data/content";

interface FormState { name: string; phone: string; pet: string; message: string }
const empty: FormState = { name: "", phone: "", pet: "", message: "" };

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent("Brīvības iela 61, Riga, Latvia")}&output=embed`;

export default function Contacts() {
  const [form, setForm] = useState<FormState>(empty);
  const [sent, setSent] = useState(false);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm(empty);
  };

  const input = "w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-500";

  return (
    <>
      <PageTitle title="Контакты" subtitle="Запишитесь на приём или позвоните нам — мы всегда рады помочь." />

      <div className="container-x grid gap-10 py-12 md:grid-cols-2">
        <div className="space-y-6">
          <div className="card">
            <h3 className="font-semibold">📍 Адрес</h3>
            <p className="mt-1 text-slate-600">{CLINIC.addressLine1}<br />{CLINIC.addressLine2}</p>
          </div>
          <div className="card">
            <h3 className="font-semibold">📞 Связаться с нами</h3>
            <p className="mt-1 text-slate-600">
              <a href={`tel:${CLINIC.phone.replace(/\s/g, "")}`} className="hover:text-brand-600">{CLINIC.phone}</a><br />
              <a href={`mailto:${CLINIC.email}`} className="hover:text-brand-600">{CLINIC.email}</a>
            </p>
          </div>
          <div className="card">
            <h3 className="font-semibold">🕘 Часы работы</h3>
            <p className="mt-1 text-slate-600">{CLINIC.hoursWeek}<br />{CLINIC.hoursWeekend}</p>
            <p className="mt-2 text-sm font-medium text-brand-600">{CLINIC.emergency}</p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="card space-y-4">
          <h2 className="text-xl font-bold">Запись на приём</h2>
          <input className={input} name="name" value={form.name} onChange={onChange} placeholder="Ваше имя" required />
          <input className={input} name="phone" value={form.phone} onChange={onChange} placeholder="Телефон" required />
          <input className={input} name="pet" value={form.pet} onChange={onChange} placeholder="Кличка и вид питомца" />
          <textarea className={input} name="message" value={form.message} onChange={onChange} placeholder="Опишите, что беспокоит питомца" rows={4} />
          <button className="btn w-full" type="submit">Отправить заявку</button>
          {sent && <p className="text-center text-brand-700">Спасибо! Мы скоро свяжемся с вами 🐾</p>}
        </form>
      </div>

      {/* Карта под формой записи */}
      <div className="container-x pb-16">
        <h2 className="mb-4 text-2xl font-bold">Как нас найти</h2>
        <div className="overflow-hidden rounded-2xl shadow-sm ring-1 ring-slate-200">
          <iframe
            title="Карта: Brīvības iela 61, Riga"
            src={mapSrc}
            className="h-96 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </>
  );
}
