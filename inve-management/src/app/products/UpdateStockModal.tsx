"use client";
import React, { useState } from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (stock: number) => void;
};

const UpdateStockModal = ({ isOpen, onClose, onUpdate }: Props) => {
  const [stock, setStock] = useState(0);

  const handleSubmit = () => {
    if (stock > 0) {
      onUpdate(stock);
      setStock(0);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-full max-w-sm">
        <h2 className="text-lg font-bold mb-4">Add Stock</h2>
        <input
          type="number"
          min={1}
          value={stock}
          onChange={(e) => setStock(Number(e.target.value))}
          className="border w-full px-3 py-2 rounded mb-4"
          placeholder="Enter stock quantity"
        />
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateStockModal;
