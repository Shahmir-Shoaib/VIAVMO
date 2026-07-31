import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import Hero from '../sections/Hero';
import WhoWeAre from '../sections/WhoWeAre';
import ServicesOverview from '../sections/ServicesOverview';
import DevelopmentProcess from '../sections/DevelopmentProcess';
import WhyChoose from '../sections/WhyChoose';
import MobilitySection from '../sections/MobilitySection';
import ProjectFeed from '../sections/ProjectFeed';
import Testimonials from '../sections/Testimonials';
import SectionTitle from '../components/common/SectionTitle';
import { portfolioItems } from '../data/siteData';
import AIChatButton from '../components/common/AIChatButton';
import AIChatWindow from '../components/common/AIChatWindow';
import { useState } from 'react';

export default function Home() {
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);

  return (
    <>
      <Hero />
      <WhoWeAre />
      <ServicesOverview />
      <DevelopmentProcess />
      <WhyChoose />
      <ProjectFeed />

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Featured Projects"
            title="Selected work and product thinking"
            subtitle="From mobility products to AI-enabled systems, every delivery is shaped for real business outcomes."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {portfolioItems.map((item) => (
              <Link
                key={item.slug}
                to={`/portfolio/${item.slug}`}
                className="rounded-[24px] border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">{item.category}</span>
                <h3 className="mt-4 text-2xl font-bold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-slate-600">{item.summary}</p>
                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-700">
                  View project <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <MobilitySection />
      <Testimonials />
      <AIChatButton onClick={() => setIsAIChatOpen(true)} />
      <AIChatWindow open={isAIChatOpen} onClose={() => setIsAIChatOpen(false)} />

      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black md:text-5xl">Let’s build your next digital advantage.</h2>
          <p className="mt-4 text-lg text-slate-300">From product strategy to engineering execution, VIAVMO helps ambitious companies move faster with confidence.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white">Start a project</Link>
            <Link to="/services" className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white">Explore services</Link>
          </div>
        </div>
      </section>
    </>
  );
}