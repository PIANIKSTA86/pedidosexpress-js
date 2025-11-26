import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function GET(req: NextRequest) {
  const role = req.headers.get('user-role');
  const userId = req.headers.get('user-id');

  let query = 'SELECT * FROM orders';
  let params: any[] = [];
  if (role === 'vendedor') {
    query += ' WHERE vendor_id = ?';
    params = [userId];
  }

  const [rows] = await pool.execute(query, params);
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const { clientId, products, total } = await req.json();
  const vendorId = req.headers.get('user-id');

  const [result] = await pool.execute('INSERT INTO orders (vendor_id, client_id, products, total, status) VALUES (?, ?, ?, ?, ?)', [vendorId, clientId, JSON.stringify(products), total, 'pending']);
  const insertId = (result as any).insertId;
  const [rows] = await pool.execute('SELECT * FROM orders WHERE id = ?', [insertId]);
  return NextResponse.json((rows as any[])[0]);
}