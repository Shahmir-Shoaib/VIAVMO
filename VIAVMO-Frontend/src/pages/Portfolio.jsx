import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/common/SectionTitle';
import { portfolioItems } from '../data/siteData';

export default function Portfolio() {
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    return portfolioItems.filter((item) => {
      const match = `${item.title} ${item.category} ${item.summary}`.toLowerCase();
      return match.includes(query.toLowerCase());
    });
  }, [query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Portfolio"
        title="Selected product and engineering case studies"
        subtitle="A curated view of how VIAVMO shapes premium digital experiences across different industries."
      />

      <div className="mt-10 rounded-[24px] bg-white p-4 shadow-sm ring-1 ring-slate-200">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search projects"
          className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
        />
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredItems.map((item) => (
          <Link key={item.slug} to={`/portfolio/${item.slug}`} className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">{item.category}</div>
            <h3 className="mt-3 text-2xl font-bold text-slate-900">{item.title}</h3>
            <p className="mt-3 text-slate-600">{item.summary}</p>
            <div className="mt-4 text-sm font-semibold text-slate-700">{item.year}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}