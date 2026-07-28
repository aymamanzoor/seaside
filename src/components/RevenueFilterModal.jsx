// components/RevenueFilterModal.jsx
import React from "react";

export default function RevenueFilterModal({
  isOpen,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onApply,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-xs p-4">
      <div className="w-full max-w-md rounded-3xl bg-[#F4F4F4] p-8 shadow-2xl transition-all">
        <h2 className="mb-6 text-center text-2xl font-semibold text-black">
          Filter
        </h2>

        <form onSubmit={onApply} className="space-y-5">
          {/* Start Date */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-900">
              Start date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => onStartDateChange(e.target.value)}
              className="h-12 w-full rounded-xl bg-white px-4 text-sm text-gray-700 outline-none shadow-xs focus:ring-2 focus:ring-[#FE9D33]"
            />
          </div>

          {/* End Date */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-900">
              End Date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => onEndDateChange(e.target.value)}
              className="h-12 w-full rounded-xl bg-white px-4 text-sm text-gray-700 outline-none shadow-xs focus:ring-2 focus:ring-[#FE9D33]"
            />
          </div>

          {/* Buttons */}
          <div className="mt-8 flex items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="h-11 w-32 rounded-full border border-gray-200 bg-white text-sm font-medium text-black shadow-xs hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-11 w-32 rounded-full bg-[#F5D7A1] text-sm font-medium text-black shadow-xs hover:bg-[#ebd097] transition"
            >
              Apply
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}