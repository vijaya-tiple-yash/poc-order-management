import { useParams, Link } from 'react-router-dom';

export default function OrderSuccess() {
  const { orderId } = useParams();
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-md p-8 max-w-sm w-full text-center space-y-4">
        <div className="text-5xl">✅</div>
        <h1 className="text-2xl font-bold text-gray-800">Order Placed!</h1>
        <p className="text-sm text-gray-500">Order ID</p>
        <p className="font-mono text-xs bg-gray-100 rounded-lg px-3 py-2 break-all text-gray-700">{orderId}</p>
        <Link to={`/orders/${orderId}`} className="block w-full py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
          View Order Details
        </Link>
        <Link to="/" className="block w-full py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors">
          Back to Shop
        </Link>
      </div>
    </div>
  );
}
