import React, { useState } from "react";
import Navbar from "../components/Navbar";

// Asset Imports 
import vcard1 from "../assets/vcard1.png";
import vcard2 from "../assets/vcard2.png";
import vcard3 from "../assets/vcard3.png";

const categories = [
  "Home",
  "Days Out",
  "Attraction",
  "Dining",
  "Accommodation",
  "Shopping",
  "Holiday",
  "Leisure Home",
];

export default function Vouchers() {
  const [activeTab, setActiveTab] = useState("approved");
  const [selectedCategory, setSelectedCategory] = useState("Home");
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Detail View State
  const [selectedVoucher, setSelectedVoucher] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Add Voucher Modal & Form States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    location: "4140 Parker Rd. Allentown, New....",
    date: "",
    url: "",
    from: "",
    to: "",
    offer: "",
    description: "",
    companyImage: null,
    companyImagePreview: null,
    voucherImage: null,
    voucherImagePreview: null,
  });

  // Vouchers Data State
  const [vouchersData, setVouchersData] = useState([
    {
      id: 1,
      title: "The Walt Disney Company",
      companyName: "Cineplex Cenima",
      detailTitle: "Tides of Joy: A Beach Day Escape",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
      address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
      detailAddress: "6391 Elgin St. Celina, Delaware 10299",
      date: "08/20/2024",
      rating: "4.5",
      url: "http://www.zoomit.com",
      status: "Approved",
      plan: "Basic Plan",
      discount: "Discounted Tickets",
      category: "Home",
      image: vcard1,
      images: [vcard1, vcard2],
    },
    {
      id: 2,
      title: "The Walt Disney Company",
      companyName: "Cineplex Cenima",
      detailTitle: "Tides of Joy: A Beach Day Escape",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
      address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
      detailAddress: "6391 Elgin St. Celina, Delaware 10299",
      date: "08/20/2024",
      rating: "4.5",
      url: "http://www.zoomit.com",
      status: "Approved",
      plan: "Standard Plan",
      discount: "Off web price",
      category: "Home",
      image: vcard2,
      images: [vcard2, vcard3],
    },
    {
      id: 3,
      title: "The Walt Disney Company",
      companyName: "Cineplex Cenima",
      detailTitle: "Tides of Joy: A Beach Day Escape",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
      address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
      detailAddress: "6391 Elgin St. Celina, Delaware 10299",
      date: "08/20/2024",
      rating: "4.5",
      url: "http://www.zoomit.com",
      status: "Approved",
      plan: "Premium Plan",
      discount: "Off web price",
      category: "Home",
      image: vcard3,
      images: [vcard3, vcard1],
    },
    {
      id: 4,
      title: "The Walt Disney Company",
      companyName: "Cineplex Cenima",
      detailTitle: "Tides of Joy: A Beach Day Escape",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
      address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
      detailAddress: "6391 Elgin St. Celina, Delaware 10299",
      date: "08/20/2024",
      rating: "4.5",
      url: "http://www.zoomit.com",
      status: "Approved",
      plan: "Standard Plan",
      discount: "Off web price",
      category: "Home",
      image: vcard2,
      images: [vcard2, vcard1],
    },
    {
      id: 5,
      title: "The Walt Disney Company",
      companyName: "Cineplex Cenima",
      detailTitle: "Tides of Joy: A Beach Day Escape",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
      address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
      detailAddress: "6391 Elgin St. Celina, Delaware 10299",
      date: "08/20/2024",
      rating: "4.5",
      url: "http://www.zoomit.com",
      status: "Approved",
      plan: "Premium Plan",
      discount: "Off web price",
      category: "Home",
      image: vcard3,
      images: [vcard3, vcard2],
    },
  ]);

  // Input Handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Dual Image Upload Handlers
  const handleImageChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      if (type === "company") {
        setFormData((prev) => ({
          ...prev,
          companyImage: file,
          companyImagePreview: URL.createObjectURL(file),
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          voucherImage: file,
          voucherImagePreview: URL.createObjectURL(file),
        }));
      }
    }
  };

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    const newVoucher = {
      id: Date.now(),
      title: formData.title || "The Walt Disney Company",
      companyName: "Cineplex Cenima",
      detailTitle: formData.title || "Tides of Joy: A Beach Day Escape",
      description:
        formData.description ||
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
      address: formData.location || "2118 Thornridge Cir. Syracuse, Connecticut 35624",
      detailAddress: formData.location || "6391 Elgin St. Celina, Delaware 10299",
      date: formData.date || "08/20/2024",
      rating: "4.5",
      url: formData.url || "http://www.zoomit.com",
      status: "Approved",
      plan: "Basic Plan",
      discount: formData.offer || "Off web price",
      category: selectedCategory,
      image: formData.voucherImagePreview || vcard1,
      images: [formData.voucherImagePreview || vcard1],
    };

    setVouchersData([newVoucher, ...vouchersData]);
    closeModal();
  };

  // Reset Add Voucher Modal
  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({
      title: "",
      location: "4140 Parker Rd. Allentown, New....",
      date: "",
      url: "",
      from: "",
      to: "",
      offer: "",
      description: "",
      companyImage: null,
      companyImagePreview: null,
      voucherImage: null,
      voucherImagePreview: null,
    });
  };

  // Approve / Reject Actions
  const handleApprove = (id) => {
    setVouchersData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "Approved" } : item))
    );
    setSelectedVoucher(null);
  };

  const handleReject = (id) => {
    setVouchersData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: "Disapproved" } : item))
    );
    setSelectedVoucher(null);
  };

  // Filtering Logic
  const filteredVouchers = vouchersData.filter((voucher) => {
    const matchesTab =
      activeTab === "approved"
        ? voucher.status === "Approved"
        : voucher.status === "Pending" || voucher.status === "Disapproved";

    const matchesCategory = voucher.category === selectedCategory;

    const query = searchTerm.toLowerCase();
    const matchesSearch =
      voucher.title.toLowerCase().includes(query) ||
      voucher.address.toLowerCase().includes(query) ||
      voucher.url.toLowerCase().includes(query);

    return matchesTab && matchesCategory && matchesSearch;
  });

  return (
    <div
      className={`bg-[#3DDED0] w-full font-sans relative ${
        selectedVoucher
          ? "h-screen overflow-hidden flex flex-col"
          : "min-h-screen pb-10 overflow-x-hidden"
      }`}
    >
      <Navbar />

      <div
        className={`px-6 lg:px-12 w-full ${
          selectedVoucher
            ? "flex-1 min-h-0 py-3 flex flex-col"
            : "mt-6 flex flex-col gap-6"
        }`}
      >
        {/* ========================================== */}
        {/* CONDITIONAL VIEW: VOUCHER DETAIL PAGE       */}
        {/* ========================================== */}
        {selectedVoucher ? (
          <div className="flex flex-col gap-2.5 max-w-7xl mx-auto w-full flex-1 min-h-0 overflow-hidden">
            {/* Page Title Under Navbar */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setSelectedVoucher(null)}
                className="text-white hover:bg-white/20 p-1 rounded-full transition-colors cursor-pointer"
                title="Back to Vouchers"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className="font-bold text-2xl text-white tracking-wide border-b-2 border-white pb-0.5 inline-block">
                Voucher Detail
              </h1>
            </div>

            {/* Main White Card Container */}
            <div className="bg-white rounded-[2rem] p-6 shadow-xl w-full flex-1 h-[450px] flex flex-col justify-between border border-white/60 overflow-hidden">
              
              {/* 1. Header: Logo, Company Name, Address & Star Rating */}
              <div className="flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#102A54] rounded-full flex items-center justify-center shrink-0 shadow-sm border border-black/10">
                    <span className="text-white text-[11px] font-black tracking-tighter">
                      ODEON
                    </span>
                  </div>

                  <div className="flex flex-col">
                    <h2 className="font-bold text-gray-900 text-lg leading-snug">
                      {selectedVoucher.companyName || selectedVoucher.title}
                    </h2>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-0.5 font-medium">
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {selectedVoucher.date || "08/20/2024"}
                      </span>

                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {selectedVoucher.detailAddress || selectedVoucher.address}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Rating Badge */}
                <div className="bg-[#F8E2C1] text-gray-900 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-xs shrink-0">
                  <span className="text-black text-sm leading-none">★</span>
                  <span>{selectedVoucher.rating || "4.5"}</span>
                </div>
              </div>

              {/* 2. Banner Image Area - Grows taller to restore proper height */}
              <div className="relative w-full flex-1 my-3 rounded-[1.8rem] overflow-hidden bg-gray-100 shadow-sm min-h-0">
                <img
                  src={
                    selectedVoucher.images
                      ? selectedVoucher.images[activeImageIndex]
                      : selectedVoucher.image
                  }
                  alt={selectedVoucher.title}
                  className="w-full h-full object-cover object-center"
                />

                {/* Plan Tag (Top Right) */}
                <div className="absolute top-4 right-4 bg-black/85 text-white text-xs font-semibold px-5 py-2 rounded-full shadow-lg">
                  {selectedVoucher.plan || "Standard Plan"}
                </div>

                {/* Discount Badge (Bottom Right) */}
                <div className="absolute bottom-5 right-5 bg-[#FFB526] text-black font-extrabold text-xs sm:text-sm px-6 py-2.5 rounded-2xl shadow-lg text-center max-w-[170px] leading-tight">
                  {selectedVoucher.discount || "Off web price"}
                </div>

                {/* Image Pagination Dots */}
                {selectedVoucher.images && selectedVoucher.images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                    {selectedVoucher.images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`transition-all cursor-pointer rounded-full ${
                          activeImageIndex === idx 
                            ? "bg-[#0092FF] w-2.5 h-2.5" 
                            : "bg-white/90 w-2 h-2"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* 3. Title, Description & URL */}
              <div className="flex flex-col gap-1 shrink-0 px-1">
                <h3 className="font-extrabold text-gray-900 text-base sm:text-lg">
                  {selectedVoucher.detailTitle || selectedVoucher.title}
                </h3>

                <p className="text-gray-400 text-xs sm:text-sm leading-snug line-clamp-2 max-w-5xl">
                  {selectedVoucher.description}
                </p>

                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-400 mt-0.5">
                  <span>URL:</span>
                  <a
                    href={selectedVoucher.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0088CC] font-bold hover:underline"
                  >
                    {selectedVoucher.url}
                  </a>
                </div>
              </div>

              {/* 4. Action Buttons */}
              <div className="flex items-center justify-center gap-6 pt-2 shrink-0">
                <button
                  onClick={() => handleApprove(selectedVoucher.id)}
                  className="bg-[#EBFBF0] hover:bg-[#d8f8e1] text-[#34C759] border border-[#34C759] font-bold px-12 py-2.5 rounded-full text-sm transition-all shadow-xs cursor-pointer min-w-[160px] text-center"
                >
                  Approve
                </button>

                <button
                  onClick={() => handleReject(selectedVoucher.id)}
                  className="bg-[#FFEAEA] hover:bg-[#ffd5d5] text-[#FF3B30] border border-[#FF3B30]/60 font-bold px-12 py-2.5 rounded-full text-sm transition-all shadow-xs cursor-pointer min-w-[160px] text-center"
                >
                  Reject
                </button>
              </div>

            </div>
          </div>
        ) : (
          /* ========================================== */
          /* MAIN VOUCHERS GRID & CONTROLS VIEW          */
          /* ========================================== */
          <>
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-Lato font-medium text-2xl text-[#FFFFFF] border-b-2 border-white pb-1 inline-block">
                  All Vouchers
                </h1>
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-[#FF9D3B] hover:bg-[#e08928] text-white font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 shadow-md transition-colors cursor-pointer"
              >
                <span className="bg-white/30 rounded-full w-5 h-5 flex items-center justify-center text-sm font-bold">
                  +
                </span>
                Add Vouchers
              </button>
            </div>

            {/* Controls */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
                {/* Tab Switcher */}
                <div className="bg-white/90 p-1.5 rounded-2xl flex items-center shadow-sm w-full sm:w-auto">
                  <button
                    onClick={() => setActiveTab("approved")}
                    className={`px-6 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      activeTab === "approved"
                        ? "bg-gray-100 text-gray-900 shadow-sm"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Approved Vouchers
                  </button>
                  <button
                    onClick={() => setActiveTab("pending")}
                    className={`px-6 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                      activeTab === "pending"
                        ? "bg-gray-100 text-gray-900 shadow-sm"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Pending Vouchers
                    <span className="bg-red-400 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                      3
                    </span>
                  </button>
                </div>

                {/* Category Dropdown */}
                <div className="relative w-full sm:w-56">
                  <button
                    onClick={() => setIsCategoryOpen((prev) => !prev)}
                    className="bg-white text-gray-800 font-semibold text-sm px-5 py-2.5 rounded-2xl shadow-sm flex items-center justify-between w-full cursor-pointer"
                  >
                    <span>{selectedCategory}</span>
                    <span className="text-xs text-gray-500">
                      {isCategoryOpen ? "▲" : "▼"}
                    </span>
                  </button>

                  {isCategoryOpen && (
                    <div className="absolute top-12 left-0 right-0 bg-white rounded-2xl shadow-xl z-30 border border-gray-100 py-2 flex flex-col">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            setSelectedCategory(cat);
                            setIsCategoryOpen(false);
                          }}
                          className={`text-left px-5 py-2.5 text-xs font-semibold hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 cursor-pointer ${
                            selectedCategory === cat ? "text-gray-900 font-bold" : "text-gray-600"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Search & Filter */}
              <div className="flex items-center gap-3 w-full lg:w-auto">
                <div className="relative w-full sm:w-72">
                  <input
                    type="text"
                    placeholder="Searching..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-white rounded-full py-2.5 pl-10 pr-4 w-full text-xs text-gray-700 outline-none shadow-sm placeholder-gray-400"
                  />
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="21 21l-6-6m2-5a7 7 0 11-14 0 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>

                <button className="bg-[#3DDED0] hover:bg-[#34c3b6] p-2.5 rounded-2xl border border-white/60 shadow-sm text-gray-800 transition-colors cursor-pointer shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-2">
              {filteredVouchers.length > 0 ? (
                filteredVouchers.map((voucher) => (
                  <div
                    key={voucher.id}
                    onClick={() => {
                      setSelectedVoucher(voucher);
                      setActiveImageIndex(0);
                    }}
                    className="bg-white rounded-[1.8rem] p-2.5 shadow-sm border border-white/60 flex flex-col justify-between w-full transition-transform hover:-translate-y-1 cursor-pointer"
                  >
                    <div className="relative h-40 w-full rounded-[1.3rem] overflow-hidden bg-gray-100 mb-3">
                      <img
                        src={voucher.image}
                        alt={voucher.title}
                        className="w-full h-full object-cover"
                      />

                      <div className="absolute top-2.5 left-2.5 w-7 h-7 bg-[#1A2B4C] rounded-full flex items-center justify-center shadow-md">
                        <span className="text-white text-[8px] font-black tracking-tighter">
                          ODEON
                        </span>
                      </div>

                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="absolute top-2.5 right-2.5 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer hover:bg-gray-50"
                      >
                        <svg className="w-3 h-3 text-gray-800" viewBox="0 0 16 16" fill="currentColor">
                          <circle cx="5" cy="5" r="1.2" />
                          <circle cx="11" cy="5" r="1.2" />
                          <circle cx="5" cy="11" r="1.2" />
                          <circle cx="11" cy="11" r="1.2" />
                        </svg>
                      </button>

                      <span className="absolute bottom-2.5 left-2.5 bg-black/70 backdrop-blur-xs text-white text-[9px] font-medium px-2.5 py-0.5 rounded-full">
                        {voucher.plan}
                      </span>

                      <span className="absolute bottom-2.5 right-2.5 bg-[#FF8D28] text-black text-[9px] font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                        {voucher.discount}
                      </span>
                    </div>

                    <div className="px-1.5 pb-1 flex flex-col gap-1">
                      <h3 className="font-bold text-gray-900 text-xs tracking-tight truncate">
                        {voucher.title}
                      </h3>

                      <div className="flex items-center gap-1 text-[10px] text-gray-400">
                        <svg className="w-3 h-3 shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="truncate">{voucher.address}</span>
                      </div>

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
                ))
              ) : (
                <div className="col-span-full py-16 text-center text-white/80 font-medium">
                  No vouchers found matching your criteria.
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* ========================================== */}
      {/* ADD VOUCHER MODAL                          */}
      {/* ========================================== */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-xs p-4 overflow-hidden"
          onClick={closeModal}
        >
          <div
            className="bg-[#F2F3F5] rounded-[2rem] w-full max-w-[540px] max-h-[90vh] p-6 relative shadow-2xl flex flex-col items-center overflow-y-auto border border-white/60 scrollbar-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Title */}
            <h2 className="text-2xl font-bold text-gray-900 mb-5 tracking-tight text-center">
              Add Vouchers
            </h2>

            <form onSubmit={handleSubmit} className="w-full flex flex-col items-center gap-3">
              {/* Image Upload Boxes */}
              <div className="flex items-center justify-center gap-4 w-full mb-1">
                <div className="flex flex-col items-center gap-1.5">
                  <label className="w-28 h-28 bg-white rounded-2xl flex items-center justify-center cursor-pointer shadow-xs border border-gray-100 overflow-hidden relative group">
                    {formData.companyImagePreview ? (
                      <img
                        src={formData.companyImagePreview}
                        alt="Company Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-[#FF9D3B] rounded-full flex items-center justify-center text-white text-xl font-medium shadow-sm">
                        +
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageChange(e, "company")}
                      className="hidden"
                    />
                  </label>
                  <span className="text-xs text-gray-400 font-medium">Company image</span>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <label className="w-48 h-28 bg-white rounded-2xl flex items-center justify-center cursor-pointer shadow-xs border border-gray-100 overflow-hidden relative group">
                    {formData.voucherImagePreview ? (
                      <img
                        src={formData.voucherImagePreview}
                        alt="Voucher Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-[#FF9D3B] rounded-full flex items-center justify-center text-white text-xl font-medium shadow-sm">
                        +
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageChange(e, "voucher")}
                      className="hidden"
                    />
                  </label>
                  <span className="text-xs text-gray-400 font-medium">Voucher image</span>
                </div>
              </div>

              {/* Form Fields Grid */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 w-full">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-gray-900">Title</label>
                  <input
                    type="text"
                    name="title"
                    placeholder="Enter title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-200 shadow-xs placeholder-gray-300"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-gray-900">Location</label>
                  <input
                    type="text"
                    name="location"
                    placeholder="4140 Parker Rd. Allentown, New...."
                    value={formData.location}
                    onChange={handleInputChange}
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-200 shadow-xs placeholder-gray-300"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-gray-900">Date</label>
                  <input
                    type="text"
                    name="date"
                    placeholder="Enter date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-200 shadow-xs placeholder-gray-300"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-gray-900">URL</label>
                  <input
                    type="text"
                    name="url"
                    placeholder="Enter URL"
                    value={formData.url}
                    onChange={handleInputChange}
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-200 shadow-xs placeholder-gray-300"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-gray-900">From</label>
                  <input
                    type="text"
                    name="from"
                    value={formData.from}
                    onChange={handleInputChange}
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-200 shadow-xs"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-gray-900">To</label>
                  <input
                    type="text"
                    name="to"
                    value={formData.to}
                    onChange={handleInputChange}
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-200 shadow-xs"
                  />
                </div>

                <div className="flex flex-col gap-1 col-span-2">
                  <label className="text-[11px] font-bold text-gray-900">Offer</label>
                  <input
                    type="text"
                    name="offer"
                    value={formData.offer}
                    onChange={handleInputChange}
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-200 shadow-xs"
                  />
                </div>

                <div className="flex flex-col gap-1 col-span-2">
                  <label className="text-[11px] font-bold text-gray-900">Description</label>
                  <textarea
                    rows={3}
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-200 shadow-xs resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-3 bg-[#FF9D3B] hover:bg-[#e08928] text-white font-bold text-xs px-10 py-2.5 rounded-full transition-colors cursor-pointer shadow-md"
              >
                Add Voucher
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}