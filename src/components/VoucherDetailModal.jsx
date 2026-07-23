import React, { useState } from "react";

export default function VoucherDetailModal({ voucher, onClose, onApprove, onReject }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!voucher) return null;

  // Use array of images if available, otherwise default to voucher image
  const displayImages = voucher.images || [voucher.image];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[2rem] p-6 lg:p-8 shadow-2xl w-full max-w-4xl relative flex flex-col gap-5 border border-white/60 max-h-[90vh] overflow-y-auto scrollbar-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-5 text-gray-400 hover:text-gray-600 font-bold text-lg cursor-pointer z-10"
        >
          ✕
        </button>

        {/* Header Row: Company Badge, Info & Rating */}
        <div className="flex items-center justify-between pr-8">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 bg-[#1A2B4C] rounded-full flex items-center justify-center shrink-0 shadow-sm">
              <span className="text-white text-[11px] font-black tracking-tighter">
                ODEON
              </span>
            </div>

            <div className="flex flex-col">
              <h2 className="font-bold text-gray-900 text-lg leading-tight">
                {voucher.companyName || voucher.title}
              </h2>
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mt-1">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {voucher.date || "08/20/2024"}
                </span>

                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {voucher.address}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-[#F5EAD4] text-gray-800 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-xs">
            <span>★</span>
            <span>{voucher.rating || "4.5"}</span>
          </div>
        </div>

        {/* Hero Image Container */}
        <div className="relative w-full h-[300px] sm:h-[380px] rounded-[1.8rem] overflow-hidden bg-gray-100 shadow-xs shrink-0">
          <img
            src={displayImages[activeImageIndex]}
            alt={voucher.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-xs text-white text-xs font-medium px-5 py-2 rounded-full shadow-md">
            {voucher.plan}
          </div>

          <div className="absolute bottom-6 right-6 bg-[#FE9D33] text-gray-900 font-bold text-xs sm:text-sm px-6 py-3 rounded-2xl shadow-md text-center max-w-[180px] leading-snug">
            {voucher.discount}
          </div>

          {displayImages.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {displayImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                    activeImageIndex === idx ? "bg-[#3B82F6] w-3 h-3" : "bg-white/70"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Details Content */}
        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-gray-900 text-lg sm:text-xl">
            {voucher.detailTitle || "Tides of Joy: A Beach Day Escape"}
          </h3>

          <p className="text-gray-400 text-sm leading-relaxed">
            {voucher.description ||
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore."}
          </p>

          <div className="flex items-center gap-1.5 text-sm mt-1 font-medium text-gray-400">
            <span>URL:</span>
            <a
              href={voucher.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3B82F6] hover:underline"
            >
              {voucher.url}
            </a>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-6 mt-2 pt-2">
          <button
            onClick={() => {
              if (onApprove) onApprove(voucher);
              onClose();
            }}
            className="bg-[#E6F9EE] hover:bg-[#d2f3df] text-[#22C55E] border border-[#22C55E]/40 font-semibold px-10 py-2.5 rounded-full text-sm transition-all shadow-xs cursor-pointer min-w-[140px] text-center"
          >
            Approve
          </button>

          <button
            onClick={() => {
              if (onReject) onReject(voucher);
              onClose();
            }}
            className="bg-[#FFEBEB] hover:bg-[#ffd7d7] text-[#EF4444] border border-[#EF4444]/40 font-semibold px-10 py-2.5 rounded-full text-sm transition-all shadow-xs cursor-pointer min-w-[140px] text-center"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}