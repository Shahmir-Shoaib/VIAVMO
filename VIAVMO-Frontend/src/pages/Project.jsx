import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CalendarDays, CircleDollarSign, Github, Globe } from 'lucide-react';
import { portfolioItems } from '../data/siteData';

export default function Project() {
  const { slug } = useParams();
  const project = portfolioItems.find((item) => item.slug === slug) ?? portfolioItems[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <Link to="/portfolio" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
        <ArrowLeft className="h-4 w-4" />
        Back to portfolio
      </Link>

      <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm">
        <div className="bg-slate-950 px-6 py-12 text-white md:px-10">
          <div className="mb-4 inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em]">
            {project.category}
          </div>
          <h1 className="text-4xl font-black md:text-5xl">{project.title}</h1>
          <p className="mt-4 max-w-3xl text-slate-300">{project.summary}</p>
        </div>

        <div className="grid gap-8 p-6 md:grid-cols-2 md:p-10">
          <div className="space-y-5">
            <div className="rounded-2xl bg-slate-50 p-5">
              <h2 className="mb-3 text-lg font-bold text-slate-900">Problem</h2>
              <p className="text-slate-600">The client needed a modern digital experience that could scale across multiple workflows while remaining simple for end users.</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-5">
              <h2 className="mb-3 text-lg font-bold text-slate-900">Solution</h2>
              <p className="text-slate-600">VIAVMO designed and engineered a tailored product architecture, refined UX, and cloud-ready implementation that improved clarity and operations.</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-5">
              <h2 className="mb-3 text-lg font-bold text-slate-900">Results</h2>
              <p className="text-slate-600">The implementation delivered faster workflows, clearer data visibility, and a more premium brand experience across every touchpoint.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 p-5">
              <div className="flex items-center gap-3 text-slate-900"><CalendarDays className="h-5 w-5 text-blue-700" /> <span className="font-semibold">Timeline</span></div>
              <p className="mt-3 text-slate-600">Delivered in a focused multi-phase rollout spanning strategy, design, development, launch, and support.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5">
              <div className="flex items-center gap-3 text-slate-900"><CircleDollarSign className="h-5 w-5 text-blue-700" /> <span className="font-semibold">Client</span></div>
              <p className="mt-3 text-slate-600">Growth-focused business requiring a modern, scalable, and professional product foundation.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-5">
              <h3 className="font-semibold text-slate-900">Technologies</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">{tech}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#" className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white"><Globe className="h-4 w-4" /> Live Demo</a>
              <a href="#" className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700"><Github className="h-4 w-4" /> GitHub</a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-[24px] bg-slate-50 p-6 md:p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">Related Projects</h3>
            <p className="text-slate-600">More digital solutions aligned with the same engineering philosophy.</p>
          </div>
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
            View all <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
