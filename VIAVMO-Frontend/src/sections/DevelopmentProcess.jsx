import { motion } from 'framer-motion';
import { Search, PenTool, Code2, ShieldCheck, Rocket, Headphones } from 'lucide-react';

const steps = [
  { icon: Search, title: 'Discovery', description: 'We align on business goals, technology needs, and outcomes.' },
  { icon: PenTool, title: 'Design', description: 'We shape elegant interfaces around clarity, usability, and trust.' },
  { icon: Code2, title: 'Development', description: 'We build production-grade experiences with disciplined engineering.' },
  { icon: ShieldCheck, title: 'Testing', description: 'We validate quality, performance, and functionality before launch.' },
  { icon: Rocket, title: 'Deployment', description: 'We launch with confidence and the right support structure.' },
  { icon: Headphones, title: 'Support', description: 'We remain present for iteration, scaling, and optimization.' },
];

export default function DevelopmentProcess() {
  return (
    <section className="bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">Process</span>
          <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl lg:text-5xl">Development Process</h2>
          <p className="mt-4 text-base leading-7 text-slate-600 md:text-lg">Every engagement is governed by clarity, structure, and measurable delivery.</p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
