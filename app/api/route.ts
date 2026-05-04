import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.formData();

  const res = await fetch('https://formspree.io/f/xeekndao', {
    method: 'POST',
    body,
    headers: { Accept: 'application/json' },
  });

  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}