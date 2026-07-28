import React, { useState, useEffect, useRef } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

export default function FilterModal({
  isOpen,
  onClose,
  onApply,
  initialFilterBy = "Pending",
  initialType = "Active",
}) {
  // Option lists matched directly from your image
  const FILTER_BY_OPTIONS = [
    "Pending",
    "Basic",
    "Standard",
    "Premium",
    "Expired",
  ];

  const TYPE_OPTIONS = ["Active", "Block"];

  // State management
  const [selectedFilterBy, setSelectedFilterBy] = useState(initialFilterBy);
  const [selectedType, setSelectedType] = useState(initialType);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isTypeOpen, setIsTypeOpen] = useState(false);

  // Dynamic Refs to handle click outside popups
  const filterRef = useRef(null);
  const typeRef = useRef(null);

  useEffect(() => {
    // Reset state when opening modal
    if (isOpen) {
      setSelectedFilterBy(initialFilterBy);
      setSelectedType(initialType);
      setIsFilterOpen(false);
      setIsTypeOpen(false);
    }
  }, [isOpen, initialFilterBy, initialType]);

  // Handle click outside dropdown menus
  useEffect(() => {
    function handleClickOutside(event) {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setIsFilterOpen(false);
      }
      if (typeRef.current && !typeRef.current.contains(event.target)) {
        setIsTypeOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!isOpen) return null;

  const handleApply = () => {
    if (onApply) {
      onApply({
        filterBy: selectedFilterBy,
        type: selectedType,
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-xs transition-opacity duration-200">
      {/* Modal Container */}
      <div className="relative w-full max-w-[480px] bg-[#f4f4f4] rounded-3xl p-8 shadow-2xl flex flex-col items-center">
        {/* Title */}
        <h2 className="text-2xl font-bold text-black mb-6 tracking-tight">
          Filter
        </h2>

        {/* Inputs Stack */}
        <div className="w-full space-y-5">
          {/* 1. FILTER BY DROPDOWN */}
          <div className="relative" ref={filterRef}>
            <label className="block text-xs font-bold text-black mb-2 px-1">
              Filter By
            </label>

            {/* Selected Display Trigger */}
            <button
              type="button"
              onClick={() => {
                setIsFilterOpen((prev) => !prev);
                setIsTypeOpen(false);
              }}
              className="w-full bg-white rounded-xl px-4 py-3.5 text-left text-sm font-medium text-gray-700 flex items-center justify-between border border-transparent focus:outline-none cursor-pointer shadow-2xs"
            >
              <span>{selectedFilterBy}</span>
              {isFilterOpen ? (
                <ChevronUp className="w-4 h-4 text-gray-800" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-800" />
              )}
            </button>

            {/* Custom Dropdown Popover */}
            {isFilterOpen && (
              <div className="absolute right-0 top-full -mt-2 z-20 w-36 bg-white rounded-xl shadow-xl border border-gray-100 py-1 flex flex-col text-center">
                {FILTER_BY_OPTIONS.map((option, idx) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setSelectedFilterBy(option);
                      setIsFilterOpen(false);
                    }}
                    className={`py-2 text-xs font-semibold hover:bg-gray-50 transition cursor-pointer ${
                      selectedFilterBy === option
                        ? "text-black font-bold"
                        : "text-gray-600"
                    } ${
                      idx !== FILTER_BY_OPTIONS.length - 1
                        ? "border-b border-gray-100/70"
                        : ""
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 2. TYPE DROPDOWN */}
          <div className="relative" ref={typeRef}>
            <label className="block text-xs font-bold text-black mb-2 px-1">
              Type
            </label>

            {/* Selected Display Trigger */}
            <button
              type="button"
              onClick={() => {
                setIsTypeOpen((prev) => !prev);
                setIsFilterOpen(false);
              }}
              className="w-full bg-white rounded-xl px-4 py-3.5 text-left text-sm font-medium text-gray-700 flex items-center justify-between border border-transparent focus:outline-none cursor-pointer shadow-2xs"
            >
              <span>{selectedType}</span>
              {isTypeOpen ? (
                <ChevronUp className="w-4 h-4 text-gray-800" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-800" />
              )}
            </button>

            {/* Custom Dropdown Popover */}
            {isTypeOpen && (
              <div className="absolute right-0 top-full -mt-2 z-20 w-36 bg-white rounded-xl shadow-xl border border-gray-100 py-1 flex flex-col text-center">
                {TYPE_OPTIONS.map((option, idx) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setSelectedType(option);
                      setIsTypeOpen(false);
                    }}
                    className={`py-2 text-xs font-semibold hover:bg-gray-50 transition cursor-pointer ${
                      selectedType === option
                        ? "text-black font-bold"
                        : "text-gray-600"
                    } ${
                      idx !== TYPE_OPTIONS.length - 1
                        ? "border-b border-gray-100/70"
                        : ""
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Buttons Row */}
        <div className="flex items-center justify-center gap-4 mt-8 w-full">
          <button
            type="button"
            onClick={onClose}
            className="w-36 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-100 transition cursor-pointer shadow-xs border border-gray-100"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="w-36 py-3 rounded-full bg-[#F5DEB3] hover:bg-[#ebd0a3] text-black font-semibold text-sm transition cursor-pointer shadow-xs"
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
}