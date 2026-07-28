import React from "react";
import VoucherCard from "./VoucherCard";
import { Mail, Phone, MapPin } from "lucide-react";

// Example Voucher Assets
import voucher1 from "../../assets/vcard1.png";
import voucher2 from "../../assets/vcard2.png";
import voucher3 from "../../assets/vcard3.png";

const VOUCHERS_DATA = [
  {
    id: 1,
    title: "The Walt Disney Company",
    address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
    url: "http://www.zoomit.com",
    plan: "Basic Plan",
    badge: "Up to 50% off",
    imageUrl: voucher1,
  },
  {
    id: 2,
    title: "The Walt Disney Company",
    address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
    url: "http://www.zoomit.com",
    plan: "Standard Plan",
    badge: "Off web price",
    imageUrl: voucher2,
  },
  {
    id: 3,
    title: "The Walt Disney Company",
    address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
    url: "http://www.zoomit.com",
    plan: "Premium Plan",
    badge: "Off web price",
    imageUrl: voucher3,
  },
];

export default function CompanyDetail({ company, onBack }) {
  return (
    <div className="w-full flex-1 flex flex-col min-h-0 overflow-hidden animate-in fade-in duration-200">
      {/* Page Heading */}
      <div className="flex items-center justify-between mb-2 shrink-0">
        <div>
          <h1 className="text-xl sm:text-2xl font-medium font-Lato text-white 
          tracking-wide underline">
            Company Detail
          </h1>
          
        </div>

        <button
          onClick={onBack}
          className="text-xs font-semibold bg-white/20 hover:bg-white/30 text-white px-4 py-1.5 rounded-full backdrop-blur-xs transition cursor-pointer"
        >
          ← Back to List
        </button>
      </div>

      {/* Main Container Card */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-xl flex-1 flex flex-col justify-between overflow-hidden min-h-0">
        {/* Top & Content Wrapper */}
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {/* Header Info Block */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 pb-3 border-b border-gray-100 shrink-0">
            {/* Left Profile Info */}
            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                <img
                  src={company?.imageUrl || voucher1}
                  alt={company?.name}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover shadow-sm"
                />
                
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
                    {company?.name || "Saneisha Na..."}
                  </h2>
                  <span className="bg-[#3CD2C4] text-white text-[9px] font-semibold px-2 py-0.5 rounded-full">
                    Renewal Due
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-0.5 text-[11px] text-gray-400 font-medium">
                  <span className="flex items-center gap-1">
                    <Mail className="w-3 h-3" />
                    {company?.email || "nesmithjadesia99@gmail.com"}
                  </span>
                  <span className="flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    1 (800) 453-4703
                  </span>
                </div>

                <div className="flex items-center gap-1 text-[11px] text-gray-400 font-medium mt-0.5">
                  <MapPin className="w-3 h-3" />
                  4140 Parker Rd. Allentown, New Mexico 31134
                </div>
              </div>
            </div>

            {/* Right Plan Badge */}
            <div className="bg-[#FF9838] text-white rounded-2xl py-2 px-4 flex items-center justify-between gap-4 min-w-[200px] shadow-sm shrink-0">
              <div className="text-[9px] opacity-90 space-y-0.5">
                <p>Start date : 10/08/2024</p>
                <p>End Date : 10/09/2024</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-xs">Basic Plan</p>
                <p className="text-[9px] opacity-80 uppercase tracking-wider">Monthly</p>
              </div>
            </div>
          </div>

          {/* Vouchers Grid Section */}
          <div className="my-2 flex-1 flex flex-col min-h-0 overflow-hidden">
            <h3 className="text-sm font-bold text-gray-900 mb-1.5 shrink-0">Vouchers</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 flex-1 min-h-0 overflow-hidden">
              {VOUCHERS_DATA.map((voucher) => (
                <VoucherCard key={voucher.id} voucher={voucher} />
              ))}
            </div>
          </div>
        </div>

        {/* Approval Action Buttons strictly pinned to bottom inside white card */}
        <div className="flex items-center justify-center gap-4 pt-2 border-t border-gray-100 shrink-0">
          <button className="bg-[#EBFCEB] hover:bg-[#d8f9d8] text-[#42B342] border border-[#B1EAB1] font-semibold text-xs px-8 py-1.5 rounded-full transition cursor-pointer active:scale-95">
            Approve
          </button>
          <button className="bg-[#FFF0F0] hover:bg-[#ffe0e0] text-[#FF5A5A] border border-[#FFC2C2] font-semibold text-xs px-8 py-1.5 rounded-full transition cursor-pointer active:scale-95">
            Disapproved
          </button>
        </div>
      </div>
    </div>
  );
}