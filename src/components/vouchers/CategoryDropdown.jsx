import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const CATEGORIES = [
  "Home",
  "Days Out",
  "Attraction",
  "Dining",
  "Accommodation",
  "Shopping",
  "Holiday",
  "Leisure Home",
];

export default function CategoryDropdown({ selectedCategory, onSelectCategory }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Selected Value Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="bg-white rounded-2xl px-6 py-3 font-semibold text-gray-800 text-sm shadow-xs flex items-center justify-between min-w-[170px] hover:bg-gray-50 transition cursor-pointer"
      >
        <span>{selectedCategory || "Home"}</span>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-gray-700 ml-2" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-700 ml-2" />
        )}
      </button>

      {/* Popover Menu */}
      {isOpen && (
        <div className="absolute left-0 top-full mt-1.5 w-52 bg-white rounded-2xl shadow-2xl py-2 z-40 border border-gray-100 flex flex-col">
          {CATEGORIES.map((cat, index) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                onSelectCategory(cat);
                setIsOpen(false);
              }}
              className={`w-full text-left px-5 py-2.5 text-xs font-semibold hover:bg-gray-50 transition cursor-pointer ${
                selectedCategory === cat ? "text-black font-bold" : "text-gray-700"
              } ${index !== CATEGORIES.length - 1 ? "border-b border-gray-100/70" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}