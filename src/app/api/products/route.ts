import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET() {
  const [rows] = await pool.execute('SELECT id, name, price, stock FROM products');
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const role = req.headers.get('user-role');
  if (role !== 'admin') {
    return NextResponse.json({ error: 'No autorizado' }, { status: 403 });
  }

  const { name, price, stock } = await req.json();
  await pool.execute('INSERT INTO products (name, price, stock) VALUES (?, ?, ?)', [name, price, stock]);
  return NextResponse.json({ message: 'Producto creado' });
}