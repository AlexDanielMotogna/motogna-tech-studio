import { NextResponse } from 'next/server';
import { parseQuote, publicEstimate } from '@/lib/server/quote-pricing';

export async function POST(request: Request) {
  const quote = parseQuote(await request.json().catch(() => null));
  return quote ? NextResponse.json(publicEstimate(quote)) : NextResponse.json({ error: 'Invalid configuration' }, { status: 400 });
}
