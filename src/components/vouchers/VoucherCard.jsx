import React, { useState, useRef, useEffect } from "react";
import { LayoutGrid, MapPin, Pencil, Trash2 } from "lucide-react";

export default function VoucherCard({ voucher, onSelect, onEdit, onDelete }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCardClick = () => {
    if (onSelect) {
      onSelect(voucher);
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className="bg-white rounded-2xl p-2 shadow-xs border border-white/40 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 w-full cursor-pointer select-none relative"
    >
      {/* Image Container */}
      <div className="relative rounded-xl overflow-hidden h-36 w-full bg-gray-100 shrink-0">
        <img
          src={voucher.imageUrl}
          alt={voucher.companyName}
          className="w-full h-full object-cover"
        />

        {/* Brand Logo */}
        {voucher.brandLogoText && (
          <div className="absolute top-2 left-2 bg-[#1A3052] text-white text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center justify-center shadow-xs">
            {voucher.brandLogoText}
          </div>
        )}

        {/* Action Button & Popover */}
        <div className="absolute top-2 right-2" ref={menuRef}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation(); // Stops card click
              setIsMenuOpen((prev) => !prev);
            }}
            className="bg-white/90 backdrop-blur-xs p-1 rounded-full hover:bg-white text-gray-800 transition cursor-pointer shadow-xs active:scale-90 flex items-center justify-center"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 top-full mt-1.5 w-28 bg-white rounded-xl shadow-xl py-1 z-30 border border-gray-100 flex flex-col">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMenuOpen(false);
                  if (onEdit) onEdit(voucher);
                }}
                className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-gray-800 hover:bg-gray-50 transition cursor-pointer border-b border-gray-100/70"
              >
                <Pencil className="w-3 h-3 text-gray-700" />
                <span>Edit</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMenuOpen(false);
                  if (onDelete) onDelete(voucher);
                }}
                className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-gray-800 hover:bg-gray-50 transition cursor-pointer"
              >
                <Trash2 className="w-3 h-3 text-gray-700" />
                <span>Delete</span>
              </button>
            </div>
          )}
        </div>

        {/* Plan Pill */}
        <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-xs text-white text-[8px] px-2 py-0.5 rounded-full font-medium">
          {voucher.plan}
        </div>

        {/* Discount Tag */}
        <div className="absolute bottom-2 right-2 bg-[#F5C443] text-black text-[9px] font-bold px-2.5 py-0.5 rounded-full shadow-xs">
          {voucher.discountTag}
        </div>
      </div>

      {/* Details Section */}
      <div className="mt-2 px-1 pb-1 flex flex-col">
        <h3 className="font-bold text-gray-900 text-xs truncate">
          {voucher.companyName}
        </h3>

        <div className="flex items-center text-gray-400 text-[9px] mt-0.5 truncate">
          <MapPin className="w-2.5 h-2.5 mr-0.5 shrink-0" />
          <span className="truncate">{voucher.address}</span>
        </div>

        <p className="text-gray-400 text-[9px] font-medium truncate mt-0.5">
          URL:{" "}
          <span className="text-[#2A75D3] underline">{voucher.url}</span>
        </p>
      </div>
    </div>
  );
}