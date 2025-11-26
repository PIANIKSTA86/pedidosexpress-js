'use client';

import { useEffect, useState } from 'react';

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [clients, setClients] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchProducts();
    fetchClients();
    fetchOrders();
  }, []);

  const fetchProducts = async () => {
    const res = await fetch('/api/products', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    setProducts(await res.json());
  };

  const fetchClients = async () => {
    const res = await fetch('/api/clients', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    setClients(await res.json());
  };

  const fetchOrders = async () => {
    const res = await fetch('/api/orders', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    setOrders(await res.json());
  };

  const downloadReport = () => {
    window.open('/api/reports?start=2023-01-01&end=2025-12-31', '_blank');
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl mb-8">Dashboard Admin</h1>
      <button onClick={downloadReport} className="mb-4 p-2 bg-green-500 text-white">Descargar Reporte</button>
      <div className="grid grid-cols-3 gap-4">
        <div>
          <h2>Productos</h2>
          <ul>
            {products.map((p: any) => <li key={p.id}>{p.name} - ${p.price}</li>)}
          </ul>
        </div>
        <div>
          <h2>Clientes</h2>
          <ul>
            {clients.map((c: any) => <li key={c.id}>{c.name}</li>)}
          </ul>
        </div>
        <div>
          <h2>Pedidos</h2>
          <ul>
            {orders.map((o: any) => <li key={o.id}>Total: ${o.total}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}