import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { stats } from '../data/siteData';

export default function Statistics() {
  return (
    <section className="bg-slate-950 py-20 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="rounded-[24px] border border-white/10 bg-white/5 p-6"
            >
              <div className="text-4xl font-black text-cyan-400">
                <CountUp end={stat.value} duration={2.2} suffix={stat.suffix} />
              </div>
              <p className="mt-3 text-slate-300">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
