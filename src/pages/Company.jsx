import { useState } from "react";
import Navbar from "../components/Navbar";

// Asset Imports
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import logo3 from "../assets/logo3.png";
import logo4 from "../assets/logo4.png";
import logo5 from "../assets/logo5.png";

// Background cards
import card1 from "../assets/card1.png";
import card2 from "../assets/card2.png";
import card3 from "../assets/card3.png";

export default function Company() {
  const [activeTab, setActiveTab] = useState("approved");
  const [selectedPlan, setSelectedPlan] = useState("Basic");
  const [searchTerm, setSearchTerm] = useState("");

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

  // Companies Data State
  const [companiesData, setCompaniesData] = useState([
    {
      id: 1,
      name: "Wintheiser LLC",
      email: "kate452@hotmail.com",
      status: "Approved",
      plan: "Basic",
      image: card1,
    },
    {
      id: 2,
      name: "Barone LLC.",
      email: "kate452@hotmail.com",
      status: "Disapproved",
      plan: "Basic",
      image: card2,
    },
    {
      id: 3,
      name: "Delta - Delta Corporation",
      email: "kate452@hotmail.com",
      status: "Approved",
      plan: "Basic",
      image: card3,
    },
    {
      id: 4,
      name: "Wintheiser LLC",
      email: "kate452@hotmail.com",
      status: "Approved",
      plan: "Basic",
      image: card1,
    },
    {
      id: 5,
      name: "Barone LLC.",
      email: "kate452@hotmail.com",
      status: "Disapproved",
      plan: "Basic",
      image: card3,
    },
    {
      id: 6,
      name: "Barone LLC.",
      email: "kate452@hotmail.com",
      status: "Approved",
      plan: "Basic",
      image: card1,
    },
    {
      id: 7,
      name: "Barone LLC.",
      email: "kate452@hotmail.com",
      status: "Approved",
      plan: "Basic",
      image: card3,
    },
  ]);

  // Handle Form Text Inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle Image Selection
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

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();

    const newCompany = {
      id: Date.now(),
      name: formData.businessName || "New Company",
      email: formData.emailAddress || "info@company.com",
      status: "Approved",
      plan: formData.paymentType,
      image: formData.imagePreview || card1,
    };

    setCompaniesData([newCompany, ...companiesData]);
    closeModal();
  };

  // Reset & Close Modal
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

  // Filtering Logic
  const filteredCompanies = companiesData.filter((company) => {
    const matchesTab =
      activeTab === "approved"
        ? company.status === "Approved"
        : company.status === "Pending" || company.status === "Disapproved";

    const matchesPlan = company.plan === selectedPlan;

    const query = searchTerm.toLowerCase();
    const matchesSearch =
      company.name.toLowerCase().includes(query) ||
      company.email.toLowerCase().includes(query);

    return matchesTab && matchesPlan && matchesSearch;
  });

  return (
    <div className="bg-[#3DDED0] min-h-screen w-full flex flex-col overflow-x-hidden font-sans pb-10 relative">
      <Navbar />

      <div className="px-6 lg:px-12 mt-6 flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="font-Lato font-medium text-2xl text-[#FFFFFF] border-b-2 border-white pb-1 inline-block">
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
                  ? "bg-gray-100 text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Pending Companies
              <span className="bg-red-400 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                7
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

            <div className="relative w-full sm:w-72">
              <input
                type="text"
                placeholder="Searching..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-white rounded-full py-2.5 pl-10 pr-12 w-full text-xs text-gray-700 outline-none shadow-sm placeholder-gray-400"
              />
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              <button className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#3DDED0] hover:bg-[#34c3b6] p-1.5 rounded-full transition-colors cursor-pointer">
                <svg className="w-3.5 h-3.5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mt-2">
          {filteredCompanies.length > 0 ? (
            filteredCompanies.map((company) => (
              <div
                key={company.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-white/50 flex flex-col group transition-transform hover:-translate-y-1"
              >
                <div className="relative h-44 w-full overflow-hidden bg-gray-100 flex items-center justify-center">
                  <img
                    src={company.image}
                    alt={company.name}
                    className="w-full h-full object-cover"
                  />

                  <span
                    className={`absolute top-3 left-3 px-3 py-0.5 rounded-full text-[10px] font-semibold border bg-white/80 backdrop-blur-sm ${
                      company.status === "Approved"
                        ? "text-emerald-600 border-emerald-400"
                        : "text-red-500 border-red-300"
                    }`}
                  >
                    {company.status}
                  </span>

                  <button className="absolute top-3 right-3 w-6 h-6 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white transition-colors cursor-pointer">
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

      {/* ========================================== */}
      {/* NON-SCROLLABLE ADD COMPANY POPUP           */}
      {/* ========================================== */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 overflow-hidden"
          onClick={closeModal}
        >
          <div
            className="bg-[#F5F5F5] rounded-3xl w-full max-w-[500px] p-6 relative shadow-2xl flex flex-col items-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Cross Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-5 text-gray-400 hover:text-gray-600 text-base font-bold cursor-pointer z-10"
            >
              ✕
            </button>

            {/* Title */}
            <h2 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">
              Add Company
            </h2>

            <form onSubmit={handleSubmit} className="w-full flex flex-col items-center">
              {/* Image Box */}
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

              {/* Input Fields Grid */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-3 w-full">
                {/* Business Name */}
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
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-300 transition-all placeholder-gray-300 shadow-xs"
                  />
                </div>

                {/* Contact Name */}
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
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-300 transition-all placeholder-gray-300 shadow-xs"
                  />
                </div>

                {/* Phone Number */}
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
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-300 transition-all placeholder-gray-300 shadow-xs"
                  />
                </div>

                {/* Email Address */}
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
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-300 transition-all placeholder-gray-300 shadow-xs"
                  />
                </div>

                {/* Location */}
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
                    className="bg-white rounded-xl px-3.5 py-2.5 text-xs text-gray-700 outline-none border border-transparent focus:border-gray-300 transition-all placeholder-gray-300 shadow-xs"
                  />
                </div>

                {/* Payment Type */}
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

                  {/* Payment Dropdown Overlay */}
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

              {/* Submit Button */}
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