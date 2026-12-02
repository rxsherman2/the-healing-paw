import { services, reviews } from "../data/content";
import ImageSlot from "../components/ImageSlot";
import type { Navigate } from "../types";

const advantages = [
  { icon: "👩‍⚕️", title: "Опытные врачи", text: "Наши специалисты работают с животными более 10 лет и постоянно учатся." },
  { icon: "🔬", title: "Своя лаборатория", text: "Анализы готовы в день обращения — лечение начинается без задержек." },
  { icon: "🤍", title: "Бережный подход", text: "Мы создаём спокойную обстановку, чтобы питомец не боялся визита." },
  { icon: "⏰", title: "Удобное время", text: "Работаем и в выходные, а для экстренных случаев на связи круглосуточно." },
];

const steps = [
  { n: "1", title: "Запись", text: "Оставьте заявку на сайте или позвоните нам — подберём удобное время." },
  { n: "2", title: "Осмотр", text: "Врач осмотрит питомца, расспросит о привычках и самочувствии." },
  { n: "3", title: "Лечение", text: "Назначим обследования и лечение, подробно объясним каждый шаг." },
];

export default function Home({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-50 to-white py-16 md:py-20">
        <div className="container-x grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-3 font-semibold uppercase tracking-wide text-brand-600">Ветеринарная клиника · Рига</p>
            <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
              Забота о вашем питомце — <span className="text-brand-600">наша работа</span>
            </h1>
            <p className="mt-5 text-lg text-slate-600">
              В The Healing Paw мы лечим кошек, собак и других домашних животных. Современное оборудование,
              внимательные врачи и приём без лишней суеты — всё, чтобы ваш друг чувствовал себя лучше.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button onClick={() => onNavigate("contacts")} className="btn">Записаться на приём</button>
              <button onClick={() => onNavigate("services")} className="rounded-full border border-brand-600 px-6 py-3 font-semibold text-brand-600 transition hover:bg-brand-50">
                Услуги и цены
              </button>
            </div>
          </div>
          {/* Сюда положите фото собаки: public/images/hero-dog.jpg */}
          <ImageSlot src="/images/hero-dog.jpg" alt="Собака в клинике The Healing Paw" label="Фото собаки" className="h-80 w-full md:h-[28rem]" />
        </div>
      </section>

      {/* Цифры */}
      <section className="bg-brand-700 py-10 text-center text-white">
        <div className="container-x grid gap-6 sm:grid-cols-3">
          {[["10+", "лет опыта"], ["5000+", "довольных хозяев"], ["24/7", "экстренная помощь"]].map(([n, t]) => (
            <div key={t}><div className="text-4xl font-bold">{n}</div><div className="text-brand-100">{t}</div></div>
          ))}
        </div>
      </section>

      {/* О клинике */}
      <section className="container-x py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold">О клинике</h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            The Healing Paw открылась в центре Риги, на улице Brīvības iela, как небольшая клиника для кошек и собак.
            Сегодня у нас работает команда из шести врачей разных специальностей — от терапевта до кардиолога.
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            Мы верим, что хорошая ветеринарная помощь — это не только лекарства, но и доверие. Поэтому мы никуда
            не торопимся, подробно отвечаем на вопросы хозяев и всегда предлагаем понятный план лечения.
          </p>
        </div>
      </section>

      {/* Популярные услуги */}
      <section className="bg-white py-16">
        <div className="container-x">
          <h2 className="mb-8 text-center text-3xl font-bold">Популярные услуги</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((s) => (
              <div key={s.title} className="card">
                <div className="text-4xl">{s.icon}</div>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-slate-600">{s.short}</p>
                <p className="mt-3 font-semibold text-brand-600">{s.from}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <button onClick={() => onNavigate("services")} className="btn">Смотреть все услуги</button>
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="container-x py-16">
        <h2 className="mb-8 text-center text-3xl font-bold">Почему выбирают нас</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a) => (
            <div key={a.title} className="card text-center">
              <div className="text-4xl">{a.icon}</div>
              <h3 className="mt-3 font-semibold">{a.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{a.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Как проходит приём */}
      <section className="bg-white py-16">
        <div className="container-x">
          <h2 className="mb-8 text-center text-3xl font-bold">Как проходит приём</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xl font-bold text-white">{s.n}</div>
                <div>
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="text-slate-600">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Отзывы */}
      <section className="container-x py-16">
        <h2 className="mb-8 text-center text-3xl font-bold">Отзывы наших клиентов</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="card">
              <div className="text-yellow-400">★★★★★</div>
              <blockquote className="mt-2 text-slate-600">«{r.text}»</blockquote>
              <figcaption className="mt-4 text-sm font-semibold">{r.name} <span className="font-normal text-slate-500">· {r.pet}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Призыв к действию */}
      <section className="container-x pb-16">
        <div className="rounded-3xl bg-brand-600 px-6 py-12 text-center text-white">
          <h2 className="text-3xl font-bold">Нужна консультация?</h2>
          <p className="mx-auto mt-3 max-w-xl text-brand-100">Запишитесь на приём онлайн — мы свяжемся с вами и подберём удобное время.</p>
          <button onClick={() => onNavigate("contacts")} className="mt-6 rounded-full bg-white px-8 py-3 font-semibold text-brand-700 transition hover:bg-brand-50">
            Записаться
          </button>
        </div>
      </section>
    </>
  );
}
