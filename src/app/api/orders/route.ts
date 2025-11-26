import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function GET(req: NextRequest) {
  const role = req.headers.get('user-role');
  const userId = req.headers.get('user-id');

  let query = 'SELECT * FROM orders';
  if (role === 'vendedor') {
    query += ` WHERE vendor_id = ${userId}`;
  }

  const { rows } = await sql.query(query);
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const { clientId, products, total } = await req.json();
  const vendorId = req.headers.get('user-id');

  const { rows } = await sql`INSERT INTO orders (vendor_id, client_id, products, total, status) VALUES (${vendorId}, ${clientId}, ${JSON.stringify(products)}, ${total}, 'pending') RETURNING *`;
  return NextResponse.json(rows[0]);
}