import Link from 'next/link';
import { Languages } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/demo', label: 'Demo' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-orange-100 bg-white/90 backdrop-blur">
      <div className="container-width flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-black text-slate-900">
          <span className="rounded-2xl bg-orange-100 p-2 text-orange-700">
            <Languages className="h-5 w-5" />
          </span>
          Bhasha Buddies
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-semibold text-slate-600 transition hover:text-slate-900">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/pricing" className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-bold text-white">
            Start Free Trial
          </Link>
        </div>
      </div>
    </header>
  );
}
