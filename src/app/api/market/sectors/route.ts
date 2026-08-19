import { NextResponse } from 'next/server';
import { getSectors } from '@/lib/api/sahmk';

export async function GET() {
  const data = await getSectors();
  return NextResponse.json({ data });
}
