import { useState } from "react";
import Navbar from "../components/Navbar";

// Asset Imports
import card1 from "../assets/card1.png";
import card2 from "../assets/card2.png";
import card3 from "../assets/card3.png";

import vcard1 from "../assets/vcard1.png";
import vcard2 from "../assets/vcard2.png";
import vcard3 from "../assets/vcard3.png";

export default function Company() {
  const [activeTab, setActiveTab] = useState("approved");
  const [selectedPlan, setSelectedPlan] = useState("Basic");
  const [searchTerm, setSearchTerm] = useState("");

  // Detail View State (default null so main list shows initially)
  const [selectedCompany, setSelectedCompany] = useState(null);

  // Filter Modal States
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [filterByValue, setFilterByValue] = useState("Pending");
  const [typeValue, setTypeValue] = useState("Active");
  const [isFilterByOpen, setIsFilterByOpen] = useState(false);
  const [isTypeOpen, setIsTypeOpen] = useState(false);

  // Modal & Form States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [paymentDropdownOpen, setPaymentDropdownOpen] = useState(false);

  const [formData, setFormData] = useState({
    businessName: "",
    contactName: "",
    phoneNumber: "",
    emailAddress: "",
    location: "4140 Parker Rd. Allentown, New...",
    paymentType: "Basic",
    image: null,
    imagePreview: null,
  });

  // Companies Data State with both Approved and Disapproved / Pending items
  const [companiesData, setCompaniesData] = useState([
    {
      id: 1,
      name: "Wintheiser LLC",
      email: "kate452@hotmail.com",
      phone: "1 (800) 453-4703",
      address: "4140 Parker Rd. Allentown, New Mexico 31134",
      status: "Approved",
      startDate: "10/08/2024",
      endDate: "10/09/2024",
      plan: "Basic",
      billingCycle: "Monthly",
      image: card1,
      isPendingTab: false,
      vouchers: [
        {
          id: 101,
          title: "The Walt Disney Company",
          address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
          url: "http://www.zoomit.com",
          plan: "Basic Plan",
          discount: "Up to 50% off",
          image: vcard1,
        },
  
        
      ],
    },
    {
      id: 2,
      name: "Barone LLC.",
      email: "kate452@hotmail.com",
      phone: "1 (800) 555-0199",
      address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
      status: "Disapproved",
      startDate: "10/08/2024",
      endDate: "10/09/2025",
      plan: "Basic",
      billingCycle: "Monthly",
      image: card2,
      isPendingTab: true,
      vouchers: [
         {
          id: 101,
          title: "The Walt Disney Company",
          address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
          url: "http://www.zoomit.com",
          plan: "Basic Plan",
          discount: "Up to 50% off",
          image: vcard1,
        },
      ],
    },
    {
      id: 3,
      name: "Delta - Delta Corporation",
      email: "kate452@hotmail.com",
      phone: "1 (800) 123-4567",
      address: "6391 Elgin St. Celina, Delaware 10299",
      status: "Approved",
      startDate: "10/08/2024",
      endDate: "10/09/2025",
      plan: "Basic",
      billingCycle: "Yearly",
      image: card3,
      isPendingTab: false,
      vouchers: [
         {
          id: 101,
          title: "The Walt Disney Company",
          address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
          url: "http://www.zoomit.com",
          plan: "Basic Plan",
          discount: "Up to 50% off",
          image: vcard1,
        },
         {
          id: 101,
          title: "The Walt Disney Company",
          address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
          url: "http://www.zoomit.com",
          plan: "Basic Plan",
          discount: "Up to 50% off",
          image: vcard2,
        },
      ],
    },
    {
      id: 4,
      name: "Wintheiser LLC",
      email: "kate452@hotmail.com",
      phone: "1 (800) 453-4703",
      address: "4140 Parker Rd. Allentown, New Mexico 31134",
      status: "Approved",
      startDate: "10/08/2024",
      endDate: "10/09/2024",
      plan: "Basic",
      billingCycle: "Monthly",
      image: card1,
      isPendingTab: true,
      vouchers: [],
    },
    {
      id: 5,
      name: "Barone LLC.",
      email: "kate452@hotmail.com",
      phone: "1 (800) 555-0199",
      address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
      status: "Disapproved",
      startDate: "10/08/2024",
      endDate: "10/09/2025",
      plan: "Basic",
      billingCycle: "Monthly",
      image: card2,
      isPendingTab: true,
      vouchers: [],
    },
    {
      id: 1,
      name: "Wintheiser LLC",
      email: "kate452@hotmail.com",
      phone: "1 (800) 453-4703",
      address: "4140 Parker Rd. Allentown, New Mexico 31134",
      status: "Approved",
      startDate: "10/08/2024",
      endDate: "10/09/2024",
      plan: "Basic",
      billingCycle: "Monthly",
      image: card1,
      isPendingTab: false,
      vouchers: [
        {
          id: 101,
          title: "The Walt Disney Company",
          address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
          url: "http://www.zoomit.com",
          plan: "Basic Plan",
          discount: "Up to 50% off",
          image: vcard1,
        },
      ],
    },
    {
      id: 1,
      name: "Wintheiser LLC",
      email: "kate452@hotmail.com",
      phone: "1 (800) 453-4703",
      address: "4140 Parker Rd. Allentown, New Mexico 31134",
      status: "Approved",
      startDate: "10/08/2024",
      endDate: "10/09/2024",
      plan: "Basic",
      billingCycle: "Monthly",
      image: card1,
      isPendingTab: false,
      vouchers: [
        {
          id: 101,
          title: "The Walt Disney Company",
          address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
          url: "http://www.zoomit.com",
          plan: "Basic Plan",
          discount: "Up to 50% off",
          image: vcard1,
        },
      ],
    },
  ]);

  // Handle Card Click to Open Detail View
  const handleCardClick = (company) => {
    setSelectedCompany({
      ...company,
      phone: company.phone || "1 (800) 453-4703",
      address: company.address || "4140 Parker Rd. Allentown, New Mexico 31134",
      status: company.status,
      startDate: company.startDate || "10/08/2024",
      endDate: company.endDate || "10/09/2025",
      billingCycle: company.billingCycle || "Monthly",
      vouchers: company.vouchers || [
        {
          id: 101,
          title: "The Walt Disney Company",
          address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
          url: "http://www.zoomit.com",
          plan: "Basic Plan",
          discount: "Up to 50% off",
          image: vcard1,
        },
        {
          id: 102,
          title: "The Walt Disney Company",
          address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
          url: "http://www.zoomit.com",
          plan: "Standard Plan",
          discount: "Off web price",
          image: vcard2,
        },
        {
          id: 103,
          title: "The Walt Disney Company",
          address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
          url: "http://www.zoomit.com",
          plan: "Premium Plan",
          discount: "Off web price",
          image: vcard3,
        },
      ],
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        image: file,
        imagePreview: URL.createObjectURL(file),
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newCompany = {
      id: Date.now(),
      name: formData.businessName || "New Company",
      email: formData.emailAddress || "info@company.com",
      status: "Approved",
      plan: formData.paymentType,
      image: formData.imagePreview || card1,
      isPendingTab: activeTab === "pending",
    };

    setCompaniesData([newCompany, ...companiesData]);
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setPaymentDropdownOpen(false);
    setFormData({
      businessName: "",
      contactName: "",
      phoneNumber: "",
      emailAddress: "",
      location: "4140 Parker Rd. Allentown, New...",
      paymentType: "Basic",
      image: null,
      imagePreview: null,
    });
  };

  const handleApprove = () => {
    setSelectedCompany(null);
  };

  const handleDisapprove = () => {
    setSelectedCompany(null);
  };

  // Filter companies based on active tab and search/plan parameters
  const filteredCompanies = companiesData.filter((company) => {
    const matchesTab =
      activeTab === "approved"
        ? !company.isPendingTab
        : company.isPendingTab;

    const matchesPlan = company.plan === selectedPlan;

    const query = searchTerm.toLowerCase();
    const matchesSearch =
      company.name.toLowerCase().includes(query) ||
      company.email.toLowerCase().includes(query);

    return matchesTab && matchesPlan && matchesSearch;
  });

  return (
    <div className="bg-[#3DDED0] h-screen w-screen overflow-hidden flex flex-col justify-between pb-4 font-sans relative">
      {/* Navbar Container */}
      <div className="shrink-0">
        <Navbar />
      </div>

      <div className="px-6 lg:px-12 w-full flex-1 min-h-0 py-2 flex flex-col justify-between max-w-7xl mx-auto">
        {/* ========================================== */}
        {/* CONDITIONAL VIEW: COMPANY DETAIL PAGE      */}
        {/* ========================================== */}
        {selectedCompany ? (
          <div className="flex flex-col gap-2 w-full flex-1 min-h-0 overflow-hidden justify-between">
            {/* Page Title Under Navbar */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setSelectedCompany(null)}
                className="text-white hover:bg-white/20 p-1 rounded-full transition-colors cursor-pointer"
                title="Back to Companies"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className="font-bold text-xl sm:text-2xl text-white tracking-wide border-b-2 border-white pb-0.5 inline-block">
                Company Detail
              </h1>
            </div>

            {/* Main White Container Card - Strictly non-scrolling */}
            <div className="bg-white rounded-[2rem] p-4 sm:p-5 shadow-xl w-full flex-1 flex flex-col justify-between border border-white/60 min-h-0 overflow-hidden">
              
              {/* Top Profile Info Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shrink-0 pb-2 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedCompany.image}
                    alt={selectedCompany.name}
                    className="w-14 h-14 rounded-2xl object-cover shadow-xs border border-gray-100 shrink-0"
                  />

                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-3">
                      <h2 className="font-bold text-gray-900 text-lg leading-tight">
                        {selectedCompany.name}
                      </h2>
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        selectedCompany.status === "Approved"
                          ? "bg-[#4EE2CE]/20 text-[#25A795]"
                          : "bg-red-100 text-red-500"
                      }`}>
                        {selectedCompany.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-gray-400 font-medium">
                      <span className="flex items-center gap-1">
                        <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        {selectedCompany.email}
                      </span>

                      <span className="flex items-center gap-1">
                        <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        {selectedCompany.phone}
                      </span>

                      <span className="flex items-center gap-1 w-full sm:w-auto">
                        <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {selectedCompany.address}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Orange Plan Card Badge */}
                <div className="bg-[#FE9D33] text-white px-4 py-2 rounded-xl flex items-center justify-between gap-5 shadow-sm shrink-0 w-full sm:w-auto">
                  <div className="flex flex-col text-[9px] font-medium opacity-95 leading-tight">
                    <span>Start date : {selectedCompany.startDate}</span>
                    <span>End Date : {selectedCompany.endDate}</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="font-bold text-xs">{selectedCompany.plan} Plan</span>
                    <span className="text-[9px] opacity-90">{selectedCompany.billingCycle}</span>
                  </div>
                </div>
              </div>

              {/* Vouchers Grid Section */}
              <div className="flex flex-col flex-1 min-h-0 my-2 justify-between">
                <h3 className="font-bold text-gray-900 text-base mb-2 shrink-0">
                  Vouchers
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 flex-1 min-h-0">
                  {selectedCompany.vouchers.map((voucher) => (
                    <div
                      key={voucher.id}
                      className="bg-[#F8F9FA] rounded-[1.3rem] p-2.5 border border-gray-100 flex flex-col justify-between shadow-xs min-h-0"
                    >
                      <div className="relative w-full flex-1 min-h-[110px] rounded-xl overflow-hidden bg-gray-200 mb-2">
                        <img
                          src={voucher.image}
                          alt={voucher.title}
                          className="w-full h-full object-cover"
                        />

                        <div className="absolute top-2 left-2 w-6 h-6 bg-[#102A54] rounded-full flex items-center justify-center shadow-md">
                          <span className="text-white text-[7px] font-black tracking-tighter">
                            ODEON
                          </span>
                        </div>

                        <button className="absolute top-2 right-2 w-5 h-5 bg-white/90 rounded-full flex items-center justify-center shadow-xs">
                          <svg className="w-2.5 h-2.5 text-gray-800" viewBox="0 0 16 16" fill="currentColor">
                            <circle cx="5" cy="5" r="1.2" />
                            <circle cx="11" cy="5" r="1.2" />
                            <circle cx="5" cy="11" r="1.2" />
                            <circle cx="11" cy="11" r="1.2" />
                          </svg>
                        </button>

                        <span className="absolute bottom-2 left-2 bg-black/75 backdrop-blur-xs text-white text-[8px] font-semibold px-2.5 py-0.5 rounded-full">
                          {voucher.plan}
                        </span>

                        <span className="absolute bottom-2 right-2 bg-[#FFB526] text-black text-[8px] font-extrabold px-2.5 py-0.5 rounded-full shadow-xs">
                          {voucher.discount}
                        </span>
                      </div>

                      <div className="flex flex-col gap-0.5 px-0.5 shrink-0">
                        <h4 className="font-bold text-gray-900 text-xs truncate">
                          {voucher.title}
                        </h4>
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
                            className="text-[#0088CC] font-bold hover:underline truncate"
                          >
                            {voucher.url}
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action Buttons */}
              <div className="flex items-center justify-center gap-5 shrink-0 pt-1.5 border-t border-gray-100">
                <button
                  onClick={handleApprove}
                  className="bg-[#EBFBF0] hover:bg-[#d8f8e1] text-[#34C759] border border-[#34C759] font-bold px-10 py-2 rounded-full text-xs sm:text-sm transition-all shadow-xs cursor-pointer min-w-[140px] text-center"
                >
                  Approve
                </button>

                <button
                  onClick={handleDisapprove}
                  className="bg-[#FFEAEA] hover:bg-[#ffd5d5] text-[#FF3B30] border border-[#FF3B30]/60 font-bold px-10 py-2 rounded-full text-xs sm:text-sm transition-all shadow-xs cursor-pointer min-w-[140px] text-center"
                >
                  Disapproved
                </button>
              </div>

            </div>
          </div>
        ) : (
          /* ========================================== */
          /* MAIN COMPANIES LIST GRID VIEW              */
          /* ========================================== */
          <div className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <h1 className="font-medium text-2xl text-[#FFFFFF] border-b-2 border-white pb-1 inline-block">
                Companies
              </h1>

              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-[#FE9D33] hover:bg-[#e08928] text-white font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 shadow-md transition-colors cursor-pointer"
              >
                <span className="text-xl leading-none">+</span> Add Company
              </button>
            </div>

            {/* Controls */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
              <div className="bg-white/90 p-1.5 rounded-2xl flex items-center shadow-sm w-full sm:w-auto">
                <button
                  onClick={() => setActiveTab("approved")}
                  className={`px-6 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    activeTab === "approved"
                      ? "bg-gray-100 text-gray-900 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Approved Companies
                </button>
                <button
                  onClick={() => setActiveTab("pending")}
                  className={`px-6 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                    activeTab === "pending"
                      ? "bg-[#E2923B] text-white shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Pending Companies
                  <span className="bg-red-400 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    3
                  </span>
                </button>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
                <div className="bg-white p-1 rounded-2xl flex items-center shadow-sm w-full sm:w-auto justify-between">
                  {["Basic", "Standard", "Premium"].map((plan) => (
                    <button
                      key={plan}
                      onClick={() => setSelectedPlan(plan)}
                      className={`px-5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        selectedPlan === plan
                          ? "bg-[#3DDED0] text-gray-900 shadow-sm"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      {plan}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-72 flex items-center gap-2">
                  <div className="relative w-full">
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

                  {/* Filter Button */}
                  <button 
                    onClick={() => setIsFilterModalOpen(true)}
                    className="bg-[#3DDED0] hover:bg-[#34c3b6] p-2.5 rounded-2xl border border-white/60 shadow-sm text-gray-800 transition-colors cursor-pointer shrink-0"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mt-2">
              {filteredCompanies.length > 0 ? (
                filteredCompanies.map((company, idx) => (
                  <div
                    key={`${company.id}-${idx}`}
                    onClick={() => handleCardClick(company)}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg border border-white/50 flex flex-col group transition-transform hover:-translate-y-1 cursor-pointer"
                  >
                    <div className="relative h-44 w-full overflow-hidden bg-gray-100 flex items-center justify-center">
                      <img
                        src={company.image}
                        alt={company.name}
                        className="w-full h-full object-cover"
                      />

                      {/* Top Badge based on Approved / Disapproved */}
                      <span
                        className={`absolute top-3 left-3 px-3 py-0.5 rounded-full text-[10px] font-semibold border backdrop-blur-sm ${
                          company.status === "Approved"
                            ? "bg-[#D8F8E1]/90 text-[#34C759] border-[#34C759]/40"
                            : "bg-[#FFD9D9]/90 text-[#FF3B30] border-[#FF3B30]/40"
                        }`}
                      >
                        {company.status}
                      </span>

                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="absolute top-3 right-3 w-6 h-6 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white transition-colors cursor-pointer"
                      >
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16">
                          <path d="M3 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
                        </svg>
                      </button>

                      <span className="absolute bottom-3 right-3 bg-black/60 text-white backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-medium tracking-wide">
                        {company.plan} Plan
                      </span>
                    </div>

                    <div className="p-4 flex flex-col">
                      <h3 className="font-bold text-gray-900 text-sm truncate">
                        {company.name}
                      </h3>
                      <p className="text-xs text-gray-400 truncate mt-0.5 font-medium">
                        {company.email}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-16 text-center text-white/80 font-medium">
                  No companies found matching your criteria.
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* FILTER POPUP MODAL */}
      {isFilterModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-xs p-4 overflow-hidden"
          onClick={() => setIsFilterModalOpen(false)}
        >
          <div
            className="bg-[#F2F3F5] rounded-[2.5rem] w-full max-w-[480px] p-8 relative shadow-2xl flex flex-col items-center border border-white/60"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-3xl font-extrabold text-gray-900 mb-6 tracking-tight text-center">
              Filter
            </h2>

            <div className="w-full flex flex-col gap-5">
              <div className="flex flex-col gap-2 relative">
                <label className="text-xs font-bold text-gray-900">
                  Filter By
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setIsFilterByOpen((prev) => !prev);
                    setIsTypeOpen(false);
                  }}
                  className="bg-white rounded-2xl px-5 py-3.5 text-sm font-semibold text-gray-700 flex items-center justify-between outline-none shadow-xs border border-transparent focus:border-gray-200 cursor-pointer"
                >
                  <span>{filterByValue}</span>
                  <svg className={`w-3.5 h-3.5 text-gray-800 transition-transform ${isFilterByOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isFilterByOpen && (
                  <div className="absolute bottom-full mb-1 right-3 w-40 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden flex flex-col py-1.5 px-1">
                    {["Pending", "Basic", "Standard", "Premium", "Expired"].map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setFilterByValue(opt);
                          setIsFilterByOpen(false);
                        }}
                        className={`py-2 text-xs font-bold text-center text-gray-800 hover:bg-gray-50 transition cursor-pointer ${
                          idx < 4 ? "border-b border-dashed border-gray-200" : ""
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 relative">
                <label className="text-xs font-bold text-gray-900">
                  Type
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setIsTypeOpen((prev) => !prev);
                    setIsFilterByOpen(false);
                  }}
                  className="bg-white rounded-2xl px-5 py-3.5 text-sm font-semibold text-gray-700 flex items-center justify-between outline-none shadow-xs border border-transparent focus:border-gray-200 cursor-pointer"
                >
                  <span>{typeValue}</span>
                  <svg className={`w-3.5 h-3.5 text-gray-800 transition-transform ${isTypeOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isTypeOpen && (
                  <div className="absolute bottom-full mb-1 right-3 w-36 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden flex flex-col py-1.5 px-1">
                    {["Active", "Block"].map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setTypeValue(opt);
                          setIsTypeOpen(false);
                        }}
                        className={`py-2 text-xs font-bold text-center text-gray-800 hover:bg-gray-50 transition cursor-pointer ${
                          idx === 0 ? "border-b border-dashed border-gray-200" : ""
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-center gap-4 mt-4">
                <button
                  type="button"
                  onClick={() => setIsFilterModalOpen(false)}
                  className="h-11 w-36 rounded-full border border-gray-200 bg-white text-xs font-bold text-gray-800 hover:bg-gray-50 transition shadow-xs cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={() => setIsFilterModalOpen(false)}
                  className="h-11 w-36 rounded-full bg-[#F5D89F] hover:bg-[#ebd097] text-xs font-bold text-gray-900 transition shadow-xs cursor-pointer"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADD COMPANY POPUP MODAL */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 overflow-hidden"
          onClick={closeModal}
        >
          <div
            className="bg-[#F5F5F5] rounded-3xl w-full max-w-[500px] p-6 relative shadow-2xl flex flex-col items-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-5 text-gray-400 hover:text-gray-600 text-base font-bold cursor-pointer z-10"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">
              Add Company
            </h2>

            <form onSubmit={handleSubmit} className="w-full flex flex-col items-center">
              <label className="w-28 h-28 bg-white rounded-2xl flex flex-col items-center justify-center cursor-pointer shadow-xs border border-gray-100 overflow-hidden relative group mb-4 shrink-0">
                {formData.imagePreview ? (
                  <img
                    src={formData.imagePreview}
                    alt="Preview"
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
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              <div className="grid grid-cols-2 gap-x-4 gap-y-3 w-full">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-gray-900">
                    Business Name
                  </label>
                  <input
                    type="text"
                    name="businessName"
                    placeholder="Enter title"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-300 shadow-xs"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-gray-900">
                    Contact Name
                  </label>
                  <input
                    type="text"
                    name="contactName"
                    placeholder="Enter Contact Name"
                    value={formData.contactName}
                    onChange={handleInputChange}
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-300 shadow-xs"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-gray-900">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phoneNumber"
                    placeholder="Enter date"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-300 shadow-xs"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-gray-900">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="emailAddress"
                    placeholder="Enter location"
                    value={formData.emailAddress}
                    onChange={handleInputChange}
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-300 shadow-xs"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-gray-900">
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    placeholder="4140 Parker Rd. Allentown, New..."
                    value={formData.location}
                    onChange={handleInputChange}
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-300 shadow-xs"
                  />
                </div>

                <div className="flex flex-col gap-1 relative">
                  <label className="text-[11px] font-bold text-gray-900">
                    Payment Type
                  </label>

                  <button
                    type="button"
                    onClick={() => setPaymentDropdownOpen((prev) => !prev)}
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-400 flex items-center justify-between outline-none cursor-pointer border border-transparent focus:border-gray-300 shadow-xs"
                  >
                    <span>{formData.paymentType}</span>
                    <span className="text-[8px] text-gray-600">▲</span>
                  </button>

                  {paymentDropdownOpen && (
                    <div className="absolute bottom-full mb-1 left-0 right-0 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden flex flex-col py-0.5">
                      {["Basic", "Standard", "Premium"].map((plan, idx) => (
                        <button
                          key={plan}
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, paymentType: plan }));
                            setPaymentDropdownOpen(false);
                          }}
                          className={`px-3 py-2 text-xs font-bold text-center text-gray-800 transition hover:bg-gray-50 cursor-pointer ${
                            idx < 2 ? "border-b border-dashed border-gray-200" : ""
                          }`}
                        >
                          {plan}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 bg-[#FF9D3B] hover:bg-[#e08323] text-white font-bold text-xs px-8 py-2.5 rounded-full transition-colors cursor-pointer shadow-md"
              >
                Add Company
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}