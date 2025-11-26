import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET(req: NextRequest) {
  const role = req.headers.get('user-role');
  if (role !== 'admin') {
    return NextResponse.json({ error: 'No autorizado' }, { status: 403 });
  }

  const [rows] = await pool.execute('SELECT * FROM clients');
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const { name, contact } = await req.json();
  const [result] = await pool.execute('INSERT INTO clients (name, contact) VALUES (?, ?)', [name, contact]);
  const insertId = (result as any).insertId;
  const [rows] = await pool.execute('SELECT * FROM clients WHERE id = ?', [insertId]);
  return NextResponse.json((rows as any[])[0]);
}