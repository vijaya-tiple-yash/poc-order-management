import { useState } from 'react';

export default function CheckoutButton({ cart, onCheckout }) {
  const [orderId, setOrderId] = useState(null);
  const [error, setError] = useState(null);

  const isEmpty = !cart || cart.items.length === 0;

  const handleClick = async () => {
    setError(null); setOrderId(null);
    try {
      const order = await onCheckout();
      setOrderId(order.orderId);
    } catch (e) {
      setError(e.response?.data?.message || 'Checkout failed');
    }
  };

  return (
    <div className="space-y-3">
      <button
        data-testid="checkout-btn"
        onClick={handleClick}
        disabled={isEmpty}
        className="w-full py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Place Order
      </button>
      {orderId && (
        <div data-testid="order-success" className="bg-green-50 border border-green-200 rounded-xl p-3 text-sm text-green-700">
          ✓ Order placed! <span className="font-mono font-semibold">{orderId}</span>
        </div>
      )}
      {error && (
        <div data-testid="checkout-error" className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-600">
          {error}
        </div>
      )}
    </div>
  );
}
