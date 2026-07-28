import React from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import CategoryDropdown from "./CategoryDropdown";

export default function VoucherToolbar({
  activeTab,
  setActiveTab,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  onOpenFilterModal,
  pendingCount = 3,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
      {/* Left Section: Tabs + Category Select */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Approved / Pending Tabs */}
        <div className="bg-white p-1.5 rounded-[18px] flex items-center shadow-xs">
          <button
            type="button"
            onClick={() => setActiveTab("approved")}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "approved"
                ? "bg-[#EFEFEF] text-gray-900"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Approved Vouchers
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("pending")}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "pending"
                ? "bg-[#EFEFEF] text-gray-900"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <span>Pending Vouchers</span>
            <span className="bg-[#FF6B6B] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold leading-none">
              {pendingCount}
            </span>
          </button>
        </div>

        {/* Custom Category Dropdown Component */}
        <CategoryDropdown
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </div>

      {/* Right Section: Search & Filter Trigger */}
      <div className="flex items-center bg-white p-1.5 pl-4 rounded-[18px] shadow-xs border border-transparent focus-within:border-[#3DDED0] transition-all min-w-[260px]">
        <Search className="w-4 h-4 text-gray-800 mr-2 shrink-0" />
        <input
          type="text"
          placeholder="Searching..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full text-xs font-medium outline-none text-gray-800 placeholder-gray-400 bg-transparent"
        />
        <button
          type="button"
          onClick={onOpenFilterModal}
          className="bg-[#3DDED0] p-2.5 rounded-xl text-gray-900 hover:bg-[#34cbbb] transition-colors ml-2 cursor-pointer shrink-0"
        >
          <SlidersHorizontal className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
}