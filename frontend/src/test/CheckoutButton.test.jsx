import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, test, expect, vi } from 'vitest';
import CheckoutButton from '../components/CheckoutButton';

const cartWithItems = { items: [{ itemId: 'i1', productId: 'p1', name: 'Widget', price: 100, quantity: 1 }], subtotal: 100, total: 100 };
const emptyCart = { items: [], subtotal: 0, total: 0 };

describe('CheckoutButton', () => {
  test('is disabled when cart is empty', () => {
    render(<CheckoutButton cart={emptyCart} onCheckout={vi.fn()} />);
    expect(screen.getByTestId('checkout-btn')).toBeDisabled();
  });

  test('calls onCheckout when clicked with non-empty cart', async () => {
    const onCheckout = vi.fn().mockResolvedValue({ orderId: 'ord-123' });
    render(<CheckoutButton cart={cartWithItems} onCheckout={onCheckout} />);
    fireEvent.click(screen.getByTestId('checkout-btn'));
    await waitFor(() => expect(onCheckout).toHaveBeenCalled());
  });

  test('shows order ID on success', async () => {
    const onCheckout = vi.fn().mockResolvedValue({ orderId: 'ord-123' });
    render(<CheckoutButton cart={cartWithItems} onCheckout={onCheckout} />);
    fireEvent.click(screen.getByTestId('checkout-btn'));
    await waitFor(() => expect(screen.getByTestId('order-success')).toHaveTextContent('ord-123'));
  });

  test('shows error on API failure', async () => {
    const onCheckout = vi.fn().mockRejectedValue({ response: { data: { message: 'Cart is empty' } } });
    render(<CheckoutButton cart={cartWithItems} onCheckout={onCheckout} />);
    fireEvent.click(screen.getByTestId('checkout-btn'));
    await waitFor(() => expect(screen.getByTestId('checkout-error')).toHaveTextContent('Cart is empty'));
  });
});
