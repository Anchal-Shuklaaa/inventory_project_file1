

"use client";

import React, { ChangeEvent, FormEvent, useState } from "react";
import { v4 } from "uuid";
import Header from "@/app/(components)/Header";
import {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
} from "@/state/api";
import { X } from "lucide-react";

type ProductFormData = {
  productId: string;
  name: string;
  price: number;
  stockQuantity: number;
  categoryId: string;
  imageUrl?: string;
};

type CreateProductModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (formData: ProductFormData) => void;
};

const CreateProductModal = ({
  isOpen,
  onClose,
  onCreate,
}: CreateProductModalProps) => {
  const [formData, setFormData] = useState<ProductFormData>({
    productId: v4(),
    name: "",
    price: 0,
    stockQuantity: 0,
    categoryId: "",
    imageUrl: "",
  });

  const [imagePreview, setImagePreview] = useState<string>("");
  const [newCategoryName, setNewCategoryName] = useState("");
  const [showNewCategoryInput, setShowNewCategoryInput] = useState(false);

  const { data: categories = [], refetch } = useGetCategoriesQuery();
  const [createCategory] = useCreateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]:
        name === "price" || name === "stockQuantity"
          ? parseFloat(value)
          : value,
    });
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const imageUrl = URL.createObjectURL(file);
    setFormData({ ...formData, imageUrl });
    setImagePreview(imageUrl);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onCreate(formData);
    onClose();
  };

  const handleCreateCategory = async () => {
    if (!newCategoryName.trim()) return;
    try {
      const res = await createCategory({ name: newCategoryName }).unwrap();
      await refetch(); // Refresh category dropdown
      setFormData((prev) => ({ ...prev, categoryId: res.id })); // Auto-select new category
      setNewCategoryName("");
      setShowNewCategoryInput(false);
    } catch (error) {
      console.error("Category creation failed", error);
    }
  };

  const handleDeleteCategory = async (categoryId: string) => {
    if (!confirm("Are you sure you want to delete this category?")) return;
    try {
      await deleteCategory(categoryId).unwrap();
      await refetch(); // Refresh category list
      if (formData.categoryId === categoryId) {
        setFormData((prev) => ({ ...prev, categoryId: "" }));
      }
    } catch (error) {
      console.error("Failed to delete category", error);
    }
  };

  if (!isOpen) return null;

  const labelStyle = "block text-sm font-medium text-gray-700";
  const inputStyle =
    "block w-full mb-2 p-2 border-gray-500 border-2 rounded-md";

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-20">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <Header name="Create New Product" />
        <form onSubmit={handleSubmit} className="mt-5">
          <label className={labelStyle}>Product Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={inputStyle}
            required
          />

          <label className={labelStyle}>Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className={inputStyle}
            required
          />

          <label className={labelStyle}>Stock Quantity</label>
          <input
            type="number"
            name="stockQuantity"
            value={formData.stockQuantity}
            onChange={handleChange}
            className={inputStyle}
            required
          />

          <label className={labelStyle}>Category</label>
<div className="max-h-32 overflow-y-auto border border-gray-300 rounded p-2 mb-2">
  {categories.map((cat) => (
    <div
      key={cat.id}
      className={`flex items-center justify-between px-2 py-1 rounded cursor-pointer transition ${
        formData.categoryId === cat.id ? "bg-blue-100" : "hover:bg-gray-100"
      }`}
      onClick={() => setFormData((prev) => ({ ...prev, categoryId: cat.id }))}
    >
      <span className="text-gray-800">{cat.name}</span>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation(); 
          handleDeleteCategory(cat.id);
        }}
        className="text-red-500 hover:text-red-700"
      >
        <X size={16} />
      </button>
    </div>
  ))}
</div>


          <button
            type="button"
            className="text-blue-500 text-sm underline mb-2"
            onClick={() => setShowNewCategoryInput(!showNewCategoryInput)}
          >
            + Create New Category
          </button>

          {showNewCategoryInput && (
            <div className="mb-2">
              <input
                type="text"
                placeholder="New category name"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                className={inputStyle}
              />
              <button
                type="button"
                onClick={handleCreateCategory}
                className="mt-1 px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Add Category
              </button>
            </div>
          )}

          <label className={labelStyle}>Upload Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="mb-3"
          />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              className="w-32 h-32 object-cover rounded-md mb-2"
            />
          )}

          <button
            type="submit"
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
          >
            Create
          </button>
          <button
            onClick={onClose}
            type="button"
            className="ml-2 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-700"
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateProductModal;















