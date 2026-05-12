import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import * as api from './api';
import Navbar from './components/Navbar';
import ProductList from './pages/ProductList';
import CartPage from './pages/CartPage';
import OrderSuccess from './pages/OrderSuccess';
import OrderList from './pages/OrderList';
import OrderDetail from './pages/OrderDetail';

const SESSION_ID = 'demo-session';

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const refresh = () => {
      api.getCart(SESSION_ID)
        .then(cart => setCartCount(cart.items.reduce((sum, i) => sum + i.quantity, 0)))
        .catch(() => {});
    };
    refresh();
    const interval = setInterval(refresh, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <BrowserRouter>
      <Navbar cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/order-success/:orderId" element={<OrderSuccess />} />
        <Route path="/orders" element={<OrderList />} />
        <Route path="/orders/:orderId" element={<OrderDetail />} />
      </Routes>
    </BrowserRouter>
  );
}
