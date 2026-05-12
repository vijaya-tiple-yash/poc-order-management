import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import * as api from '../api';

export default function OrderDetail() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getOrders()
      .then(orders => {
        const found = orders.find(o => o.orderId === orderId);
        if (!found) throw new Error('Not found');
        setOrder(found);
      })
      .catch(() => setError('Order not found'));
  }, [orderId]);

  if (error) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-400">
      <div className="text-center">
        <p className="text-4xl mb-3">❌</p>
        <p>{error}</p>
        <Link to="/orders" className="mt-4 inline-block text-blue-600 text-sm hover:underline">Back to Orders</Link>
      </div>
    </div>
  );

  if (!order) return <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-400">Loading…</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-lg mx-auto">
        <Link to="/orders" className="text-sm text-blue-600 hover:underline mb-4 inline-block">← Back to Orders</Link>

        <div className="bg-white rounded-2xl shadow-md p-6 space-y-5">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Order Details</h1>
            <p className="font-mono text-xs text-gray-400 mt-1 break-all">{order.orderId}</p>
            <p className="text-sm text-gray-500 mt-1">
              {new Date(order.createdAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>

          <hr className="border-gray-100" />

          <div className="space-y-3">
            {order.items.map(item => (
              <div key={item.itemId} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-400">₹{item.price} × {item.quantity}</p>
                </div>
                <p className="text-sm font-semibold text-gray-800">₹{item.price * item.quantity}</p>
              </div>
            ))}
          </div>

          <hr className="border-gray-100" />

          <div className="space-y-1 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span><span>₹{order.subtotal}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount</span><span>−₹{order.discount}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-gray-800 text-base pt-1 border-t">
              <span>Total</span><span>₹{order.total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
