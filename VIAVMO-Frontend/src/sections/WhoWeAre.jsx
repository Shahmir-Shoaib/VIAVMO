import AnimatedSection from '../components/common/AnimatedSection';

export default function WhoWeAre() {
  return (
    <AnimatedSection>
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">Who We Are</span>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl lg:text-5xl">Technology with business context</h2>
            <p className="mt-4 text-base leading-7 text-slate-600 md:text-lg">VIAVMO combines strategy, software engineering, and product thinking to build solutions that matter. We focus on long-term value, scalable foundations, and high-trust collaboration.</p>
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}