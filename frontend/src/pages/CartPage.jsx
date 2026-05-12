import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import * as api from '../api';
import CartSidebar from '../components/CartSidebar';
import CouponInput from '../components/CouponInput';
import CheckoutButton from '../components/CheckoutButton';

const SESSION_ID = 'demo-session';

export default function CartPage() {
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.getCart(SESSION_ID)
      .then(setCart)
      .catch(() => setCart({ items: [], subtotal: 0, discount: 0, total: 0 }));
  }, []);

  const handleUpdate = (itemId, qty) =>
    api.updateItem(SESSION_ID, itemId, qty).then(setCart);

  const handleRemove = (itemId) =>
    api.removeItem(SESSION_ID, itemId).then(setCart);

  const handleApplyCoupon = (code) =>
    api.applyCoupon(SESSION_ID, code).then(setCart);

  const handleCheckout = async () => {
    const order = await api.placeOrder(SESSION_ID, 'guest');
    setCart({ items: [], subtotal: 0, discount: 0, total: 0 });
    navigate(`/order-success/${order.orderId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-md p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">🛒 Shopping Cart</h1>
          <Link to="/" className="text-sm text-blue-600 hover:underline">← Continue Shopping</Link>
        </div>
        <CartSidebar cart={cart} onUpdate={handleUpdate} onRemove={handleRemove} />
        <hr className="border-gray-200" />
        <CouponInput onApply={handleApplyCoupon} />
        <CheckoutButton cart={cart} onCheckout={handleCheckout} />
      </div>
    </div>
  );
}
