interface Props { title: string; subtitle?: string }

export default function PageTitle({ title, subtitle }: Props) {
  return (
    <section className="border-b border-slate-200 bg-white py-14 text-center">
      <div className="container-x">
        <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">{title}</h1>
        <div className="mx-auto mt-3 h-1 w-16 rounded bg-brand-500" />
        {subtitle && <p className="mx-auto mt-4 max-w-2xl text-slate-600">{subtitle}</p>}
      </div>
    </section>
  );
}
