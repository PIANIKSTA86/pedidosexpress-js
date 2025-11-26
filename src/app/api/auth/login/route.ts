import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { sql } from '@vercel/postgres';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  const { rows } = await sql`SELECT * FROM users WHERE email = ${email}`;
  if (rows.length === 0) {
    return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 401 });
  }

  const user = rows[0];
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return NextResponse.json({ error: 'Contraseña incorrecta' }, { status: 401 });
  }

  const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });

  return NextResponse.json({ token, user: { id: user.id, name: user.name, role: user.role } });
}