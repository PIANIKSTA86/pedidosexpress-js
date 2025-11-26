import { NextResponse } from 'next/server';
import { createTables } from '@/lib/db';

export async function GET() {
  try {
    await createTables();
    return NextResponse.json({ message: 'DB inicializada' });
  } catch (error) {
    return NextResponse.json({ error: 'Error inicializando DB' }, { status: 500 });
  }
}