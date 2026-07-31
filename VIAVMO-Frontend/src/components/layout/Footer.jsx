export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <img src="/logo.png" alt="VIAVMO" className="h-10" />
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">Engineering Digital Solutions. Building The Future Through Technology.</p>
          </div>

          <div>
            <h3 className="text-lg font-bold">Services</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li>Web Development</li>
              <li>Mobile Apps</li>
              <li>UI/UX Design</li>
              <li>Cloud & DevOps</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li>hello@viavmo.com</li>
              <li>Global digital delivery</li>
              <li>Premium product engineering</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-sm text-slate-400">
          © 2026 VIAVMO. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
