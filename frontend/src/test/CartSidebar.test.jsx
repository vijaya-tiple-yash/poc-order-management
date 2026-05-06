import { render, screen, fireEvent } from '@testing-library/react';
import { describe, test, expect, vi } from 'vitest';
import CartSidebar from '../components/CartSidebar';

const mockCart = {
  items: [
    { itemId: 'i1', productId: 'p1', name: 'Widget', price: 100, quantity: 2 },
  ],
  subtotal: 200,
  discount: 0,
  total: 200,
};

describe('CartSidebar', () => {
  test('renders empty state when cart is empty', () => {
    render(<CartSidebar cart={{ items: [], subtotal: 0, discount: 0, total: 0 }} onUpdate={vi.fn()} onRemove={vi.fn()} />);
    expect(screen.getByTestId('empty-cart')).toBeInTheDocument();
  });

  test('renders items list', () => {
    render(<CartSidebar cart={mockCart} onUpdate={vi.fn()} onRemove={vi.fn()} />);
    expect(screen.getByText('Widget')).toBeInTheDocument();
  });

  test('renders subtotal', () => {
    render(<CartSidebar cart={mockCart} onUpdate={vi.fn()} onRemove={vi.fn()} />);
    expect(screen.getByTestId('subtotal')).toHaveTextContent('200');
  });

  test('+ button calls onUpdate with incremented quantity', () => {
    const onUpdate = vi.fn();
    render(<CartSidebar cart={mockCart} onUpdate={onUpdate} onRemove={vi.fn()} />);
    fireEvent.click(screen.getByText('+'));
    expect(onUpdate).toHaveBeenCalledWith('i1', 3);
  });

  test('- button calls onUpdate with decremented quantity', () => {
    const onUpdate = vi.fn();
    const cart = { ...mockCart, items: [{ ...mockCart.items[0], quantity: 3 }] };
    render(<CartSidebar cart={cart} onUpdate={onUpdate} onRemove={vi.fn()} />);
    fireEvent.click(screen.getByText('−'));
    expect(onUpdate).toHaveBeenCalledWith('i1', 2);
  });

  test('Remove button calls onRemove', () => {
    const onRemove = vi.fn();
    render(<CartSidebar cart={mockCart} onUpdate={vi.fn()} onRemove={onRemove} />);
    fireEvent.click(screen.getByText('Remove'));
    expect(onRemove).toHaveBeenCalledWith('i1');
  });
});
