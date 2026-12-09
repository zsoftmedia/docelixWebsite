import { NextResponse } from 'next/server';

import { getPublishedPricing } from '@/lib/publishedPricing';

export const dynamic = 'force-dynamic';

export function GET() {
  return NextResponse.json(getPublishedPricing(), { headers: { 'Cache-Control': 'no-store' } });
}
