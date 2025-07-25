

"use client";

import {
  useCreateProductMutation,
  useDeleteProductMutation,
  useGetProductsQuery,
  useUpdateProductStockMutation,
  useGetCategoriesQuery,
} from "@/state/api";
import { PlusCircleIcon, SearchIcon, TrashIcon } from "lucide-react";
import { useEffect, useState } from "react";
import Header from "@/app/(components)/Header";
import CreateProductModal from "./CreateProductModal";
import UpdateStockModal from "./UpdateStockModal";
import Image from "next/image";
import { useAppDispatch } from "@/app/redux";
import { addToCart } from "@/state/cartSlice";
import { setIsCartOpen } from "@/state/globalSlice";

const WhatsAppForm = ({ productName }: { productName: string }) => {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(`Hi, I want to know when "${productName}" will be restocked.`);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const sendMessage = async () => {
    setSending(true);
    try {
      const res = await fetch("/api/whatsapp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to: phone, message }),
      });

      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setPhone("");
        setMessage(`Hi, I want to know when "${productName}" will be restocked.`);
      } else {
        alert("Failed to send message");
      }
    } catch (err) {
      alert("Error sending message");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mt-3 p-3 bg-green-50 border border-green-300 rounded text-sm w-full">
      <input
        type="text"
        placeholder="Phone with country code (e.g. +91...)"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="mb-2 p-1 w-full border rounded"
      />
      <textarea
        rows={2}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="mb-2 p-1 w-full border rounded"
      />
      <button
        onClick={sendMessage}
        disabled={sending}
        className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 w-full"
      >
        {sending ? "Sending..." : "Send WhatsApp Message"}
      </button>
      {success && <p className="text-green-600 mt-1">Message sent!</p>}
    </div>
  );
};

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});
  const [clickedButtons, setClickedButtons] = useState<{ [key: string]: "plus" | "minus" | null }>({});
  const [stockFilter, setStockFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isStockModalOpen, setIsStockModalOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [showWhatsAppForm, setShowWhatsAppForm] = useState<{ [key: string]: boolean }>({});

  const dispatch = useAppDispatch();

  const { data: products, isLoading, isError, refetch } = useGetProductsQuery(searchTerm);
  const { data: categories = [] } = useGetCategoriesQuery();

  const [createProduct] = useCreateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();
  const [updateProductStock] = useUpdateProductStockMutation();

  useEffect(() => {
    const stored = localStorage.getItem("product-quantities");
    if (stored) setQuantities(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem("product-quantities", JSON.stringify(quantities));
    refetch();
  }, [quantities, refetch]);

  const handleCreateProduct = async (productData: any) => {
    await createProduct(productData);
    refetch();
  };

  const handleDeleteProduct = async (productId: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(productId);
      refetch();
    }
  };

  const handleIncrement = (productId: string, stock: number, product: any) => {
    const prevQty = quantities[productId] || 0;
    const newQty = prevQty + 1;
    if (newQty > stock) return;

    const updated = { ...quantities, [productId]: newQty };
    setQuantities(updated);

    dispatch(
      addToCart({
        productId,
        name: product.name,
        price: product.price,
        quantity: 1,
        stockQuantity: stock,
      })
    );
    dispatch(setIsCartOpen(true));
    setClickedButtons((prev) => ({ ...prev, [productId]: "plus" }));
  };

  const handleDecrement = (productId: string, product: any) => {
    const prevQty = quantities[productId] || 0;
    const newQty = Math.max(prevQty - 1, 0);

    const updated = { ...quantities, [productId]: newQty };
    setQuantities(updated);

    dispatch(
      addToCart({
        productId,
        name: product.name,
        price: product.price,
        quantity: -1,
        stockQuantity: product.stockQuantity,
      })
    );

    setClickedButtons((prev) => ({ ...prev, [productId]: "minus" }));
  };

  const openStockModal = (productId: string) => {
    setSelectedProductId(productId);
    setIsStockModalOpen(true);
  };

  const handleStockUpdate = async (stockToAdd: number) => {
    if (!products || !selectedProductId) return;
    const product = products.find((p) => p.productId === selectedProductId);
    if (!product) return;

    const updatedStock = product.stockQuantity + stockToAdd;
    await updateProductStock({ productId: selectedProductId, stockQuantity: updatedStock });

    refetch();
    setSelectedProductId(null);
  };

  if (isLoading) return <div className="py-4">Loading...</div>;
  if (isError || !products) return <div className="text-center text-red-500 py-4">Failed to fetch products</div>;

  return (
    <div className="mx-auto pb-5 w-full min-h-screen overflow-auto">
      {/* Search and Filters */}
      <div className="mb-6">
        <div className="flex items-center border-2 border-gray-200 rounded">
          <SearchIcon className="w-5 h-5 text-gray-500 m-2" />
          <input
            className="w-full py-2 px-4 rounded bg-white"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <Header name="Products" />
        <div className="flex items-center gap-4">
          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            className="py-2 px-4 border border-gray-300 rounded bg-white text-gray-700"
          >
            <option value="all">All Stock</option>
            <option value="in">In Stock</option>
            <option value="out">Out of Stock</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="py-2 px-4 border border-gray-300 rounded bg-white text-gray-700"
          >
            <option value="all">All Categories</option>
            {categories.map((cat: any) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          <button
            className="flex items-center bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => setIsModalOpen(true)}
          >
            <PlusCircleIcon className="w-5 h-5 mr-2" />
            Create Product
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {products
          .filter((product) => {
            const cartQty = quantities[product.productId] || 0;
            const remainingStock = product.stockQuantity - cartQty;
            if (stockFilter === "in" && remainingStock <= 0) return false;
            if (stockFilter === "out" && remainingStock > 0) return false;
            if (categoryFilter !== "all" && product.category?.name !== categoryFilter) return false;
            return true;
          })
          .map((product, index) => {
            const imageIndex = (index % 3) + 1;
            const quantity = quantities[product.productId] || 0;
            const totalCost = (quantity * product.price).toFixed(2);
            const stock = product.stockQuantity;
            const remainingStock = stock - quantity;
            const isOutOfStock = remainingStock <= 0;
            const isFormVisible = showWhatsAppForm[product.productId];

            return (
              <div
                key={product.productId}
                className="relative border shadow rounded-md p-4 transition duration-300 hover:shadow-lg"
              >
                {isOutOfStock && (
                  <div className="absolute top-3 right-3 bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full border border-red-300 shadow-sm">
                    Out of Stock
                  </div>
                )}

                <div className="flex flex-col items-center">
                  <Image
                    src={product.imageUrl || `/product${imageIndex}.png`}
                    alt={product.name}
                    width={150}
                    height={150}
                    className="mb-3 rounded-2xl w-36 h-36 object-cover"
                  />

                  <h3 className="text-lg font-semibold text-center">{product.name}</h3>
                  <p className="text-gray-800">₹{product.price.toFixed(2)}</p>
                  <p className="text-sm text-gray-500">{product.category?.name}</p>

                  <div className="text-sm text-gray-600 mt-1">Stock: {remainingStock}</div>

                  <div className="flex items-center justify-center gap-2 mt-4">
                    <button
                      onClick={() => handleDecrement(product.productId, product)}
                      className={`w-9 h-9 text-xl rounded-md transition-colors duration-200 ${
                        clickedButtons[product.productId] === "minus"
                          ? "bg-red-500 text-white hover:bg-red-600"
                          : "bg-gray-200 text-black hover:bg-gray-300"
                      }`}
                    >
                      –
                    </button>
                    <span className="w-8 text-center text-base font-medium">{quantity}</span>
                    <button
                      onClick={() => handleIncrement(product.productId, stock, product)}
                      disabled={isOutOfStock}
                      className={`w-9 h-9 text-xl rounded-md transition-colors duration-200 ${
                        clickedButtons[product.productId] === "plus"
                          ? "bg-green-600 text-white hover:bg-green-700"
                          : "bg-gray-200 text-black hover:bg-gray-300"
                      } ${isOutOfStock ? "opacity-50 cursor-not-allowed" : ""}`}
                    >
                      +
                    </button>
                  </div>

                  {quantity > 0 && (
                    <p className="mt-2 text-sm">
                      Total: <span className="font-semibold">₹{totalCost}</span>
                    </p>
                  )}

                  <div className="mt-4 flex items-center justify-center gap-3">
                    <button
                      onClick={() => openStockModal(product.productId)}
                      className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                    >
                      Add Stock
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.productId)}
                      className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                    >
                      <TrashIcon className="w-4 h-4 inline mr-1" /> Delete
                    </button>
                  </div>

                  {isOutOfStock && (
                    <>
                      <button
                        onClick={() =>
                          setShowWhatsAppForm((prev) => ({
                            ...prev,
                            [product.productId]: !prev[product.productId],
                          }))
                        }
                        className="mt-3 text-sm text-green-700 underline"
                      >
                        Contact on WhatsApp
                      </button>
                      {isFormVisible && <WhatsAppForm productName={product.name} />}
                    </>
                  )}
                </div>
              </div>
            );
          })}
      </div>

      <CreateProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateProduct}
      />
      <UpdateStockModal
        isOpen={isStockModalOpen}
        onClose={() => setIsStockModalOpen(false)}
        onUpdate={handleStockUpdate}
      />
    </div>
  );
};

export default Products;



