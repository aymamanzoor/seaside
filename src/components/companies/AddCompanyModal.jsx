import React, { useState, useRef, useEffect } from "react";
import { Plus, ChevronDown, X } from "lucide-react";

export default function AddCompanyModal({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    businessName: "",
    contactName: "",
    phoneNumber: "",
    emailAddress: "",
    location: "",
    paymentType: "Basic",
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const modalRef = useRef(null);
  const dropdownRef = useRef(null);
  const fileInputRef = useRef(null);

  // Close on outside click or Esc key
  useEffect(() => {
    function handleOutsideClick(event) {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
      <div
        ref={modalRef}
        className="relative w-full max-w-[560px] bg-[#F4F5F7] rounded-3xl p-6 sm:p-8 shadow-2xl transition-all animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title */}
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-5">
          Add Company
        </h2>

        {/* Image Upload Area */}
        <div className="flex justify-center mb-6">
          <div
            onClick={() => fileInputRef.current?.click()}
            className="relative w-28 h-28 bg-white rounded-2xl border border-gray-100 flex items-center justify-center cursor-pointer shadow-xs hover:border-[#FF9838] transition-all overflow-hidden group"
          >
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-[#FF9838] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <Plus className="w-6 h-6 stroke-[3]" />
              </div>
            )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageChange}
              accept="image/*"
              className="hidden"
            />
          </div>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Business Name */}
            <div>
              <label className="block text-xs font-bold text-gray-900 mb-1.5">
                Business Name
              </label>
              <input
                type="text"
                name="businessName"
                placeholder="Enter title"
                value={formData.businessName}
                onChange={handleInputChange}
                className="w-full bg-white px-4 py-2.5 rounded-xl text-xs text-gray-800 placeholder-gray-300 outline-none border border-transparent focus:border-[#FF9838] transition-all shadow-xs"
              />
            </div>

            {/* Contact Name */}
            <div>
              <label className="block text-xs font-bold text-gray-900 mb-1.5">
                Contact Name
              </label>
              <input
                type="text"
                name="contactName"
                placeholder="Enter Contact Name"
                value={formData.contactName}
                onChange={handleInputChange}
                className="w-full bg-white px-4 py-2.5 rounded-xl text-xs text-gray-800 placeholder-gray-300 outline-none border border-transparent focus:border-[#FF9838] transition-all shadow-xs"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-xs font-bold text-gray-900 mb-1.5">
                Phone Number
              </label>
              <input
                type="text"
                name="phoneNumber"
                placeholder="Enter date"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className="w-full bg-white px-4 py-2.5 rounded-xl text-xs text-gray-800 placeholder-gray-300 outline-none border border-transparent focus:border-[#FF9838] transition-all shadow-xs"
              />
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-bold text-gray-900 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                name="emailAddress"
                placeholder="Enter location"
                value={formData.emailAddress}
                onChange={handleInputChange}
                className="w-full bg-white px-4 py-2.5 rounded-xl text-xs text-gray-800 placeholder-gray-300 outline-none border border-transparent focus:border-[#FF9838] transition-all shadow-xs"
              />
            </div>

            {/* Location */}
            <div>
              <label className="block text-xs font-bold text-gray-900 mb-1.5">
                Location
              </label>
              <input
                type="text"
                name="location"
                placeholder="4140 Parker Rd. Allentown, New..."
                value={formData.location}
                onChange={handleInputChange}
                className="w-full bg-white px-4 py-2.5 rounded-xl text-xs text-gray-800 placeholder-gray-300 outline-none border border-transparent focus:border-[#FF9838] transition-all shadow-xs"
              />
            </div>

            {/* Payment Type Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <label className="block text-xs font-bold text-gray-900 mb-1.5">
                Payment Type
              </label>
              <button
                type="button"
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                className="w-full bg-white px-4 py-2.5 rounded-xl text-xs text-gray-800 flex items-center justify-between outline-none border border-transparent shadow-xs cursor-pointer"
              >
                <span>{formData.paymentType}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
              </button>

              {/* Custom Dropdown Popup */}
              {isDropdownOpen && (
                <div className="absolute bottom-full mb-2 right-0 z-20 w-44 bg-white/95 backdrop-blur-md rounded-2xl p-1.5 shadow-xl border border-gray-100 flex flex-col animate-in fade-in zoom-in-95 duration-150">
                  {["Basic", "Standard", "Premium"].map((plan, index) => (
                    <React.Fragment key={plan}>
                      {index > 0 && (
                        <div className="border-b border-dashed border-gray-200 my-0.5" />
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({
                            ...prev,
                            paymentType: plan,
                          }));
                          setIsDropdownOpen(false);
                        }}
                        className={`py-2 px-3 text-xs font-bold rounded-xl text-center transition-colors cursor-pointer ${
                          formData.paymentType === plan
                            ? "text-gray-900 bg-gray-50"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {plan}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Action Button */}
          <div className="flex justify-center pt-3">
            <button
              type="submit"
              className="bg-[#FF9838] hover:bg-[#e0832d] text-white font-bold text-xs px-10 py-3 rounded-full shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Add Company
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}