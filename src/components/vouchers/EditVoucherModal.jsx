import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import { Plus, X } from "lucide-react";

export default function EditVoucherModal({ isOpen, voucher, onClose, onSave }) {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    url: "",
    offer: "",
  });

  const [companyImagePreview, setCompanyImagePreview] = useState(null);
  const [voucherImagePreview, setVoucherImagePreview] = useState(null);

  // Sync form state when voucher prop changes
  useEffect(() => {
    if (voucher) {
      setFormData({
        title: voucher.companyName || "",
        location: voucher.address || "",
        url: voucher.url || "",
        offer: voucher.discountTag || "",
      });
      setCompanyImagePreview(voucher.imageUrl || null);
      setVoucherImagePreview(voucher.imageUrl || null);
    }
  }, [voucher]);

  if (!isOpen || !voucher) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCompanyImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setCompanyImagePreview(URL.createObjectURL(file));
  };

  const handleVoucherImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setVoucherImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...voucher,
      companyName: formData.title,
      address: formData.location,
      url: formData.url,
      discountTag: formData.offer,
      imageUrl: voucherImagePreview || companyImagePreview || voucher.imageUrl,
    });
    onClose();
  };

  return ReactDOM.createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-[9999] p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#F4F4F6] rounded-[36px] px-8 py-7 w-full max-w-[560px] shadow-2xl relative my-auto border border-white/20 animate-in fade-in zoom-in-95 duration-150"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-700 transition cursor-pointer p-1"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">
          Edit Voucher
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4 mb-2">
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
                  <div className="bg-[#FFA438] text-white p-3 rounded-full">
                    <Plus className="w-6 h-6 stroke-[3]" />
                  </div>
                )}
              </label>
              <span className="text-[11px] font-medium text-gray-400 mt-1.5">
                Company Image
              </span>
            </div>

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
                  <div className="bg-[#FFA438] text-white p-3 rounded-full">
                    <Plus className="w-6 h-6 stroke-[3]" />
                  </div>
                )}
              </label>
              <span className="text-[11px] font-medium text-gray-400 mt-1.5">
                Voucher Image
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full bg-white text-xs px-3.5 py-2.5 rounded-xl text-gray-800 focus:outline-none shadow-2xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full bg-white text-xs px-3.5 py-2.5 rounded-xl text-gray-800 focus:outline-none shadow-2xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                URL
              </label>
              <input
                type="text"
                name="url"
                value={formData.url}
                onChange={handleChange}
                className="w-full bg-white text-xs px-3.5 py-2.5 rounded-xl text-gray-800 focus:outline-none shadow-2xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Offer / Tag
              </label>
              <input
                type="text"
                name="offer"
                value={formData.offer}
                onChange={handleChange}
                className="w-full bg-white text-xs px-3.5 py-2.5 rounded-xl text-gray-800 focus:outline-none shadow-2xs"
              />
            </div>
          </div>

          <div className="pt-3 flex justify-center">
            <button
              type="submit"
              className="bg-[#FFA438] hover:bg-[#e08f2e] text-white font-bold text-xs px-10 py-3.5 rounded-2xl transition cursor-pointer shadow-md active:scale-95"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}