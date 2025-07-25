

'use client';

import { useEffect, useState } from 'react';
import { useGetProductsQuery } from '@/state/api';

type Product = {
  productId: string;
  name: string;
  price: number;
  stockQuantity: number;
  rating?: number;
};

type CartItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
};

const PlaceOrderPage = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const { data: products } = useGetProductsQuery('');

  useEffect(() => {
    if (!products) return;
    const stored = localStorage.getItem('product-quantities');
    const quantities = stored ? JSON.parse(stored) : {};

    const items: CartItem[] = products
      .filter((p: Product) => quantities[p.productId] > 0)
      .map((p: Product) => ({
        productId: p.productId,
        name: p.name,
        price: p.price,
        quantity: quantities[p.productId],
      }));

    setCartItems(items);
  }, [products]);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = subtotal * 0.18;
  const total = subtotal + gst;

  const handlePlaceOrder = () => {
    if (!address.trim()) {
      alert('Please enter a delivery address.');
      return;
    }
    alert(`Order placed with ${paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}`);
    // Add real order logic here (API call)
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 p-6 w-full max-w-6xl mx-auto">
      {/* Left Column */}
      <div className="lg:w-2/3 space-y-6">
        <div>
          <h1 className="text-2xl font-semibold mb-2">📦 Place Your Order</h1>
          <label className="block text-sm font-medium mb-1">Delivery Address</label>
          <textarea
            rows={4}
            placeholder="Enter your address..."
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Payment Method</label>
          <div className="space-x-4 text-sm">
            <label>
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />{' '}
              Cash on Delivery
            </label>
            <label>
              <input
                type="radio"
                name="payment"
                value="online"
                checked={paymentMethod === 'online'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />{' '}
              Online Payment
            </label>
          </div>
        </div>
      </div>

      {/* Right Column: Order Summary */}
      <div className="lg:w-1/3 bg-white border rounded-lg p-4 shadow-md h-fit">
        <h2 className="text-lg font-semibold mb-4">🧾 Order Summary</h2>
        <div className="text-sm space-y-2 mb-4">
          {cartItems.map((item) => (
            <div key={item.productId} className="flex justify-between">
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>₹{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="flex justify-between pt-2 border-t">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>GST (18%)</span>
            <span>₹{gst.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-semibold text-orange-600 border-t pt-2">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
        </div>
        <button
          onClick={handlePlaceOrder}
          className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition font-medium"
        >
          Confirm & Place Order
        </button>
      </div>
    </div>
  );
};

export default PlaceOrderPage;
