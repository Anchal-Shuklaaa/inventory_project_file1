

"use client";

import { useAppSelector, useAppDispatch } from "@/app/redux";
import { setIsCartOpen } from "@/state/globalSlice";
import { removeFromCart } from "@/state/cartSlice";
import { X } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const CartDrawer = () => {
  const isCartOpen = useAppSelector((state) => state.global.isCartOpen);
  const cartItems = useAppSelector((state) => state.cart.items);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const getGST = (amount: number) => amount * 0.18;

  const handleRemoveItem = (productId: string) => {
    dispatch(removeFromCart(productId));
    const stored = localStorage.getItem("product-quantities");
    const parsed = stored ? JSON.parse(stored) : {};
    delete parsed[productId];
    localStorage.setItem("product-quantities", JSON.stringify(parsed));
  };

  const handlePlaceOrder = async () => {
    try {
      const orderItems = cartItems.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
      }));

      const res = await fetch("http://https://inventory-project-backend-kryx.onrender.com/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ items: orderItems }),
      });

      if (res.ok) {
        alert("✅ Order placed successfully!");
        cartItems.forEach((item) => dispatch(removeFromCart(item.productId)));
        localStorage.removeItem("product-quantities");
        dispatch(setIsCartOpen(false));
      } else {
        alert("❌ Failed to place order. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("🚨 Something went wrong.");
    }
  };

  return (
    <div
      className={`transition-all duration-300 ease-in-out h-full bg-white shadow-2xl z-50 fixed top-0 right-0 ${
        isCartOpen ? "w-[360px] opacity-100" : "w-0 opacity-0"
      } overflow-hidden border-l`}
    >
      {/* Header */}
      <div className="p-4 flex justify-between items-center border-b shadow-sm bg-white sticky top-0 z-10">
        <h2 className="text-xl font-bold text-gray-800 tracking-tight">🛒 Your Cart</h2>
        <button onClick={() => dispatch(setIsCartOpen(false))}>
          <X className="text-gray-600 hover:text-red-500 transition duration-200" />
        </button>
      </div>

      {/* Cart Items */}
      <div className="p-4 space-y-4 overflow-y-auto h-[calc(100vh-160px)]">
        {cartItems.length === 0 ? (
          <p className="text-gray-500 text-center mt-10">Your cart is empty.</p>
        ) : (
          cartItems.map((item, index) => {
            const imageIndex = (index % 3) + 1;
            const baseTotal = item.price * item.quantity;
            const gst = getGST(baseTotal);
            const totalWithGST = baseTotal + gst;

            return (
              <div
                key={item.productId}
                className="border rounded-xl p-4 bg-white shadow-md hover:shadow-lg transition-transform transform hover:scale-[1.02] duration-200"
              >
                <div className="flex items-center gap-4">
                  <Image
                    src={`/product${imageIndex}.png`}
                    alt={item.name}
                    width={60}
                    height={60}
                    className="rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm text-gray-800">{item.name}</h3>
                    <p className="text-xs text-gray-500">
                      Qty: {item.quantity} × ₹{item.price.toFixed(2)}
                    </p>
                  </div>
                  <button
                    onClick={() => handleRemoveItem(item.productId)}
                    className="text-gray-400 hover:text-red-500 transition"
                    title="Remove"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="mt-3 text-sm bg-gray-100 rounded-md p-3 space-y-1 shadow-inner">
                  <div className="flex justify-between text-gray-600">
                    <span>Base</span>
                    <span>₹{baseTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>GST (18%)</span>
                    <span>₹{gst.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-gray-800 border-t pt-2 mt-2">
                    <span>Total</span>
                    <span>₹{totalWithGST.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer with Place Order Button */}
      {cartItems.length > 0 && (
        <div className="p-4 border-t shadow-inner bg-white sticky bottom-0">
          <button
            onClick={handlePlaceOrder}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition duration-300 transform hover:scale-105 shadow-lg"
          >
            Place Order
          </button>
        </div>
      )}
    </div>
  );
};

export default CartDrawer;
