
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useGetProductsQuery } from "@/state/api";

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
  image: string;
  price: number;
  quantity: number;
};

const CartPage = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { data: products, isLoading, isError } = useGetProductsQuery("");

  useEffect(() => {
    if (!products) return;

    const stored = localStorage.getItem("product-quantities");
    const quantities = stored ? JSON.parse(stored) : {};

    const items: CartItem[] = products
      .filter((product: Product) => quantities[product.productId] > 0)
      .map((product: Product, index: number) => {
        const imageIndex = (index % 3) + 1;
        return {
          productId: product.productId,
          name: product.name,
          price: product.price,
          image: `/product${imageIndex}.png`, // ensure images exist in /public
          quantity: quantities[product.productId],
        };
      });

    setCartItems(items);
  }, [products]);

  const calculateTotal = (price: number, qty: number) => price * qty;
  const calculateGST = (total: number) => total * 0.18;
  const calculateGrandTotal = (total: number) => total + calculateGST(total);

  if (isLoading) return <div className="p-6">Loading...</div>;
  if (isError) return <div className="p-6 text-red-500">Failed to load products.</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6">🛒 Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item) => {
            const baseTotal = calculateTotal(item.price, item.quantity);
            const gst = calculateGST(baseTotal);
            const totalWithGst = calculateGrandTotal(baseTotal);

            return (
              <div
                key={item.productId}
                className="flex items-center bg-white p-4 rounded shadow justify-between"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  width={60}
                  height={60}
                  className="rounded-lg"
                />
                <div className="ml-4 flex-1">
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className="text-sm text-gray-600">
                    Quantity: {item.quantity} | Price: ${item.price.toFixed(2)}
                  </p>
                  <p className="text-md mt-1">
                    Base: ${baseTotal.toFixed(2)} <br />
                    GST (18%): ${gst.toFixed(2)} <br />
                    <span className="font-semibold">
                      Total (with GST): ${totalWithGst.toFixed(2)}
                    </span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CartPage;















// "use client";

// import React, { useEffect, useState } from "react";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { useGetProductsQuery } from "@/state/api";

// // Types

// type Product = {
//   productId: string;
//   name: string;
//   price: number;
//   stockQuantity: number;
//   rating?: number;
// };

// type CartItem = {
//   productId: string;
//   name: string;
//   image: string;
//   price: number;
//   quantity: number;
// };

// const CartPage = () => {
//   const [cartItems, setCartItems] = useState<CartItem[]>([]);
//   const [isPlacingOrder, setIsPlacingOrder] = useState(false);
//   const router = useRouter();
//   const { data: products, isLoading, isError } = useGetProductsQuery("");

//   useEffect(() => {
//     if (!products) return;

//     const stored = localStorage.getItem("product-quantities");
//     const quantities = stored ? JSON.parse(stored) : {};

//     const items: CartItem[] = products
//       .filter((product: Product) => quantities[product.productId] > 0)
//       .map((product: Product, index: number) => {
//         const imageIndex = (index % 3) + 1;
//         return {
//           productId: product.productId,
//           name: product.name,
//           price: product.price,
//           image: `/product${imageIndex}.png`,
//           quantity: quantities[product.productId],
//         };
//       });

//     setCartItems(items);
//   }, [products]);

//   const calculateTotal = (price: number, qty: number) => price * qty;
//   const calculateGST = (total: number) => total * 0.18;
//   const calculateGrandTotal = (total: number) => total + calculateGST(total);

//   const handlePlaceOrder = async () => {
//     try {
//       setIsPlacingOrder(true);

//       const response = await fetch("http://https://inventory-project-backend-kryx.onrender.com/orders/place", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ items: cartItems }),
//       });

//       const data = await response.json();
//       if (response.ok) {
//         alert("Order placed successfully!");
//         localStorage.removeItem("product-quantities");
//         setCartItems([]);
//         router.push("/expenses");
//       } else {
//         alert(data.message || "Failed to place order");
//       }
//     } catch (error) {
//       alert("Error placing order");
//     } finally {
//       setIsPlacingOrder(false);
//     }
//   };

//   if (isLoading) return <div className="p-6">Loading...</div>;
//   if (isError) return <div className="p-6 text-red-500">Failed to load products.</div>;

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-semibold mb-6">🛒 Cart</h2>

//       {cartItems.length === 0 ? (
//         <p className="text-gray-500">Your cart is empty.</p>
//       ) : (
//         <>
//           <div className="space-y-4">
//             {cartItems.map((item) => {
//               const baseTotal = calculateTotal(item.price, item.quantity);
//               const gst = calculateGST(baseTotal);
//               const totalWithGst = calculateGrandTotal(baseTotal);

//               return (
//                 <div
//                   key={item.productId}
//                   className="flex items-center bg-white p-4 rounded shadow justify-between"
//                 >
//                   <Image
//                     src={item.image}
//                     alt={item.name}
//                     width={60}
//                     height={60}
//                     className="rounded-lg"
//                   />
//                   <div className="ml-4 flex-1">
//                     <h3 className="font-bold text-lg">{item.name}</h3>
//                     <p className="text-sm text-gray-600">
//                       Quantity: {item.quantity} | Price: ₹{item.price.toFixed(2)}
//                     </p>
//                     <p className="text-md mt-1">
//                       Base: ₹{baseTotal.toFixed(2)} <br />
//                       GST (18%): ₹{gst.toFixed(2)} <br />
//                       <span className="font-semibold">
//                         Total (with GST): ₹{totalWithGst.toFixed(2)}
//                       </span>
//                     </p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           <button
//             className="mt-6 bg-green-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-green-600 transition"
//             onClick={handlePlaceOrder}
//             disabled={isPlacingOrder}
//           >
//             {isPlacingOrder ? "Placing Order..." : "Place Order"}
//           </button>
//         </>
//       )}
//     </div>
//   );
// };

// export default CartPage;
