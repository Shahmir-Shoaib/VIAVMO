import { ArrowRight } from 'lucide-react';
import AnimatedSection from '../components/common/AnimatedSection';
import { services } from '../data/siteData';

const serviceIcons = {
  Globe: '🌐',
  Smartphone: '📱',
  Palette: '🎨',
  Cloud: '☁️',
  Bot: '🤖',
  Wrench: '🛠️',
};

export default function ServicesOverview() {
  return (
    <AnimatedSection>
      <section className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">Services</span>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl lg:text-5xl">What we do</h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="text-5xl">{serviceIcons[service.icon]}</div>
                <h3 className="mt-6 text-2xl font-bold text-slate-900">{service.title}</h3>
                <p className="mt-3 text-slate-600">{service.summary}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                  Explore service <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}