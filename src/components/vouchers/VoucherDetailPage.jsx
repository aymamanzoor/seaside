import React from "react";
import Navbar from "../Navbar"; // Corrected path to Navbar
import { MapPin, Calendar, Star, ArrowLeft } from "lucide-react";
import cinemaBannerImg from "../../assets/voucherdetail.png"; // Corrected path to assets

export default function VoucherDetailPage({ voucher, onBack, onApprove, onReject }) {
  // Fallback default details in case no voucher prop is passed
  const details = voucher || {
    companyName: "Cineplex Cinema",
    brandLogoText: "ODEON",
    date: "08/20/2024",
    address: "6391 Elgin St. Celina, Delaware 10299",
    rating: 4.5,
    plan: "Basic Plan",
    discountTag: "Discounted\nTickets",
    title: "Tides of Joy: A Beach Day Escape",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
    url: "http://www.zoomit.com",
    imageUrl: cinemaBannerImg,
  };

  return (
    <div className="min-h-screen bg-[#3CD2C4] flex flex-col pb-8">
      {/* Top Navbar */}
      <Navbar />

      {/* Page Content Container */}
      <main className="max-w-[1280px] w-full mx-auto mt-4 px-4 lg:px-8 flex-1 flex flex-col">
        {/* Header Title & Back Button */}
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-Lato font-medium underline text-white tracking-tight">
              Voucher Detail
            </h1>
           
          </div>

          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white text-xs font-semibold px-4 py-2 rounded-full transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Vouchers
            </button>
          )}
        </div>

        {/* Main Card Container */}
        <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-xl flex-1 flex flex-col justify-between">
          <div>
            {/* Top Bar: Brand, Title, Meta info & Rating */}
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-4">
                {/* Brand Logo Avatar */}
                <div className="w-14 h-14 rounded-full bg-[#1B2B5A] flex items-center justify-center text-white font-black text-xs tracking-wider shrink-0 shadow-md">
                  {details.brandLogoText || "ODEON"}
                </div>

                {/* Company Name & Meta info */}
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight">
                    {details.companyName}
                  </h2>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-gray-400 mt-1">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{details.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{details.address}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rating Badge */}
              <div className="bg-[#FDE8BD] text-gray-900 px-3 py-1 rounded-full flex items-center gap-1.5 text-xs font-bold shadow-2xs shrink-0">
                <Star className="w-3.5 h-3.5 fill-gray-900 text-gray-900" />
                <span>{details.rating || 4.5}</span>
              </div>
            </div>

            {/* Hero Banner Image Box */}
            <div className="relative w-full h-[360px] md:h-[420px] rounded-[28px] overflow-hidden mb-6 shadow-md">
              <img
                src={details.imageUrl}
                alt={details.title}
                className="w-full h-full object-cover"
              />

              {/* Top-Right Tag: Plan Badge */}
              <div className="absolute top-5 right-5 bg-[#3B090F]/85 text-white text-xs font-semibold px-5 py-2 rounded-full backdrop-blur-xs shadow-md">
                {details.plan || "Basic Plan"}
              </div>

              {/* Bottom-Right Tag: Discount Tag */}
              <div className="absolute bottom-6 right-6 bg-[#FFB82E] text-gray-900 font-bold text-xs md:text-sm px-6 py-3 rounded-2xl shadow-lg leading-tight text-center whitespace-pre-line">
                {details.discountTag || "Discounted\nTickets"}
              </div>

              {/* Carousel Indicators (Dots) */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/50" />
              </div>
            </div>

            {/* Text Content */}
            <div className="space-y-2 max-w-4xl">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                {details.title}
              </h3>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                {details.description}
              </p>
              <div className="pt-2 text-sm font-semibold text-gray-400 flex items-center gap-2">
                <span>URL:</span>
                <a
                  href={details.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#008BBF] hover:underline"
                >
                  {details.url}
                </a>
              </div>
            </div>
          </div>

          {/* Action Buttons: Approve / Reject */}
          <div className="flex items-center justify-center gap-6 mt-8 pt-4">
            <button
              type="button"
              onClick={() => onApprove && onApprove(details)}
              className="w-40 md:w-48 py-3 rounded-full border border-[#78E2A0] bg-[#E8F8EE] text-[#299852] font-semibold text-sm hover:bg-[#d5f3df] transition cursor-pointer shadow-xs active:scale-95 text-center"
            >
              Approve
            </button>
            <button
              type="button"
              onClick={() => onReject && onReject(details)}
              className="w-40 md:w-48 py-3 rounded-full border border-[#FFB2B2] bg-[#FFEAEA] text-[#D94848] font-semibold text-sm hover:bg-[#ffd7d7] transition cursor-pointer shadow-xs active:scale-95 text-center"
            >
              Reject
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}