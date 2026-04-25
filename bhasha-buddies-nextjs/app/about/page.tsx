import { ContactForm } from '@/components/contact-form';

export default function AboutPage() {
  return (
    <section className="container-width py-10">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="card p-8">
          <div className="text-sm font-semibold text-slate-500">About the product</div>
          <h1 className="section-title mt-2">A launch-ready website foundation</h1>
          <div className="mt-4 space-y-4 text-slate-600">
            <p>
              Bhasha Buddies is designed for kids aged 6 to 10, with short lessons, large visual targets, and gentle pronunciation feedback.
            </p>
            <p>
              This website codebase is meant to be a production starting point: marketing pages, interactive demo, pricing, API routes, and lead capture.
            </p>
            <p>
              Before going live, connect this to real authentication, subscriptions, analytics, content management, and a speech scoring service.
            </p>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
