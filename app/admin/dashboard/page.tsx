'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    // Check if admin is logged in
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    if (!isLoggedIn) {
      router.push('/admin/login');
      return;
    }

    // Load data
    const savedProducts = localStorage.getItem('products');
    const savedOrders = localStorage.getItem('orders');
    const savedRequests = localStorage.getItem('customRequests');

    if (savedProducts) setProducts(JSON.parse(savedProducts));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
    if (savedRequests) setRequests(JSON.parse(savedRequests));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">Fury Crochet Admin</h1>
          <button onClick={handleLogout} className="text-red-600 hover:text-red-800 font-semibold">
            Logout
          </button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8">Dashboard</h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Products</h3>
            <p className="text-4xl font-bold text-primary">{products.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Orders</h3>
            <p className="text-4xl font-bold text-primary">{orders.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">Custom Requests</h3>
            <p className="text-4xl font-bold text-primary">{requests.length}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/admin/products" className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition text-center">
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-xl font-bold text-primary mb-2">Manage Products</h3>
            <p className="text-gray-600">Add, edit, or remove products</p>
          </Link>

          <Link href="/admin/orders" className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition text-center">
            <div className="text-5xl mb-4">🛍️</div>
            <h3 className="text-xl font-bold text-primary mb-2">View Orders</h3>
            <p className="text-gray-600">See all customer orders</p>
          </Link>

          <Link href="/admin/requests" className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition text-center">
            <div className="text-5xl mb-4">✉️</div>
            <h3 className="text-xl font-bold text-primary mb-2">Custom Requests</h3>
            <p className="text-gray-600">Review custom order requests</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
