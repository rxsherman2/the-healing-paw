import PageTitle from "../components/PageTitle";
import { tips } from "../data/content";

export default function Tips() {
  return (
    <>
      <PageTitle title="Полезные советы" subtitle="Коротко о том, что важно знать каждому хозяину. Нажмите на карточку, чтобы прочитать подробную статью." />

      <div className="container-x grid max-w-4xl gap-6 py-12 md:grid-cols-2">
        {tips.map((t) => (
          // Ссылку на статью укажите в поле url в src/data/content.ts
          <a
            key={t.title}
            href={t.url || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="card group flex gap-4"
          >
            <span className="text-4xl">{t.icon}</span>
            <span>
              <span className="block text-lg font-semibold group-hover:text-brand-600">{t.title}</span>
              <span className="mt-1 block text-slate-600">{t.text}</span>
              <span className="mt-3 block text-sm font-medium text-brand-600">Читать статью →</span>
            </span>
          </a>
        ))}
      </div>

      <p className="container-x pb-12 text-center text-sm text-slate-500">
        Советы носят общий характер и не заменяют консультацию врача. Если питомцу плохо — позвоните нам.
      </p>
    </>
  );
}
