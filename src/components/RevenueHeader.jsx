// components/RevenueHeader.jsx
import React from "react";
import { Search, SlidersHorizontal } from "lucide-react";

export default function RevenueHeader({
  searchTerm,
  onSearchChange,
  onOpenFilter,
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="inline-block border-b-2 border-white pb-1 text-2xl font-lato font-medium text-white">
        Revenue
      </h1>

      <div className="flex items-center gap-3">
        {/* Search Input */}
        <div className="relative flex items-center">
          <Search
            size={18}
            className="absolute left-3.5 text-gray-500 pointer-events-none"
          />
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-10 w-48 sm:w-64 rounded-full bg-white pl-10 pr-4 text-sm text-gray-800 placeholder-gray-400 outline-none shadow-sm focus:ring-2 focus:ring-white/50 transition-all"
          />
        </div>

        {/* Filter Toggle Button */}
        <button
          type="button"
          onClick={onOpenFilter}
          className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#28C7B9] text-gray-800 shadow-sm transition hover:bg-[#20b2a5]"
        >
          <SlidersHorizontal size={18} />
        </button>
      </div>
    </div>
  );
}