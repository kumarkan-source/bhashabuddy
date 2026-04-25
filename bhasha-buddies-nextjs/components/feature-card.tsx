import { LucideIcon } from 'lucide-react';

export function FeatureCard({
  icon: Icon,
  title,
  text
}: {
  icon: LucideIcon;
  title: string;
  text: string;
}) {
  return (
    <div className="card p-5">
      <div className="mb-3 inline-flex rounded-2xl bg-orange-100 p-3 text-orange-700">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
    </div>
  );
}
