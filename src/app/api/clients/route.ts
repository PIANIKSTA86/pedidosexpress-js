import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function GET(req: NextRequest) {
  const role = req.headers.get('user-role');
  if (role !== 'admin') {
    return NextResponse.json({ error: 'No autorizado' }, { status: 403 });
  }

  const { rows } = await sql`SELECT * FROM clients`;
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const { name, contact } = await req.json();
  const { rows } = await sql`INSERT INTO clients (name, contact) VALUES (${name}, ${contact}) RETURNING *`;
  return NextResponse.json(rows[0]);
}