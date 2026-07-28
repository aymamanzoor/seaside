import React, { useState } from "react";
import { LayoutGrid } from "lucide-react";
import CompanyActionMenu from "./CompaniesActionMenu";

export default function CompanyCard({ company, onSelect }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isApproved = company.status === "Approved";

  const handleCardClick = () => {
    if (onSelect) {
      onSelect(company);
    }
  };

  return (
    <div
      onClick={handleCardClick}
      /* Added h-[220px] and shrink-0 to guarantee strict height across tab switches */
      className="bg-white rounded-2xl p-2 shadow-sm border border-white/40 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 w-full h-[220px] shrink-0 relative cursor-pointer select-none"
    >
      {/* Image Container: Replaced aspect ratio with fixed height (h-36) */}
      <div className="relative rounded-xl overflow-hidden h-36 w-full bg-gray-100 shrink-0">
        <img
          src={company.imageUrl}
          alt={company.name}
          className="w-full h-full object-cover"
        />

        {/* Status Tag */}
        <div
          className={`absolute top-2 left-2 px-2 py-0.5 rounded-full border text-[9px] font-bold ${
            isApproved
              ? "bg-[#E6F8CB] text-[#71B02B] border-[#C3EC8F]"
              : "bg-[#FFE8E8] text-[#F87171] border-[#FFC2C2]"
          }`}
        >
          {company.status}
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen((prev) => !prev);
          }}
          className="absolute top-2 right-2 bg-white/90 backdrop-blur-xs p-1 rounded-full hover:bg-white text-gray-700 transition cursor-pointer shadow-xs active:scale-90"
        >
          <LayoutGrid className="w-3 h-3" />
        </button>

        {/* Plan Pill */}
        <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-xs text-white text-[9px] px-2 py-0.5 rounded-full font-medium tracking-tight">
          {company.plan}
        </div>
      </div>

      {/* Action Menu Component */}
      <CompanyActionMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onEdit={() => console.log("Edit:", company.id)}
        onDelete={() => console.log("Delete:", company.id)}
        onAddLeisureHome={() => console.log("Add Leisure Home:", company.id)}
      />

      {/* Text Info */}
      <div className="mt-1 px-1 pb-0.5 shrink-0">
        <h3 className="font-bold text-gray-900 text-xs truncate">{company.name}</h3>
        <p className="text-gray-400 text-[10px] font-medium truncate mt-0.5">
          {company.email}
        </p>
      </div>
    </div>
  );
}