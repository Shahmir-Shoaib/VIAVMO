export default function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? (
        <span className="mb-4 inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base leading-7 text-slate-600 md:text-lg">{subtitle}</p>
      ) : null}
    </div>
  );
}
