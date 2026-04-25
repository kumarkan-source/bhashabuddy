import { PricingCards } from '@/components/pricing-cards';

export default function PricingPage() {
  return (
    <section className="container-width py-10">
      <div className="card p-8">
        <div className="text-sm font-semibold text-slate-500">Pricing</div>
        <h1 className="section-title mt-2">Choose a plan for your family</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Start with free trial content, then upgrade to unlock all supported languages, practice modules, stories, and parent progress tools.
        </p>
        <div className="mt-8">
          <PricingCards />
        </div>
      </div>
    </section>
  );
}
