import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ cartCount }) {
  const { pathname } = useLocation();

  const linkClass = (path) =>
    `text-sm font-medium transition-colors ${pathname === path ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'}`;

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-gray-800">🛍️ Shop</Link>
        <div className="flex items-center gap-6">
          <Link to="/" className={linkClass('/')}>Products</Link>
          <Link to="/orders" className={linkClass('/orders')}>Orders</Link>
          <Link to="/cart" className="relative">
            <span className="text-2xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
