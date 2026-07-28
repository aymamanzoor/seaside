import React, { useState, useRef } from "react";
import { Plus, ChevronDown, X } from "lucide-react";

export default function AddLeisureHomeModal({ isOpen, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    parkName: "",
    location: "",
    area: "",
    propertyType: "Touring caravan",
    multiUnits: "",
    condition: "",
    yearBuilt: "",
    bathRooms: "",
    bedRooms: "",
    berth: "",
    description: "",
  });

  // State for image previews
  const [propertyImages, setPropertyImages] = useState([]);
  const [floorPlanImages, setFloorPlanImages] = useState([]);
  const [isPropertyTypeOpen, setIsPropertyTypeOpen] = useState(false);

  // Hidden file input refs
  const propertyImageInputRef = useRef(null);
  const floorPlanInputRef = useRef(null);

  const propertyTypes = [
    "Touring caravan",
    "Static Caravan",
    "Park Home",
    "Lodge",
  ];

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePropertyImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newPreviews = files.map((file) => URL.createObjectURL(file));
    setPropertyImages((prev) => [...prev, ...newPreviews]);
  };

  const handleFloorPlanUpload = (e) => {
    const files = Array.from(e.target.files);
    const newPreviews = files.map((file) => URL.createObjectURL(file));
    setFloorPlanImages((prev) => [...prev, ...newPreviews]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({
        ...formData,
        images: propertyImages,
        floorPlans: floorPlanImages,
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 overflow-y-auto">
      {/* Modal Card Container */}
      <div className="relative w-full max-w-xl bg-white rounded-[36px] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="pt-6 pb-2 px-8 text-center relative shrink-0">
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">
            Add Leisure Home
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-6 text-gray-400 hover:text-gray-600 transition p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-1 overflow-y-auto px-8 pb-8 custom-scrollbar">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Top Property Images Picker */}
            <div className="grid grid-cols-3 gap-3 my-2">
              {propertyImages.slice(0, 2).map((imgSrc, idx) => (
                <div
                  key={idx}
                  className="h-28 rounded-2xl overflow-hidden shadow-xs border border-gray-100"
                >
                  <img
                    src={imgSrc}
                    alt={`Property ${idx}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

              {/* Default Mock Images if empty */}
              {propertyImages.length === 0 && (
                <>
                  <div className="h-28 rounded-2xl overflow-hidden bg-gray-100">
                    <img
                      src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=400&q=80"
                      alt="Property 1"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="h-28 rounded-2xl overflow-hidden bg-gray-100">
                    <img
                      src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=400&q=80"
                      alt="Property 2"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </>
              )}

              {/* Add Image Button */}
              <button
                type="button"
                onClick={() => propertyImageInputRef.current?.click()}
                className="h-28 rounded-2xl bg-gray-400/30 hover:bg-gray-400/40 transition flex items-center justify-center cursor-pointer border-2 border-dashed border-gray-300"
              >
                <div className="w-10 h-10 rounded-full bg-[#FF9838] flex items-center justify-center shadow-md">
                  <Plus className="w-6 h-6 text-white" />
                </div>
              </button>
              <input
                type="file"
                ref={propertyImageInputRef}
                onChange={handlePropertyImageUpload}
                multiple
                accept="image/*"
                className="hidden"
              />
            </div>

            {/* Form Fields - Grid Row 1 */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter title"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:bg-white focus:border-gray-300 placeholder:text-gray-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Price
                </label>
                <input
                  type="text"
                  name="price"
                  placeholder="4140 Parker Rd. Allentown, New..."
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:bg-white focus:border-gray-300 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Form Fields - Grid Row 2 */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Park Name
                </label>
                <input
                  type="text"
                  name="parkName"
                  placeholder="Enter date"
                  value={formData.parkName}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:bg-white focus:border-gray-300 placeholder:text-gray-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  placeholder="Enter URL"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:bg-white focus:border-gray-300 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Form Fields - Grid Row 3 */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Area
                </label>
                <input
                  type="text"
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:bg-white focus:border-gray-300"
                />
              </div>

              {/* Property Type Custom Dropdown */}
              <div className="relative">
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Property Type
                </label>
                <button
                  type="button"
                  onClick={() => setIsPropertyTypeOpen((prev) => !prev)}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs text-gray-800 flex items-center justify-between hover:bg-gray-100/80 transition cursor-pointer"
                >
                  <span>{formData.propertyType}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                </button>

                {/* Floating Dropdown List as seen in mockup */}
                {isPropertyTypeOpen && (
                  <div className="absolute left-0 right-0 top-full mt-1 bg-white rounded-2xl shadow-xl border border-gray-100 py-1 z-30 flex flex-col">
                    {propertyTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({
                            ...prev,
                            propertyType: type,
                          }));
                          setIsPropertyTypeOpen(false);
                        }}
                        className={`px-4 py-2 text-center text-xs font-semibold hover:bg-gray-50 transition cursor-pointer ${
                          formData.propertyType === type
                            ? "text-gray-900 font-bold"
                            : "text-gray-600"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Form Fields - Grid Row 4 */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Multi Units
                </label>
                <div className="relative">
                  <select
                    name="multiUnits"
                    value={formData.multiUnits}
                    onChange={handleChange}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs text-gray-800 outline-none appearance-none cursor-pointer"
                  >
                    <option value=""></option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Condition
                </label>
                <input
                  type="text"
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:bg-white focus:border-gray-300"
                />
              </div>
            </div>

            {/* Form Fields - Grid Row 5 */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Year Built
                </label>
                <input
                  type="text"
                  name="yearBuilt"
                  value={formData.yearBuilt}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:bg-white focus:border-gray-300"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Bath Rooms
                </label>
                <input
                  type="text"
                  name="bathRooms"
                  value={formData.bathRooms}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:bg-white focus:border-gray-300"
                />
              </div>
            </div>

            {/* Form Fields - Grid Row 6 */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Bed Rooms
                </label>
                <input
                  type="text"
                  name="bedRooms"
                  value={formData.bedRooms}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:bg-white focus:border-gray-300"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1">
                  Berth
                </label>
                <input
                  type="text"
                  name="berth"
                  value={formData.berth}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:bg-white focus:border-gray-300"
                />
              </div>
            </div>

            {/* Floor Plans Upload Section */}
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1">
                Floor Plans
              </label>
              <div className="grid grid-cols-3 gap-3">
                {floorPlanImages.slice(0, 2).map((imgSrc, idx) => (
                  <div
                    key={idx}
                    className="h-28 rounded-2xl overflow-hidden shadow-xs border border-gray-100"
                  >
                    <img
                      src={imgSrc}
                      alt={`Floor Plan ${idx}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}

                {/* Default Mock Floor Plans */}
                {floorPlanImages.length === 0 && (
                  <>
                    <div className="h-28 rounded-2xl overflow-hidden bg-gray-100">
                      <img
                        src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=400&q=80"
                        alt="Floorplan 1"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="h-28 rounded-2xl overflow-hidden bg-gray-100">
                      <img
                        src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=400&q=80"
                        alt="Floorplan 2"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => floorPlanInputRef.current?.click()}
                  className="h-28 rounded-2xl bg-gray-400/30 hover:bg-gray-400/40 transition flex items-center justify-center cursor-pointer border-2 border-dashed border-gray-300"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FF9838] flex items-center justify-center shadow-md">
                    <Plus className="w-6 h-6 text-white" />
                  </div>
                </button>
                <input
                  type="file"
                  ref={floorPlanInputRef}
                  onChange={handleFloorPlanUpload}
                  multiple
                  accept="image/*"
                  className="hidden"
                />
              </div>
            </div>

            {/* Description Area */}
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1">
                Description
              </label>
              <textarea
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-3 text-xs text-gray-800 outline-none resize-none focus:bg-white focus:border-gray-300"
              />
            </div>

            {/* Key Features Section */}
            <div>
              <label className="block text-xs font-bold text-gray-800 mb-1">
                Description
              </label>
              <div className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-8 flex flex-col items-center justify-center">
                <button
                  type="button"
                  className="w-10 h-10 rounded-full bg-[#FF9838] flex items-center justify-center shadow-md mb-2 hover:bg-[#e0832d] transition cursor-pointer"
                >
                  <Plus className="w-6 h-6 text-white" />
                </button>
                <span className="text-xs font-medium text-gray-500">
                  Add Key Features
                </span>
              </div>
            </div>

            {/* Submit Action Button */}
            <div className="pt-4 flex justify-center">
              <button
                type="submit"
                className="bg-[#FF9838] hover:bg-[#e0832d] text-white font-semibold text-xs px-10 py-3 rounded-2xl shadow-md transition-all active:scale-95 cursor-pointer"
              >
                Add Voucher
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}