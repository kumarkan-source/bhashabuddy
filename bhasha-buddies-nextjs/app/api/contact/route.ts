import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = (await request.json()) as {
    name?: string;
    email?: string;
    message?: string;
  };

  if (!body.name || !body.email || !body.message) {
    return NextResponse.json({ message: 'Please complete all fields.' }, { status: 400 });
  }

  return NextResponse.json({
    message: 'Thanks. Your message was received. Replace this stub with email or CRM integration.'
  });
}
