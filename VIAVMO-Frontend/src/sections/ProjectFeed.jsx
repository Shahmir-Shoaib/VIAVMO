const postCards = [
  {
    title: 'Mobility Platform Launch',
    category: 'Product Design',
    summary: 'A sleek smart-transport experience built for real-time trip coordination and better commuter trust.',
  },
  {
    title: 'Enterprise Workspace Rollout',
    category: 'SaaS',
    summary: 'A cloud-ready operations dashboard designed to help teams move faster with cleaner visibility.',
  },
  {
    title: 'AI Support Experience',
    category: 'Automation',
    summary: 'A practical AI support workflow that reduces repetitive service tasks and improves team response time.',
  },
];

export default function ProjectFeed() {
  return (
    <section className="bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">
            Project Posts
          </span>
          <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
            Completed projects, shared like a modern feed
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {postCards.map((post) => (
            <article key={post.title} className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm">
              <div className="h-48 bg-gradient-to-br from-slate-950 via-blue-900 to-cyan-600" />
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">{post.category}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">New</span>
                </div>
                <h3 className="mt-4 text-2xl font-bold text-slate-900">{post.title}</h3>
                <p className="mt-3 text-slate-600">{post.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
