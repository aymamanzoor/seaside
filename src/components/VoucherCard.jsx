import React from "react";

export default function VoucherCard({ voucher, onClick }) {
  return (
    <div
      onClick={() => onClick(voucher)}
      className="bg-white rounded-[1.8rem] p-2.5 shadow-sm border border-white/60 flex flex-col justify-between w-full transition-transform hover:-translate-y-1 cursor-pointer"
    >
      {/* Card Image Container */}
      <div className="relative h-40 w-full rounded-[1.3rem] overflow-hidden bg-gray-100 mb-3">
        <img
          src={voucher.image}
          alt={voucher.title}
          className="w-full h-full object-cover"
        />

        {/* Top-Left ODEON Logo */}
        <div className="absolute top-2.5 left-2.5 w-7 h-7 bg-[#1A2B4C] rounded-full flex items-center justify-center shadow-md">
          <span className="text-white text-[8px] font-black tracking-tighter">
            ODEON
          </span>
        </div>

        {/* Top-Right Options Icon */}
        <button 
          onClick={(e) => {
            e.stopPropagation(); // Prevents opening detail modal when clicking action dots
          }}
          className="absolute top-2.5 right-2.5 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer hover:bg-gray-50"
        >
          <svg className="w-3 h-3 text-gray-800" viewBox="0 0 16 16" fill="currentColor">
            <circle cx="5" cy="5" r="1.2" />
            <circle cx="11" cy="5" r="1.2" />
            <circle cx="5" cy="11" r="1.2" />
            <circle cx="11" cy="11" r="1.2" />
          </svg>
        </button>

        {/* Bottom-Left Plan Badge */}
        <span className="absolute bottom-2.5 left-2.5 bg-black/70 backdrop-blur-xs text-white text-[9px] font-medium px-2.5 py-0.5 rounded-full">
          {voucher.plan}
        </span>

        {/* Bottom-Right Discount Badge */}
        <span className="absolute bottom-2.5 right-2.5 bg-[#FF8D28] text-black text-[9px] font-bold px-2.5 py-0.5 rounded-full shadow-xs">
          {voucher.discount}
        </span>
      </div>

      {/* Card Info Section */}
      <div className="px-1.5 pb-1 flex flex-col gap-1">
        <h3 className="font-bold text-gray-900 text-xs tracking-tight truncate">
          {voucher.title}
        </h3>

        {/* Location Row */}
        <div className="flex items-center gap-1 text-[10px] text-gray-400">
          <svg className="w-3 h-3 shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="truncate">{voucher.address}</span>
        </div>

        {/* URL Row */}
        <div className="flex items-center gap-1 text-[10px] text-gray-400">
          <span>URL:</span>
          <a
            href={voucher.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-[#3B82F6] hover:underline truncate"
          >
            {voucher.url}
          </a>
        </div>
      </div>
    </div>
  );
}