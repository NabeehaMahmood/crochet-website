'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface CustomRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  description: string;
  budget: string;
  status: string;
  createdAt: string;
}

export default function AdminRequests() {
  const router = useRouter();
  const [requests, setRequests] = useState<CustomRequest[]>([]);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    if (!isLoggedIn) {
      router.push('/admin/login');
      return;
    }

    const savedRequests = localStorage.getItem('customRequests');
    if (savedRequests) {
      setRequests(JSON.parse(savedRequests));
    }
  }, [router]);

  const updateRequestStatus = (requestId: string, newStatus: string) => {
    const updated = requests.map(req => 
      req.id === requestId ? { ...req, status: newStatus } : req
    );
    setRequests(updated);
    localStorage.setItem('customRequests', JSON.stringify(updated));
  };

  const deleteRequest = (requestId: string) => {
    if (confirm('Are you sure you want to delete this request?')) {
      const updated = requests.filter(req => req.id !== requestId);
      setRequests(updated);
      localStorage.setItem('customRequests', JSON.stringify(updated));
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <Link href="/admin/dashboard" className="text-2xl font-bold text-primary">
            ← Back to Dashboard
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8">Custom Requests</h2>

        {requests.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-xl text-gray-600">No custom requests yet</p>
          </div>
        ) : (
          <div className="space-y-6">
            {requests.map((request) => (
              <div key={request.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{request.name}</h3>
                    <p className="text-gray-600">{new Date(request.createdAt).toLocaleString()}</p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <select
                      value={request.status}
                      onChange={(e) => updateRequestStatus(request.id, e.target.value)}
                      className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                    <button
                      onClick={() => deleteRequest(request.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="font-semibold mb-2">Contact Info:</h4>
                    <p className="text-sm text-gray-600">{request.email}</p>
                    {request.phone && <p className="text-sm text-gray-600">{request.phone}</p>}
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Budget:</h4>
                    <p className="text-sm text-gray-600 capitalize">{request.budget || 'Not specified'}</p>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-2">Project Description:</h4>
                  <p className="text-gray-700 whitespace-pre-wrap">{request.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
