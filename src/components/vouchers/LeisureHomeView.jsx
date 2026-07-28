import React, { useState, useRef, useEffect } from "react";
import { Plus, Search, SlidersHorizontal, ChevronDown, ChevronUp, MapPin, Bed } from "lucide-react";
import CategoryDropdown from "./CategoryDropdown"; // adjust import path as needed
import AddLeisureHomeModal from "./AddLeisureHomeModal"; // imported separate modal component

import leisureImg1 from "../../assets/vl1.png";
import leisureImg2 from "../../assets/vl2.png";
import leisureImg3 from "../../assets/vl3.png";

const INITIAL_PROPERTIES = [
  {
    id: 1,
    title: "Willerby Acorn",
    address: "4517 Washington Ave. Manchester, Kentucky 39495",
    bedrooms: "2 Bedrooms",
    price: "$12,000",
    imageUrl: leisureImg1,
    subCategory: "Real Estate",
  },
  {
    id: 2,
    title: "Willerby Acorn",
    address: "4517 Washington Ave. Manchester, Kentucky 39495",
    bedrooms: "2 Bedrooms",
    price: "$12,000",
    imageUrl: leisureImg2,
    subCategory: "Real Estate",
  },
  {
    id: 3,
    title: "Willerby Acorn",
    address: "4517 Washington Ave. Manchester, Kentucky 39495",
    bedrooms: "2 Bedrooms",
    price: "$12,000",
    imageUrl: leisureImg3,
    subCategory: "Real Estate",
  },
];

const SUB_CATEGORIES = ["Real Estate", "Caravans", "Lodge Sales", "Park Homes"];

export default function LeisureHomeView({
  selectedCategory,
  onSelectCategory,
  onOpenFilterModal,
}) {
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [selectedSubCat, setSelectedSubCat] = useState("Real Estate");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSubDropdownOpen, setIsSubDropdownOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsSubDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredProperties = properties.filter((item) => {
    const q = searchQuery.toLowerCase().trim();
    return (
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.address.toLowerCase().includes(q)
    );
  });

  const handleAddProperty = (newPropertyData) => {
    const newProperty = {
      id: Date.now(),
      title: newPropertyData.name || "Untitled Property",
      address: newPropertyData.location || "No Address Provided",
      bedrooms: `${newPropertyData.bedRooms || 0} Bedrooms`,
      price: newPropertyData.price ? `$${newPropertyData.price}` : "$0",
      imageUrl: newPropertyData.images?.[0] || leisureImg1,
      subCategory: newPropertyData.propertyType || "Real Estate",
    };

    setProperties((prev) => [newProperty, ...prev]);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden justify-between">
      {/* Top Header Row */}
      <div className="flex items-center justify-between mb-3 shrink-0">
        <h1 className="text-xl font-medium underline text-white tracking-tight underline-offset-4">
          Leisure Home
        </h1>
      </div>

      {/* Toolbar Row */}
      <div className="flex items-center justify-between gap-3 mb-4 shrink-0">
        {/* Left: Main Category Dropdown or Sub-Category */}
        <div className="flex items-center gap-3">
          {onSelectCategory && (
            <CategoryDropdown
              selectedCategory={selectedCategory}
              onSelectCategory={onSelectCategory}
            />
          )}

          {/* Sub-Category Filter */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsSubDropdownOpen((prev) => !prev)}
              className="bg-white rounded-2xl px-5 py-2.5 font-semibold text-gray-800 text-xs shadow-xs flex items-center justify-between min-w-[150px] hover:bg-gray-50 transition cursor-pointer"
            >
              <span>{selectedSubCat}</span>
              {isSubDropdownOpen ? (
                <ChevronUp className="w-3.5 h-3.5 text-gray-700 ml-2" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-gray-700 ml-2" />
              )}
            </button>

            {isSubDropdownOpen && (
              <div className="absolute left-0 top-full mt-1 w-44 bg-white rounded-2xl shadow-xl py-1.5 z-50 border border-gray-100 flex flex-col">
                {SUB_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedSubCat(cat);
                      setIsSubDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs font-semibold hover:bg-gray-50 transition cursor-pointer ${
                      selectedSubCat === cat ? "text-black font-bold" : "text-gray-700"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Controls: Search, Filter & Add Button */}
        <div className="flex items-center gap-3 flex-1 justify-end">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Searching..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white rounded-2xl pl-9 pr-10 py-2 text-xs font-medium text-gray-800 outline-none placeholder:text-gray-400 shadow-xs"
            />
            <button
              type="button"
              onClick={onOpenFilterModal}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 bg-cyan-500 text-white rounded-xl hover:bg-cyan-600 transition cursor-pointer"
            >
              <SlidersHorizontal className="w-3 h-3" />
            </button>
          </div>

          {/* Add Leisure Home Button triggers local modal */}
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 bg-[#FF9838] hover:bg-[#e0832d] text-white font-medium px-4 py-2 rounded-2xl text-xs shadow-md transition-all active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <span className="bg-white/20 p-0.5 rounded-full">
              <Plus className="w-3.5 h-3.5 text-white" />
            </span>
            Leisure Home
          </button>
        </div>
      </div>

      {/* Property Cards Grid */}
      <div className="flex-1 min-h-0 overflow-hidden">
        {filteredProperties.length === 0 ? (
          <div className="h-full bg-white/20 rounded-2xl flex items-center justify-center text-white font-medium text-sm">
            No properties found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProperties.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-[32px] p-2.5 shadow-md flex flex-col justify-between"
              >
                {/* Image Section */}
                <div className="relative h-36 w-full rounded-[24px] overflow-hidden mb-2">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />

                  {/* Brand Logo Badge */}
                  <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-md rounded-full w-9 h-9 flex items-center justify-center p-1 shadow-xs">
                    <span className="text-[8px] font-bold text-blue-900 leading-tight text-center">
                      Pleasure Beach
                    </span>
                  </div>

                  {/* Price Tag Badge */}
                  <div className="absolute bottom-2.5 right-2.5 bg-[#FF9838] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                    {item.price}
                  </div>
                </div>

                {/* Details Section */}
                <div className="px-1.5 flex flex-col justify-between">
                  <div className="mb-2">
                    <h3 className="text-sm font-bold text-gray-900 mb-0.5">
                      {item.title}
                    </h3>

                    {/* Address */}
                    <div className="flex items-center gap-1 text-gray-500 text-[10px] mb-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="truncate">{item.address}</span>
                    </div>

                    {/* Bedrooms */}
                    <div className="flex items-center gap-1 text-gray-700 text-[10px] font-medium">
                      <Bed className="w-3 h-3 shrink-0" />
                      <span>{item.bedrooms}</span>
                    </div>
                  </div>

                  {/* View Property Action Button */}
                  <button
                    type="button"
                    className="w-full bg-[#FF9838] hover:bg-[#e0832d] text-white font-medium py-2 rounded-2xl transition-all active:scale-[0.98] cursor-pointer text-xs shadow-xs"
                  >
                    View property
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Correct Add Leisure Home Modal */}
      <AddLeisureHomeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddProperty}
      />
    </div>
  );
}