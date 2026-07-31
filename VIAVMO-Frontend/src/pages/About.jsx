import SectionTitle from '../components/common/SectionTitle';

const values = [
  'Clarity in communication and delivery',
  'Engineering discipline and product thinking',
  'Continuous collaboration with measurable outcomes',
  'Long-term partnership beyond a single launch',
];

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="About VIAVMO"
        title="A software company built for modern digital growth"
        subtitle="We help businesses turn complex ideas into elegant, high-performing products and digital platforms."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <article className="rounded-[24px] bg-white p-7 shadow-sm ring-1 ring-slate-200">
          <h3 className="text-2xl font-bold text-slate-900">Mission</h3>
          <p className="mt-4 text-slate-600">To empower organizations through smart digital products, intelligent systems, and dependable engineering practices.</p>
        </article>
        <article className="rounded-[24px] bg-white p-7 shadow-sm ring-1 ring-slate-200">
          <h3 className="text-2xl font-bold text-slate-900">Vision</h3>
          <p className="mt-4 text-slate-600">To become a globally recognized technology partner known for meaningful execution, modern design, and future-ready software.</p>
        </article>
      </div>

      <section className="mt-10 rounded-[28px] bg-slate-950 p-8 text-white md:p-10">
        <h3 className="text-2xl font-bold">Core values</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {values.map((value) => (
            <div key={value} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-200">{value}</div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="rounded-[28px] bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h3 className="text-2xl font-bold text-slate-900">Engineering approach</h3>
          <p className="mt-4 text-slate-600">Our process is grounded in product strategy, resilient architecture, modular development, and transparent collaboration. We focus on business clarity as much as technical quality.</p>
        </div>
      </section>
    </div>
  );
}