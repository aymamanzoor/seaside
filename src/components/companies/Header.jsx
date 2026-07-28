import React from "react";
import { Plus } from "lucide-react";

export default function Header({ onAddCompany, activeTab = "approved" }) {
  // Normalize string checking to prevent case mismatches
  const isPending = activeTab.toLowerCase().includes("pending");
  const headerTitle = isPending ? "Pending Companies" : "Approved Companies";

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="font-Lato font-medium text-2xl sm:text-3xl text-white underline  underline-offset-4 mb-2">
          {headerTitle}
        </h1>
      </div>

      <button
        type="button"
        onClick={onAddCompany}
        className="flex items-center gap-2 bg-[#FF9838] hover:bg-[#e0832d] text-white font-medium px-5 py-2.5 rounded-2xl shadow-md transition-all active:scale-95 cursor-pointer"
      >
        <span className="bg-white/20 p-1 rounded-full">
          <Plus className="w-4 h-4 text-white" />
        </span>
        Add Company
      </button>
    </div>
  );
}