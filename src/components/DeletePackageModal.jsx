// components/DeletePackageModal.jsx
import React from "react";
import { Trash2 } from "lucide-react";

export default function DeletePackageModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
      <div className="relative w-full max-w-sm rounded-3xl bg-white p-6 pt-10 text-center shadow-2xl transition-all">
        {/* Top Red Trash Badge */}
        <div className="absolute -top-11 left-1/2 flex h-22 w-22 -translate-x-1/2 items-center justify-center rounded-full bg-[#EF4444] border-4 border-white shadow-lg">
          <Trash2 size={36} className="text-white" />
        </div>

        <h3 className="mt-2 text-xl font-bold text-gray-900">Delete Package</h3>
        <p className="mt-2 text-xs font-medium text-gray-500 leading-relaxed">
          Are you sure you want to delete this package?
        </p>

        <div className="my-5 border-b border-dashed border-gray-200" />

        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={onClose}
            className="h-10 w-28 rounded-full border border-gray-300 bg-white text-xs font-semibold text-gray-800 hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-10 w-28 rounded-full bg-[#EF4444] text-xs font-semibold text-white hover:bg-red-600 transition shadow-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}