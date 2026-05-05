export default function CartSidebar({ cart, onUpdate, onRemove }) {
  if (!cart) {
    return <div className="text-center text-gray-400 py-8 text-sm">Loading cart…</div>;
  }
  if (cart.items.length === 0) {
    return (
      <div data-testid="empty-cart" className="text-center text-gray-400 py-8">
        <p className="text-4xl mb-2">🛍️</p>
        <p className="text-sm">Your cart is empty</p>
      </div>
    );
  }
  return (
    <div data-testid="cart-sidebar" className="space-y-3">
      {cart.items.map(item => (
        <div key={item.itemId} data-testid={`cart-item-${item.itemId}`}
          className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
          <span className="text-sm font-medium text-gray-700 flex-1">{item.name}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onUpdate(item.itemId, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="w-7 h-7 rounded-full bg-gray-200 text-gray-600 font-bold hover:bg-gray-300 disabled:opacity-30 disabled:cursor-not-allowed"
            >−</button>
            <span data-testid={`qty-${item.itemId}`} className="w-5 text-center text-sm font-semibold">
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdate(item.itemId, item.quantity + 1)}
              className="w-7 h-7 rounded-full bg-gray-200 text-gray-600 font-bold hover:bg-gray-300"
            >+</button>
          </div>
          <span className="text-sm font-semibold text-gray-800 w-16 text-right">
            ₹{item.price * item.quantity}
          </span>
          <button
            onClick={() => onRemove(item.itemId)}
            className="ml-3 text-red-400 hover:text-red-600 text-xs"
          >Remove</button>
        </div>
      ))}

      <div className="pt-2 space-y-1 text-sm text-gray-600">
        <div data-testid="subtotal" className="flex justify-between">
          <span>Subtotal</span><span>₹{cart.subtotal}</span>
        </div>
        {cart.discount > 0 && (
          <div data-testid="discount" className="flex justify-between text-green-600">
            <span>Discount</span><span>−₹{cart.discount}</span>
          </div>
        )}
        <div data-testid="total" className="flex justify-between font-bold text-gray-800 text-base border-t pt-2">
          <span>Total</span><span>₹{cart.total}</span>
        </div>
      </div>
    </div>
  );
}
