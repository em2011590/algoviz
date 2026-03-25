import { NextResponse } from 'next/server';
import { ALGORITHMS } from '@/lib/algorithmData';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const id = searchParams.get('id');

  if (id) {
    const algo = ALGORITHMS.find(a => a.id === id);
    if (!algo) return NextResponse.json({ error: 'Algorithm not found' }, { status: 404 });
    return NextResponse.json(algo);
  }

  const filtered = category ? ALGORITHMS.filter(a => a.category === category) : ALGORITHMS;
  return NextResponse.json(filtered);
}
