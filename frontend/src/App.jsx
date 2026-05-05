import { useState, useEffect } from 'react';
import * as api from './api';
import CartSidebar from './components/CartSidebar';
import CouponInput from './components/CouponInput';
import CheckoutButton from './components/CheckoutButton';

const SESSION_ID = 'demo-session';

export default function App() {
  const [cart, setCart] = useState(null);

  useEffect(() => {
    api.getCart(SESSION_ID)
      .then(async (data) => {
        // Seed a demo item if cart is empty so the sidebar is visible
        if (data.items.length === 0) {
          const seeded = await api.addItem(SESSION_ID, { productId: 'p1', name: 'Wireless Headphones', price: 999, quantity: 1 });
          return seeded;
        }
        return data;
      })
      .then(setCart)
      .catch(() => setCart({ items: [], subtotal: 0, discount: 0, total: 0 }));
  }, []);

  const handleUpdate = (itemId, qty) =>
    api.updateItem(SESSION_ID, itemId, qty).then(setCart);

  const handleRemove = (itemId) =>
    api.removeItem(SESSION_ID, itemId).then(setCart);

  const handleApplyCoupon = (code) =>
    api.applyCoupon(SESSION_ID, code).then(setCart);

  const handleCheckout = () =>
    api.placeOrder(SESSION_ID, 'guest');

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center py-10 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6 space-y-6">
        <h1 className="text-2xl font-bold text-gray-800">🛒 Shopping Cart</h1>
        <CartSidebar cart={cart} onUpdate={handleUpdate} onRemove={handleRemove} />
        <hr className="border-gray-200" />
        <CouponInput onApply={handleApplyCoupon} />
        <CheckoutButton cart={cart} onCheckout={handleCheckout} />
      </div>
    </div>
  );
}
