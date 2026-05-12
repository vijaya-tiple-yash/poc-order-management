import { useState, useEffect } from 'react';
import * as api from '../api';

const SESSION_ID = 'demo-session';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(null);

  useEffect(() => {
    api.getProducts().then(setProducts);
    loadCart();
  }, []);

  const loadCart = () => {
    api.getCart(SESSION_ID)
      .then(setCart)
      .catch(() => setCart({ items: [] }));
  };

  const getCartQuantity = (productId) => {
    if (!cart) return 0;
    const item = cart.items.find(i => i.productId === productId);
    return item ? item.quantity : 0;
  };

  const handleUpdateQuantity = async (product, newQty) => {
    if (newQty < 1 || newQty > 10) return;
    
    const currentQty = getCartQuantity(product.productId);
    
    if (currentQty === 0) {
      // Add new item
      await api.addItem(SESSION_ID, { ...product, quantity: newQty });
    } else {
      // Update existing item
      const item = cart.items.find(i => i.productId === product.productId);
      await api.updateItem(SESSION_ID, item.itemId, newQty);
    }
    
    loadCart();
  };

  const increment = (product) => {
    const current = getCartQuantity(product.productId);
    handleUpdateQuantity(product, current + 1);
  };

  const decrement = (product) => {
    const current = getCartQuantity(product.productId);
    if (current > 1) {
      handleUpdateQuantity(product, current - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Products</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map(product => {
            const qty = getCartQuantity(product.productId);
            const inCart = qty > 0;
            
            return (
              <div key={product.productId} className="bg-white rounded-xl shadow-sm p-5 flex flex-col gap-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-lg">{product.name}</h3>
                  <p className="text-2xl font-bold text-gray-900 mt-1">₹{product.price}</p>
                  {inCart && (
                    <span className="inline-block mt-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                      {qty} in cart
                    </span>
                  )}
                </div>
                
                {inCart ? (
                  <div className="flex items-center gap-2 justify-center">
                    <button
                      onClick={() => decrement(product)}
                      disabled={qty <= 1}
                      className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 font-bold hover:bg-gray-300 disabled:opacity-30 disabled:cursor-not-allowed"
                    >−</button>
                    <span className="w-8 text-center font-semibold text-gray-800">{qty}</span>
                    <button
                      onClick={() => increment(product)}
                      disabled={qty >= 10}
                      className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 font-bold hover:bg-gray-300 disabled:opacity-30 disabled:cursor-not-allowed"
                    >+</button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleUpdateQuantity(product, 1)}
                    className="w-full py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
