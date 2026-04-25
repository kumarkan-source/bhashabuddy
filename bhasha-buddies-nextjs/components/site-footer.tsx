import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="border-t border-orange-100 bg-white">
      <div className="container-width grid gap-8 py-10 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-black">Bhasha Buddies</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Indian language learning for kids with listening, speaking, and pronunciation practice.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-slate-500">Explore</h4>
          <div className="mt-3 space-y-2 text-sm text-slate-600">
            <div><Link href="/demo">Interactive Demo</Link></div>
            <div><Link href="/pricing">Pricing</Link></div>
            <div><Link href="/about">About</Link></div>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide text-slate-500">Launch notes</h4>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Replace demo speech scoring with a real pronunciation backend before public launch.
          </p>
        </div>
      </div>
    </footer>
  );
}
