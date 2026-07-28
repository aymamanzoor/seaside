import React from "react";
import { LayoutGrid } from "lucide-react";

export default function VoucherCard({ voucher }) {
  return (
    <div className="bg-[#F6F7F9] rounded-2xl p-2.5 shadow-sm border border-gray-100 flex flex-col justify-between">
      {/* Voucher Image & Overlays */}
      <div className="relative rounded-xl overflow-hidden h-36 sm:h-40 w-full">
        <img
          src={voucher.imageUrl}
          alt={voucher.title}
          className="w-full h-full object-cover"
        />

        {/* Brand/Logo Tag Top-Left */}
        <div className="absolute top-2.5 left-2.5 bg-[#1B3050] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs tracking-wider">
          ODEON
        </div>

        {/* Grid Icon Top-Right */}
        <button className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-xs p-1 rounded-full hover:bg-white text-gray-700 transition cursor-pointer shadow-xs">
          <LayoutGrid className="w-3 h-3" />
        </button>

        {/* Plan Tag Bottom-Left */}
        <div className="absolute bottom-2.5 left-2.5 bg-black/60 backdrop-blur-xs text-white text-[9px] px-2.5 py-0.5 rounded-full font-medium">
          {voucher.plan}
        </div>

        {/* Discount Badge Bottom-Right */}
        <div className="absolute bottom-2.5 right-2.5 bg-[#FFB800] text-black font-bold text-[10px] px-2.5 py-0.5 rounded-full shadow-xs">
          {voucher.badge}
        </div>
      </div>

      {/* Details Area */}
      <div className="mt-2 px-1">
        <h4 className="font-bold text-gray-900 text-xs sm:text-sm truncate">
          {voucher.title}
        </h4>
        <p className="text-gray-400 text-[10px] sm:text-[11px] truncate mt-0.5">
          📍 {voucher.address}
        </p>
        <p className="text-gray-400 text-[10px] sm:text-[11px] truncate mt-0.5">
          URL:{" "}
          <a
            href={voucher.url}
            target="_blank"
            rel="noreferrer"
            className="text-[#33D3C4] underline font-medium hover:text-[#28b3a5]"
          >
            {voucher.url}
          </a>
        </p>
      </div>
    </div>
  );
}