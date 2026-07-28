import React, { useState } from "react";
import ReactDOM from "react-dom";
import { Plus, X } from "lucide-react";

export default function AddVoucherModal({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    title: "",
    location: "4140 Parker Rd. Allentown, New....",
    date: "",
    url: "",
    from: "",
    to: "",
    offer: "",
    description: "",
  });

  const [companyImage, setCompanyImage] = useState(null);
  const [companyImagePreview, setCompanyImagePreview] = useState(null);

  const [voucherImage, setVoucherImage] = useState(null);
  const [voucherImagePreview, setVoucherImagePreview] = useState(null);

  if (!isOpen) return null;

  const handleCompanyImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCompanyImage(file);
      setCompanyImagePreview(URL.createObjectURL(file));
    }
  };

  const handleVoucherImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVoucherImage(file);
      setVoucherImagePreview(URL.createObjectURL(file));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      companyImage,
      voucherImage,
      companyImagePreview,
      voucherImagePreview,
    });

    setFormData({
      title: "",
      location: "4140 Parker Rd. Allentown, New....",
      date: "",
      url: "",
      from: "",
      to: "",
      offer: "",
      description: "",
    });
    setCompanyImage(null);
    setCompanyImagePreview(null);
    setVoucherImage(null);
    setVoucherImagePreview(null);

    onClose();
  };

  return ReactDOM.createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-[9999] p-4"
    >
      {/* Modal Card - max height set with hidden scrollbar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#F4F4F6] rounded-[36px] px-8 py-7 w-full max-w-[560px] max-h-[90vh] shadow-2xl relative border border-white/20 flex flex-col overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-700 transition cursor-pointer p-1 z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-6 shrink-0">
          Add Vouchers
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Top Image Upload Cards */}
          <div className="grid grid-cols-2 gap-4 mb-2">
            {/* Company Image Upload */}
            <div className="flex flex-col items-center">
              <label className="relative bg-white rounded-3xl w-full h-32 flex items-center justify-center cursor-pointer shadow-xs border border-transparent hover:border-orange-300 transition overflow-hidden group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCompanyImageChange}
                  className="hidden"
                />
                {companyImagePreview ? (
                  <img
                    src={companyImagePreview}
                    alt="Company Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="bg-[#FFA438] hover:bg-[#e08f2e] text-white p-3 rounded-full transition shadow-xs group-hover:scale-105">
                    <Plus className="w-6 h-6 stroke-[3]" />
                  </div>
                )}
              </label>
              <span className="text-[11px] font-medium text-gray-400 mt-1.5">
                Company Image
              </span>
            </div>

            {/* Voucher Image Upload */}
            <div className="flex flex-col items-center">
              <label className="relative bg-white rounded-3xl w-full h-32 flex items-center justify-center cursor-pointer shadow-xs border border-transparent hover:border-orange-300 transition overflow-hidden group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleVoucherImageChange}
                  className="hidden"
                />
                {voucherImagePreview ? (
                  <img
                    src={voucherImagePreview}
                    alt="Voucher Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="bg-[#FFA438] hover:bg-[#e08f2e] text-white p-3 rounded-full transition shadow-xs group-hover:scale-105">
                    <Plus className="w-6 h-6 stroke-[3]" />
                  </div>
                )}
              </label>
              <span className="text-[11px] font-medium text-gray-400 mt-1.5">
                Voucher Image
              </span>
            </div>
          </div>

          {/* Form Row 1: Title & Location */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Title
              </label>
              <input
                type="text"
                name="title"
                placeholder="Enter title"
                value={formData.title}
                onChange={handleChange}
                className="w-full bg-white text-xs px-3.5 py-2.5 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none shadow-2xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                name="location"
                placeholder="Enter location"
                value={formData.location}
                onChange={handleChange}
                className="w-full bg-white text-xs px-3.5 py-2.5 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none shadow-2xs"
              />
            </div>
          </div>

          {/* Form Row 2: Date & URL */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Date
              </label>
              <input
                type="text"
                name="date"
                placeholder="Enter date"
                value={formData.date}
                onChange={handleChange}
                className="w-full bg-white text-xs px-3.5 py-2.5 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none shadow-2xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                URL
              </label>
              <input
                type="text"
                name="url"
                placeholder="Enter URL"
                value={formData.url}
                onChange={handleChange}
                className="w-full bg-white text-xs px-3.5 py-2.5 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none shadow-2xs"
              />
            </div>
          </div>

          {/* Form Row 3: From & To */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                From
              </label>
              <input
                type="text"
                name="from"
                value={formData.from}
                onChange={handleChange}
                className="w-full bg-white text-xs px-3.5 py-2.5 rounded-xl text-gray-800 focus:outline-none shadow-2xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                To
              </label>
              <input
                type="text"
                name="to"
                value={formData.to}
                onChange={handleChange}
                className="w-full bg-white text-xs px-3.5 py-2.5 rounded-xl text-gray-800 focus:outline-none shadow-2xs"
              />
            </div>
          </div>

          {/* Form Row 4: Offer */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Offer
            </label>
            <input
              type="text"
              name="offer"
              value={formData.offer}
              onChange={handleChange}
              className="w-full bg-white text-xs px-3.5 py-2.5 rounded-xl text-gray-800 focus:outline-none shadow-2xs"
            />
          </div>

          {/* Form Row 5: Description */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
              className="w-full bg-white text-xs p-3.5 rounded-xl text-gray-800 focus:outline-none resize-none shadow-2xs"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-3">
            <button
              type="submit"
              className="bg-[#FF9838] hover:bg-[#e0832d] text-white font-bold text-xs px-10 py-3 rounded-full shadow-md transition-all active:scale-95 cursor-pointer"
            >
              Add Voucher
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}