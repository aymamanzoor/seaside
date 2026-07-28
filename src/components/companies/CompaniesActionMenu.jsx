import React, { useEffect, useRef } from "react";
import { Pencil, Trash2, PlusCircle } from "lucide-react";

export default function CompanyActionMenu({
  isOpen,
  onClose,
  onEdit,
  onDelete,
  onAddLeisureHome,
}) {
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      className="absolute top-10 left-3 sm:left-4 z-50 w-48 rounded-2xl bg-white p-1.5 shadow-2xl border border-gray-100 flex flex-col gap-1 transition-all animate-in fade-in zoom-in-95 duration-150"
    >
      {/* Edit Option */}
      <button
        onClick={() => {
          onEdit?.();
          onClose();
        }}
        className="flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-gray-800 rounded-xl hover:bg-gray-50 transition-colors w-full text-left cursor-pointer"
      >
        <Pencil className="w-4 h-4 text-gray-800 stroke-[2.5]" />
        <span>Edit</span>
      </button>

      {/* Dotted Divider */}
      <div className="border-b border-dashed border-gray-200 my-0.5" />

      {/* Delete Option */}
      <button
        onClick={() => {
          onDelete?.();
          onClose();
        }}
        className="flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-gray-800 rounded-xl hover:bg-gray-50 transition-colors w-full text-left cursor-pointer"
      >
        <Trash2 className="w-4 h-4 text-gray-800 stroke-[2.5]" />
        <span>Delete</span>
      </button>

      {/* Dotted Divider */}
      <div className="border-b border-dashed border-gray-200 my-0.5" />

      {/* Add Leisure Home Option */}
      <button
        onClick={() => {
          onAddLeisureHome?.();
          onClose();
        }}
        className="flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-gray-800 rounded-xl hover:bg-gray-50 transition-colors w-full text-left cursor-pointer"
      >
        <PlusCircle className="w-4 h-4 text-gray-800 stroke-[2.5]" />
        <span>Add Leisure Home</span>
      </button>
    </div>
  );
}