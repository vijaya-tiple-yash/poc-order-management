import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, test, expect, vi } from 'vitest';
import CouponInput from '../components/CouponInput';

describe('CouponInput', () => {
  test('renders input and button', () => {
    render(<CouponInput onApply={vi.fn()} />);
    expect(screen.getByTestId('coupon-input')).toBeInTheDocument();
    expect(screen.getByTestId('apply-coupon-btn')).toBeInTheDocument();
  });

  test('shows success message on valid coupon', async () => {
    const onApply = vi.fn().mockResolvedValue({});
    render(<CouponInput onApply={onApply} />);
    fireEvent.change(screen.getByTestId('coupon-input'), { target: { value: 'SAVE50' } });
    fireEvent.click(screen.getByTestId('apply-coupon-btn'));
    await waitFor(() => expect(screen.getByTestId('coupon-success')).toBeInTheDocument());
  });

  test('shows error message on invalid coupon', async () => {
    const onApply = vi.fn().mockRejectedValue({ response: { data: { message: 'Invalid or unknown coupon' } } });
    render(<CouponInput onApply={onApply} />);
    fireEvent.change(screen.getByTestId('coupon-input'), { target: { value: 'BAD' } });
    fireEvent.click(screen.getByTestId('apply-coupon-btn'));
    await waitFor(() => expect(screen.getByTestId('coupon-error')).toHaveTextContent('Invalid or unknown coupon'));
  });
});
