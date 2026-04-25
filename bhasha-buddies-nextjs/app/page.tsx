import Link from 'next/link';
import { BookOpen, Globe, Languages, Mic, Smartphone, Sparkles, Volume2 } from 'lucide-react';
import { FeatureCard } from '@/components/feature-card';
import { PricingCards } from '@/components/pricing-cards';
import { faqs } from '@/lib/data';

export default function HomePage() {
  return (
    <>
      <section className="container-width py-10">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
          <div className="card p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700">
              <Sparkles className="h-4 w-4" /> Indian language learning for ages 6 to 10
            </div>
            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Bhasha Buddies</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              A playful website for children to learn Telugu, Kannada, Tamil, and Hindi with listening practice,
              speaking activities, and pronunciation guidance.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/demo" className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-bold text-white">
                Try the demo
              </Link>
              <Link href="/pricing" className="rounded-2xl bg-white px-5 py-3 text-sm font-bold text-slate-900 ring-1 ring-slate-200">
                View plans
              </Link>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <div className="font-bold">4 Languages</div>
                <div className="mt-1 text-sm text-slate-600">Telugu, Kannada, Tamil, Hindi</div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <div className="font-bold">Voice Practice</div>
                <div className="mt-1 text-sm text-slate-600">Hear, repeat, compare, improve</div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <div className="font-bold">Subscriptions</div>
                <div className="mt-1 text-sm text-slate-600">Monthly and yearly family plans</div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-slate-900 p-8 text-white shadow-soft">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-300">
              <Languages className="h-4 w-4" /> Product snapshot
            </div>
            <div className="mt-6 space-y-4 text-sm leading-7 text-slate-100">
              <p>Interactive lessons with large text, sound buttons, and child-friendly feedback.</p>
              <p>Ready to grow into a full web product plus Android and iPhone apps with a shared content model.</p>
              <p>Built for subscription growth with free starter lessons and premium language packs.</p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-2xl bg-white/10 p-4">
                <Globe className="mb-2 h-5 w-5" /> Website experience
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <Smartphone className="mb-2 h-5 w-5" /> Mobile-ready architecture
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-width py-4">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <FeatureCard icon={Languages} title="Multi-language learning" text="Children can switch between Telugu, Kannada, Tamil, and Hindi without leaving the lesson flow." />
          <FeatureCard icon={Volume2} title="Listen and repeat" text="Tap a word to hear it aloud, then encourage the child to repeat it into the microphone." />
          <FeatureCard icon={Mic} title="Voice input" text="Uses speech recognition where supported to capture the child’s spoken answer." />
          <FeatureCard icon={BookOpen} title="Parent-friendly monetization" text="Freemium entry with premium subscriptions for full lessons, stories, games, and reports." />
        </div>
      </section>

      <section className="container-width py-12">
        <div className="card p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-slate-500">Monetization model</div>
              <h2 className="section-title mt-2">Simple family subscriptions</h2>
              <p className="mt-3 max-w-3xl text-slate-600">
                Offer free starter lessons, then unlock all language tracks, stories, games, and advanced pronunciation coaching with premium plans.
              </p>
            </div>
            <Link href="/pricing" className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-bold text-white">See pricing details</Link>
          </div>
          <div className="mt-8">
            <PricingCards />
          </div>
        </div>
      </section>

      <section className="container-width py-4 pb-14">
        <div className="grid gap-4 lg:grid-cols-3">
          {faqs.map((faq) => (
            <div key={faq.question} className="card p-6">
              <h3 className="text-lg font-black">{faq.question}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
