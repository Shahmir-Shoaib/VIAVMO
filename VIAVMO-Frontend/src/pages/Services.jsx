import SectionTitle from '../components/common/SectionTitle';
import { services } from '../data/siteData';
import { ArrowRight } from 'lucide-react';

const serviceIcons = {
  Globe: '🌐',
  Smartphone: '📱',
  Palette: '🎨',
  Cloud: '☁️',
  Bot: '🤖',
  Wrench: '🛠️',
};

export default function Services() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Services"
        title="Delivery capabilities for the modern digital era"
        subtitle="From strategy to deployment, VIAVMO delivers premium software execution with adaptable delivery models."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <article key={service.title} className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-4 text-5xl">{serviceIcons[service.icon]}</div>
            <h3 className="text-2xl font-bold text-slate-900">{service.title}</h3>
            <p className="mt-3 text-slate-600">{service.summary}</p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
              Learn more <ArrowRight className="h-4 w-4" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}