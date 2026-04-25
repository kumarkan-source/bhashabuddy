import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = (await request.json()) as { plan?: string; email?: string };

  if (!body.plan || !body.email) {
    return NextResponse.json({ message: 'Plan and email are required.' }, { status: 400 });
  }

  return NextResponse.json({
    message: `Subscription stub received for ${body.email} on ${body.plan}. Connect this to Stripe or RevenueCat.`
  });
}
