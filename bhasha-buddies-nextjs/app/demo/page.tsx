import { DemoExperience } from '@/components/demo-experience';

export default function DemoPage() {
  return (
    <section className="container-width py-10">
      <div className="mb-8 max-w-3xl">
        <div className="text-sm font-semibold text-slate-500">Interactive demo</div>
        <h1 className="section-title mt-2">Try the learning experience</h1>
        <p className="mt-3 text-slate-600">
          This demo uses browser speech features when available. For launch, connect speech capture to a dedicated pronunciation engine for more accurate feedback.
        </p>
      </div>
      <DemoExperience />
    </section>
  );
}
