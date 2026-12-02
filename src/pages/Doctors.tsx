import PageTitle from "../components/PageTitle";
import ImageSlot from "../components/ImageSlot";
import { doctors } from "../data/content";

const initials = (name: string) =>
  name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("");

export default function Doctors() {
  return (
    <>
      <PageTitle title="Наша команда" subtitle="Врачи, которые любят свою работу и относятся к каждому питомцу как к члену семьи." />

      <div className="container-x py-12">
        {/* Сюда положите общее фото команды: public/images/team.jpg */}
        <figure className="mx-auto max-w-6xl">
  <ImageSlot src="/images/team.jpg" alt="Команда клиники The Healing Paw с питомцами" label="Фото команды с животными" className="aspect-video w-full" />
          <figcaption className="mt-3 text-center text-lg font-semibold text-slate-700">Наша команда</figcaption>
        </figure>

        <p className="mx-auto mt-8 max-w-2xl text-center text-slate-600">
          В клинике работают врачи разных специальностей, поэтому большинство вопросов можно решить в одном месте —
          от планового осмотра до сложной диагностики и операции.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {doctors.map((d) => (
            <article key={d.name} className="card">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xl font-bold text-brand-700">
                  {initials(d.name)}
                </div>
                <div>
                  <h3 className="font-semibold">{d.name}</h3>
                  <p className="text-sm text-brand-600">{d.role}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">{d.bio}</p>

              <dl className="mt-4 space-y-1 border-t border-slate-100 pt-4 text-sm">
                <div className="flex justify-between"><dt className="text-slate-500">Стаж</dt><dd className="font-medium">{d.years} лет</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">График</dt><dd className="font-medium">{d.schedule}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Языки</dt><dd className="font-medium">{d.languages}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
