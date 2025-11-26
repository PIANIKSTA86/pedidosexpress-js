'use client';

import { useEffect, useState } from 'react';

export default function VendorDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [clientName, setClientName] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<{ id: string; quantity: number }[]>([]);

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  const fetchProducts = async () => {
    const res = await fetch('/api/products');
    setProducts(await res.json());
  };

  const fetchOrders = async () => {
    const res = await fetch('/api/orders', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    setOrders(await res.json());
  };

  const createClient = async () => {
    await fetch('/api/clients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: clientName, contact: '' }),
    });
    setClientName('');
  };

  const createOrder = async () => {
    const total = selectedProducts.reduce((sum, p) => sum + (products.find((pr: any) => pr.id === p.id)?.price || 0) * p.quantity, 0);
    await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ clientId: 1, products: selectedProducts, total }),
    });
    fetchOrders();
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl mb-8">Dashboard Vendedor</h1>
      <div className="mb-8">
        <h2>Crear Cliente</h2>
        <input
          type="text"
          placeholder="Nombre del cliente"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          className="p-2 border mr-2"
        />
        <button onClick={createClient} className="p-2 bg-blue-500 text-white">Crear</button>
      </div>
      <div className="mb-8">
        <h2>Productos Disponibles</h2>
        <ul>
          {products.map((p: any) => (
            <li key={p.id}>
              {p.name} - ${p.price} (Stock: {p.stock})
              <input
                type="number"
                placeholder="Cantidad"
                onChange={(e) => {
                  const qty = parseInt(e.target.value);
                  setSelectedProducts(prev => [...prev.filter(sp => sp.id !== p.id), { id: p.id, quantity: qty }]);
                }}
                className="ml-2 p-1 border w-20"
              />
            </li>
          ))}
        </ul>
        <button onClick={createOrder} className="mt-4 p-2 bg-green-500 text-white">Crear Pedido</button>
      </div>
      <div>
        <h2>Mis Pedidos</h2>
        <ul>
          {orders.map((o: any) => <li key={o.id}>Total: ${o.total} - Estado: {o.status}</li>)}
        </ul>
      </div>
    </div>
  );
}