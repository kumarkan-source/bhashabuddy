import { Crown } from 'lucide-react';
import { plans } from '@/lib/data';

export function PricingCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {plans.map((plan) => (
        <div
          key={plan.name}
          className={`rounded-[2rem] p-6 ring-1 ${
            plan.featured ? 'bg-slate-900 text-white ring-slate-900' : 'bg-slate-50 text-slate-900 ring-slate-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="text-xl font-black">{plan.name}</div>
            {plan.featured ? <Crown className="h-5 w-5" /> : null}
          </div>
          <div className="mt-4 text-4xl font-black">{plan.price}</div>
          <p className={`mt-2 text-sm ${plan.featured ? 'text-slate-300' : 'text-slate-600'}`}>{plan.note}</p>
          <ul className="mt-5 space-y-2 text-sm">
            {plan.features.map((feature) => (
              <li key={feature}>• {feature}</li>
            ))}
          </ul>
          <button className={`mt-6 w-full rounded-2xl px-4 py-3 text-sm font-bold ${plan.featured ? 'bg-white text-slate-900' : 'bg-slate-900 text-white'}`}>
            Choose {plan.name}
          </button>
        </div>
      ))}
    </div>
  );
}
