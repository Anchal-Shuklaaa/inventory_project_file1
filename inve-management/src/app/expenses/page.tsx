

"use client";

import { useMemo, useState } from "react";
import Header from "@/app/(components)/Header";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import { useGetSalesSummaryQuery, useGetProductsQuery } from "@/state/api";

const filterOptions = ["Today", "This Week", "This Month"];

const ExpensesPage = () => {
  const { data: sales = [], isLoading, error } = useGetSalesSummaryQuery();
  const { data: products = [] } = useGetProductsQuery();

  const [selectedFilter, setSelectedFilter] = useState("Today");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = useMemo(() => {
    const unique = new Set(
      products
        .map((p) => {
          if (typeof p.category === "string") return p.category;
          if (typeof p.category === "object" && p.category?.name)
            return p.category.name;
          return "";
        })
        .filter(Boolean)
    );
    return ["All", ...Array.from(unique)];
  }, [products]);

  const filteredSales = useMemo(() => {
    const now = new Date();
    return sales.filter((sale) => {
      const saleDate = new Date(sale.date);
      if (selectedFilter === "Today") {
        return saleDate.toDateString() === now.toDateString();
      }
      if (selectedFilter === "This Week") {
        const start = new Date(now);
        start.setDate(now.getDate() - now.getDay());
        const end = new Date(start);
        end.setDate(start.getDate() + 6);
        return saleDate >= start && saleDate <= end;
      }
      if (selectedFilter === "This Month") {
        return (
          saleDate.getFullYear() === now.getFullYear() &&
          saleDate.getMonth() === now.getMonth()
        );
      }
      return true;
    });
  }, [sales, selectedFilter]);

  const filteredByCategory = useMemo(() => {
    return selectedCategory === "All"
      ? filteredSales
      : filteredSales.filter((sale) => {
          const product = products.find((p) => p.name === sale.productName);
          const category =
            typeof product?.category === "string"
              ? product?.category
              : product?.category?.name;
          return category === selectedCategory;
        });
  }, [filteredSales, selectedCategory, products]);

  const aggregated = useMemo(() => {
    const productMap: Record<
      string,
      {
        name: string;
        quantity: number;
        totalAmount: number;
        color: string;
      }
    > = {};
    const colors = ["#000000", "#34d0ff", "#b91c1c", "#9400D3"];
    filteredByCategory.forEach((sale) => {
      const product = products.find((p) => p.name === sale.productName);
      const price = sale.price ?? product?.price ?? 0;
      if (!productMap[sale.productName]) {
        productMap[sale.productName] = {
          name: sale.productName,
          quantity: 0,
          totalAmount: 0,
          color: colors[Object.keys(productMap).length % colors.length],
        };
      }
      productMap[sale.productName].quantity += sale.quantity;
      productMap[sale.productName].totalAmount += sale.quantity * price;
    });
    return Object.values(productMap);
  }, [filteredByCategory, products]);

  const mergedData = useMemo(() => {
    const data = aggregated
      .map((item) => {
        const product = products.find((p) => p.name === item.name);
        const stock = product?.stockQuantity ?? 0;
        const remaining = stock - item.quantity;

        return {
          product: item.name,
          totalStock: stock === 0 ? "Out of Stock" : stock,
          quantity: item.quantity,
          remaining: remaining <= 0 ? "--" : remaining,
          total: item.totalAmount,
        };
      })
      .filter((item) =>
        item.product.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const sorted = [...data].sort((a, b) => b.quantity - a.quantity);
    return sorted.map((item, index) => ({
      ...item,
      rank: index + 1,
    }));
  }, [aggregated, products, searchTerm]);

  const renderTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const { name, quantity, totalAmount } = payload[0].payload;
      return (
        <div className="bg-white border shadow p-2 text-sm rounded">
          <p className="font-semibold">{name}</p>
          <p>Units Sold: {quantity}</p>
          <p>Total: ₹{totalAmount}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div>
      <Header name="Sales" />
      <p className="text-sm text-gray-500 mb-4">
        Track product-wise sales with filters.
      </p>

      {/* Filter & Category & Search */}
      <div className="mb-6 flex flex-col md:flex-row justify-between gap-4 items-start md:items-center">
        <div className="flex gap-3 flex-wrap">
          <select
            className="border rounded px-4 py-2 bg-white"
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value)}
          >
            {filterOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>

          <select
            className="border rounded px-4 py-2 bg-white"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <input
          type="text"
          placeholder="Search product..."
          className="border rounded px-4 py-2 w-full md:w-64"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        {isLoading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-600">Error loading sales data.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  data={aggregated}
                  dataKey="quantity"
                  nameKey="name"
                  outerRadius={130}
                  label
                >
                  {aggregated.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={renderTooltip} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>

            <div>
              <h2 className="text-xl font-semibold mb-4">Sales Table</h2>
              <div className="w-full overflow-x-auto">
                <table className="w-full text-sm text-left border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                  <thead className="bg-gray-100 text-gray-700 text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-4 py-3">Rank</th>
                      <th className="px-4 py-3">Product</th>
                      <th className="px-4 py-3">Total Stock</th>
                      <th className="px-4 py-3">Quantity Sold</th>
                      <th className="px-4 py-3">Remaining Stock</th>
                      <th className="px-4 py-3">Total (Rs)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mergedData.map((row, idx) => (
                      <tr
                        key={idx}
                        className="border-t hover:bg-gray-50 transition-colors duration-200"
                      >
                        <td className="px-4 py-3 font-bold text-blue-600">
                          #{row.rank}
                        </td>
                        <td className="px-4 py-3 font-medium text-gray-900">
                          {row.product}
                        </td>
                        <td className="px-4 py-3">
                          {row.totalStock === "Out of Stock" ? (
                            <span className="text-red-600 font-semibold">
                              Out of Stock
                            </span>
                          ) : (
                            <span className="text-gray-800">
                              {row.totalStock}
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3">{row.quantity}</td>
                        <td className="px-4 py-3">
                          {row.remaining === "--" ? (
                            <span className="text-gray-400 font-medium">
                              --
                            </span>
                          ) : (
                            <span className="text-green-600 font-medium">
                              {row.remaining}
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 font-semibold text-gray-900">
                          ₹{row.total.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpensesPage;
