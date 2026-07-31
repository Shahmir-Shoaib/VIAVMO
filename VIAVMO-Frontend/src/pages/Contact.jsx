import SectionTitle from '../components/common/SectionTitle';

export default function Contact() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Contact"
        title="Discuss your next software initiative"
        subtitle="Share a few details and our team will reach out with the right next step."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[28px] bg-slate-950 p-8 text-white">
          <h3 className="text-2xl font-bold">Let’s talk</h3>
          <p className="mt-3 text-slate-300">We work with founders, teams, and businesses building high-value digital products.</p>
          <div className="mt-6 space-y-3 text-slate-300">
            <p>hello@viavmo.com</p>
            <p>+1 (555) 123-4567</p>
            <p>Remote-first, global delivery model</p>
          </div>
        </div>

        <form className="rounded-[28px] bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <div className="grid gap-4 md:grid-cols-2">
            <input className="rounded-xl border border-slate-200 px-4 py-3" placeholder="Name" />
            <input className="rounded-xl border border-slate-200 px-4 py-3" placeholder="Company" />
            <input className="rounded-xl border border-slate-200 px-4 py-3" placeholder="Email" />
            <input className="rounded-xl border border-slate-200 px-4 py-3" placeholder="Phone" />
            <input className="rounded-xl border border-slate-200 px-4 py-3" placeholder="Budget" />
            <input className="rounded-xl border border-slate-200 px-4 py-3" placeholder="Project type" />
          </div>
          <textarea rows="5" className="mt-4 w-full rounded-xl border border-slate-200 px-4 py-3" placeholder="Project details"></textarea>
          <button type="button" className="mt-4 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white">Submit inquiry</button>
        </form>
      </div>
    </div>
  );
}