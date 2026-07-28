import React, { useState } from "react";
import Navbar from "../components/Navbar";
import PackageCard from "../components/PackageCard";
import EditPackageModal from "../components/EditPackageModal";
import DeletePackageModal from "../components/DeletePackageModal";

const initialPackages = [
  {
    id: "basic",
    title: "Basic Plan",
    price: "£30 + vat",
    billingCycle: "Per Month",
    contract: "(Based on 12m contract)",
    features: ["Unlimited Support", "5GB Server Space", "2 Users per Project"],
  },
  {
    id: "standard",
    title: "Standard Plan",
    price: "£70 + vat",
    billingCycle: "Per Month",
    contract: "(Based on 12m contract)",
    features: [
      "Unlimited Support",
      "10GB Server Space",
      "5 Users per Project",
      "Email Integration",
    ],
  },
  {
    id: "premium",
    title: "Premium Plan",
    price: "£150 + vat",
    billingCycle: "Per Month",
    contract: "(Based on 12m contract)",
    features: [
      "Unlimited Support",
      "25GB Server Space",
      "10 Users per Project",
      "Email Integration",
      "Unlimited Download",
    ],
  },
];

export default function Packages() {
  const [packages, setPackages] = useState(initialPackages);
  const [activeCardOptions, setActiveCardOptions] = useState(null);

  // Modals state
  const [editingPackage, setEditingPackage] = useState(null);
  const [deletingPackageId, setDeletingPackageId] = useState(null);

  const toggleOptions = (id) => {
    setActiveCardOptions((prev) => (prev === id ? null : id));
  };

  // --- HANDLERS ---
  const handleOpenEdit = (pkg) => {
    setEditingPackage(pkg);
    setActiveCardOptions(null);
  };

  const handleSavePackage = (updatedPkg) => {
    setPackages((prev) =>
      prev.map((pkg) => (pkg.id === updatedPkg.id ? { ...pkg, ...updatedPkg } : pkg))
    );
    setEditingPackage(null);
  };

  const handleOpenDelete = (pkgId) => {
    setDeletingPackageId(pkgId);
    setActiveCardOptions(null);
  };

  const handleConfirmDelete = () => {
    setPackages((prev) => prev.filter((pkg) => pkg.id !== deletingPackageId));
    setDeletingPackageId(null);
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#3DDED0] flex flex-col justify-between pb-8">
      <div className="flex-shrink-0">
        <Navbar />
      </div>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col mt-10 justify-center px-6 lg:px-12">
        <div className="absolute top-22 lg:top-35 left-6 lg:left-12 z-0">
          <h1 className="font-Lato font-medium text-2xl text-white underline">
            Packages
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {packages.map((pkg) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              isOptionsActive={activeCardOptions === pkg.id}
              onToggleOptions={toggleOptions}
              onOpenEdit={handleOpenEdit}
              onOpenDelete={handleOpenDelete}
            />
          ))}
        </div>
      </main>

      {/* Modals */}
      <EditPackageModal
        isOpen={Boolean(editingPackage)}
        packageData={editingPackage}
        onClose={() => setEditingPackage(null)}
        onSave={handleSavePackage}
      />

      <DeletePackageModal
        isOpen={Boolean(deletingPackageId)}
        onClose={() => setDeletingPackageId(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}