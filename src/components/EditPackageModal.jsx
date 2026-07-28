// components/EditPackageModal.jsx
import React, { useState, useEffect } from "react";
import { Plus } from "lucide-react";

export default function EditPackageModal({
  isOpen,
  packageData,
  onClose,
  onSave,
}) {
  const [packageName, setPackageName] = useState("");
  const [packagePrice, setPackagePrice] = useState("");
  const [secondLine, setSecondLine] = useState("");
  const [descriptions, setDescriptions] = useState(["", "", ""]);

  useEffect(() => {
    if (packageData) {
      setPackageName(packageData.title || "");
      setPackagePrice(packageData.price || "");
      setSecondLine(packageData.billingCycle || "");
      setDescriptions(
        packageData.features?.length > 0 ? [...packageData.features] : ["", "", ""]
      );
    }
  }, [packageData]);

  if (!isOpen) return null;

  const handleDescriptionChange = (index, value) => {
    const updated = [...descriptions];
    updated[index] = value;
    setDescriptions(updated);
  };

  const handleAddDescriptionField = () => {
    setDescriptions((prev) => [...prev, ""]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      id: packageData.id,
      title: packageName,
      price: packagePrice,
      billingCycle: secondLine,
      features: descriptions.filter((d) => d.trim() !== ""),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-3">
      <div className="w-full max-w-md rounded-3xl bg-[#F4F4F4] px-6 py-5 shadow-2xl transition-all">
        <h2 className="mb-3 text-center text-xl font-bold text-black">
          Edit Packages
        </h2>

        <form onSubmit={handleSubmit} className="space-y-2.5">
          <div>
            <label className="mb-1 block text-[11px] font-semibold text-black">
              Package Name
            </label>
            <input
              type="text"
              placeholder="Enter Name"
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
              className="h-9 w-full rounded-xl bg-white px-3 text-xs text-gray-800 outline-none shadow-xs"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-black">
              Package Price
            </label>
            <input
              type="text"
              placeholder="Enter Price"
              value={packagePrice}
              onChange={(e) => setPackagePrice(e.target.value)}
              className="h-9 w-full rounded-xl bg-white px-3 text-xs text-gray-800 outline-none shadow-xs"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-black">
              Second Line
            </label>
            <input
              type="text"
              placeholder="Enter Second Line"
              value={secondLine}
              onChange={(e) => setSecondLine(e.target.value)}
              className="h-9 w-full rounded-xl bg-white px-3 text-xs text-gray-800 outline-none shadow-xs"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="text-[11px] font-semibold text-black">
                Description
              </label>
              <button
                type="button"
                onClick={handleAddDescriptionField}
                className="flex items-center gap-1 rounded-full bg-[#FE9D33] px-2 py-0.5 text-[9px] font-semibold text-white shadow-xs"
              >
                <Plus size={10} />
                <span>Add</span>
              </button>
            </div>

            <div className="space-y-2">
              {descriptions.map((desc, idx) => (
                <input
                  key={idx}
                  type="text"
                  placeholder="Enter Description ......."
                  value={desc}
                  onChange={(e) => handleDescriptionChange(idx, e.target.value)}
                  className="h-9 w-full rounded-xl bg-white px-3 text-xs text-gray-800 outline-none shadow-xs"
                />
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 w-28 rounded-full border border-gray-200 bg-white text-xs font-semibold text-black shadow-xs hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 w-32 rounded-full bg-[#F5D7A1] text-xs font-semibold text-black shadow-xs hover:bg-[#ebd097]"
            >
              Save Package
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}