import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';
import * as XLSX from 'xlsx';

export async function GET(req: NextRequest) {
  const role = req.headers.get('user-role');
  if (role !== 'admin') {
    return NextResponse.json({ error: 'No autorizado' }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const startDate = searchParams.get('start') || '2023-01-01';
  const endDate = searchParams.get('end') || new Date().toISOString().split('T')[0];

  const [rows] = await pool.execute('SELECT * FROM orders WHERE created_at >= ? AND created_at <= ?', [startDate, endDate]);

  // Generar Excel
  const ws = XLSX.utils.json_to_sheet(rows as any[]);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Reportes');
  const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });

  return new NextResponse(buffer, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': 'attachment; filename=reportes.xlsx',
    },
  });
}