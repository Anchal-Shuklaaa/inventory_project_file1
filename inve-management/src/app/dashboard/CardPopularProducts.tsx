

"use client";

import { useGetDashboardMetricsQuery } from "@/state/api";
import { ShoppingBag } from "lucide-react";
import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const CardPopularProducts = () => {
  const { data: dashboardMetrics, isLoading } = useGetDashboardMetricsQuery();
  const router = useRouter();

  return (
    <div className="row-span-3 xl:row-span-6 bg-white shadow-md rounded-2xl pb-16">
      {isLoading ? (
        <div className="m-5">Loading...</div>
      ) : (
        <>
          <div className="flex justify-between items-center px-7 pt-5 pb-2">
            <h3 className="text-lg font-semibold text-gray-800">
              Top Picks by Customers
            </h3>
            <button
              onClick={() => router.push("/products")}
              className="text-sm text-blue-600 border border-blue-500 px-3 py-1 rounded-md hover:bg-blue-50 transition"
            >
              View Products
            </button>
          </div>
          <hr />
          <div className="overflow-auto h-full">
            {dashboardMetrics?.popularProducts.map((product, index) => {
              const imageNumber = (index % 3) + 1;
              return (
                <div
                  key={product.productId}
                  className="flex items-center justify-between gap-3 px-5 py-7 border-b"
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src={`/product${imageNumber}.png`}
                      alt={product.name}
                      width={56}
                      height={56}
                      className="rounded-lg w-14 h-14 object-cover"
                    />
                    <div className="flex flex-col justify-between gap-1">
                      <div className="font-bold text-gray-700">
                        {product.name}
                      </div>
                      <div className="flex text-sm items-center">
                        <span className="font-bold text-blue-500 text-xs">
                          ₹{product.price}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs flex items-center">
                    <button className="p-2 rounded-full bg-blue-100 text-blue-600 mr-2">
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                    {product.stockQuantity} Sold
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default CardPopularProducts;




