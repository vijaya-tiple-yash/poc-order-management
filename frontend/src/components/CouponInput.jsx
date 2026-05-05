import { useState } from 'react';

export default function CouponInput({ onApply }) {
  const [code, setCode] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleApply = async () => {
    setMessage(null); setError(null);
    try {
      await onApply(code);
      setMessage(`Coupon "${code}" applied!`);
    } catch (e) {
      setError(e.response?.data?.message || 'Failed to apply coupon');
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <input
          data-testid="coupon-input"
          value={code}
          onChange={e => setCode(e.target.value.toUpperCase())}
          placeholder="Enter coupon code"
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          data-testid="apply-coupon-btn"
          onClick={handleApply}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >Apply</button>
      </div>
      {message && (
        <p data-testid="coupon-success" className="text-green-600 text-xs font-medium">✓ {message}</p>
      )}
      {error && (
        <p data-testid="coupon-error" className="text-red-500 text-xs">{error}</p>
      )}
    </div>
  );
}
