import SectionTitle from '../components/common/SectionTitle';

const features = [
  'Smart ride coordination',
  'Live trip visibility and updates',
  'Secure user verification',
  'Efficient transport sharing for daily mobility',
];

const roadmap = ['Discovery and UX validation', 'Platform MVP and beta testing', 'Scaling infrastructure and analytics', 'Advanced journey intelligence and expansion'];

export default function Products() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Products"
        title="VIAVMO Mobility"
        subtitle="A future-ready transportation platform designed to make commuting more connected, affordable, and sustainable."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-[28px] bg-slate-950 p-8 text-white shadow-sm">
          <h3 className="text-2xl font-bold">Platform highlights</h3>
          <div className="mt-6 grid gap-3">
            {features.map((feature) => (
              <div key={feature} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-200">{feature}</div>
            ))}
          </div>
        </article>

        <article className="rounded-[28px] bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h3 className="text-2xl font-bold text-slate-900">Roadmap</h3>
          <div className="mt-5 space-y-3">
            {roadmap.map((step, index) => (
              <div key={step} className="flex gap-3 text-slate-600">
                <span className="font-bold text-blue-700">0{index + 1}</span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}