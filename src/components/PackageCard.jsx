// components/PackageCard.jsx
import React from "react";
import { Pencil, Trash2 } from "lucide-react";

export default function PackageCard({
  pkg,
  isOptionsActive,
  onToggleOptions,
  onOpenEdit,
  onOpenDelete,
}) {
  return (
    <div className="relative flex flex-col justify-start rounded-3xl bg-white p-6 pt-20 shadow-lg">
      {/* Floating Badge */}
      <div className="absolute -top-9 left-1/2 w-[70%] -translate-x-1/2 rounded-2xl bg-[#FE9D33] px-3 py-3 text-center text-white shadow-md">
        <h3 className="text-base font-medium tracking-wide">{pkg.title}</h3>
        <div className="my-0.5 text-xl font-bold leading-tight">{pkg.price}</div>
        <p className="text-[11px] font-semibold">{pkg.billingCycle}</p>
        <p className="text-[8px] opacity-80">{pkg.contract}</p>
      </div>

      {/* Action Button Icon */}
      <button
        type="button"
        onClick={() => onToggleOptions(pkg.id)}
        className="absolute right-4 top-4 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition"
      >
        <div className="grid grid-cols-2 gap-[3px]">
          <span className="h-1.5 w-1.5 rounded-full bg-gray-500"></span>
          <span className="h-1.5 w-1.5 rounded-full bg-gray-500"></span>
          <span className="h-1.5 w-1.5 rounded-full bg-gray-500"></span>
          <span className="h-1.5 w-1.5 rounded-full bg-gray-500"></span>
        </div>
      </button>

      {/* Edit & Delete Menu */}
      {isOptionsActive && (
        <div className="absolute right-3 top-12 z-20 flex flex-col rounded-2xl border border-gray-100 bg-white py-1.5 shadow-xl transition-all">
          <button
            type="button"
            onClick={() => onOpenEdit(pkg)}
            className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
          >
            <Pencil size={13} className="text-gray-600" />
            <span>Edit</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenDelete(pkg.id)}
            className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
          >
            <Trash2 size={13} className="text-gray-600" />
            <span>Delete</span>
          </button>
        </div>
      )}

      {/* Features List */}
      <ul className="space-y-3">
        {pkg.features.map((feature, idx) => (
          <li
            key={idx}
            className="flex items-center gap-3 text-xs font-medium text-gray-600"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gray-800"></span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}