import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
const apiBase = (
  process.env.DOCELIX_API_URL ||
  process.env.NEXT_PUBLIC_DOCELIX_API_URL ||
  (process.env.NODE_ENV === 'development' ? 'http://127.0.0.1:3001/api' : 'https://docelix.onrender.com/api')
).replace(/\/$/, '');

export async function GET() {
  try {
    const response = await fetch(`${apiBase}/stripe/plans`, { cache: 'no-store', signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error('Pricing API unavailable');
    const data = await response.json();
    if (!Array.isArray(data.plans)) throw new Error('Invalid pricing response');
    return NextResponse.json(data, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ plans: [], error: 'Pricing is temporarily unavailable' }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}
