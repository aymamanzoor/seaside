import React, { useState } from "react";
import Navbar from "../components/Navbar";
import VoucherHeader from "../components/vouchers/VoucherHeader";
import VoucherToolbar from "../components/vouchers/VoucherToolbar";
import VoucherGrid from "../components/vouchers/VoucherGrid";
import AddVoucherModal from "../components/vouchers/AddVoucherModal";
import EditVoucherModal from "../components/vouchers/EditVoucherModal";
import FilterModal from "../components/companies/FilterModal";
import VoucherDetailPage from "../components/vouchers/VoucherDetailPage";

// Separate view when category is "Leisure Home"
import LeisureHomeView from "../components/vouchers/LeisureHomeView";

import roomImg from "../assets/vcard1.png";
import parkImg from "../assets/vcard2.png";
import burgerImg from "../assets/vcard3.png";

const INITIAL_VOUCHERS = [
  // --- Approved Vouchers ---
  {
    id: 1,
    companyName: "The Walt Disney Company",
    address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
    url: "http://www.zoomit.com",
    status: "approved",
    category: "Home",
    plan: "Basic Plan",
    discountTag: "Up to 50% off!",
    brandLogoText: "ODEON",
    imageUrl: roomImg,
    date: "08/20/2024",
    rating: 4.5,
    title: "Tides of Joy: A Beach Day Escape",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
  },
  {
    id: 2,
    companyName: "Cineplex Cinema",
    address: "6391 Elgin St. Celina, Delaware 10299",
    url: "http://www.zoomit.com",
    status: "approved",
    category: "Home",
    plan: "Standard Plan",
    discountTag: "Off web price",
    brandLogoText: "ODEON",
    imageUrl: parkImg,
    date: "08/20/2024",
    rating: 4.5,
    title: "Tides of Joy: A Beach Day Escape",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
  },

  // --- Pending Vouchers ---
  {
    id: 3,
    companyName: "The Walt Disney Company",
    address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
    url: "http://www.zoomit.com",
    status: "pending",
    category: "Home",
    plan: "Basic Plan",
    discountTag: "Discounted Tickets",
    brandLogoText: "ODEON",
    imageUrl: roomImg,
    date: "08/20/2024",
    rating: 4.5,
    title: "Hotel Stay Special Offer",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
  },
  {
    id: 4,
    companyName: "The Walt Disney Company",
    address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
    url: "http://www.zoomit.com",
    status: "pending",
    category: "Home",
    plan: "Standard Plan",
    discountTag: "Up to 20% off hotel stays",
    brandLogoText: "ODEON",
    imageUrl: parkImg,
    date: "08/20/2024",
    rating: 4.5,
    title: "Theme Park Adventure Pass",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
  },
  {
    id: 5,
    companyName: "The Walt Disney Company",
    address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
    url: "http://www.zoomit.com",
    status: "pending",
    category: "Home",
    plan: "Premium Plan",
    discountTag: "5% off all dates",
    brandLogoText: "ODEON",
    imageUrl: burgerImg,
    date: "08/20/2024",
    rating: 4.5,
    title: "Gourmet Dining Experience",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
  },
];

export default function VouchersPage() {
  const [vouchers, setVouchers] = useState(INITIAL_VOUCHERS);
  const [activeTab, setActiveTab] = useState("approved");
  const [selectedCategory, setSelectedCategory] = useState("Home");
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedVoucher, setSelectedVoucher] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [editingVoucher, setEditingVoucher] = useState(null);

  const handleAddVoucherSubmit = (newVoucherData) => {
    const newVoucher = {
      id: Date.now(),
      companyName: newVoucherData.title || "New Company",
      address: newVoucherData.location || "Default Address",
      url: newVoucherData.url || "http://www.zoomit.com",
      status: "approved",
      category: newVoucherData.category || selectedCategory || "Home",
      plan: "Basic Plan",
      discountTag: newVoucherData.offer || "Off web price",
      brandLogoText: "ODEON",
      imageUrl: newVoucherData.voucherImagePreview || roomImg,
      date: newVoucherData.date || "08/20/2024",
      rating: 4.5,
      title: newVoucherData.title || "Voucher Title",
      description: newVoucherData.description || "No description provided.",
    };

    setVouchers((prev) => [newVoucher, ...prev]);
    setActiveTab("approved");
  };

  const handleSaveEditedVoucher = (updatedVoucher) => {
    setVouchers((prev) =>
      prev.map((v) => (v.id === updatedVoucher.id ? updatedVoucher : v))
    );
  };

  const handleDeleteVoucher = (voucherToDelete) => {
    if (window.confirm(`Delete voucher for "${voucherToDelete.companyName}"?`)) {
      setVouchers((prev) => prev.filter((v) => v.id !== voucherToDelete.id));
    }
  };

  // --- FILTER LOGIC FOR STANDARD VOUCHERS ---
  const filteredVouchers = vouchers.filter((item) => {
    // 1. Search Query Match
    const searchLower = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !searchLower ||
      item.companyName?.toLowerCase().includes(searchLower) ||
      item.address?.toLowerCase().includes(searchLower);

    // 2. Tab Match
    const currentTab = String(activeTab).toLowerCase().trim();
    const itemStatus = String(item.status || "").toLowerCase().trim();

    let matchesTab = false;
    if (currentTab.includes("pending")) {
      matchesTab = itemStatus.includes("pending") || itemStatus.includes("disapproved");
    } else if (currentTab.includes("approved")) {
      matchesTab = itemStatus.includes("approved");
    } else {
      matchesTab = itemStatus === currentTab;
    }

    // 3. Category Match
    const currentCategory = String(selectedCategory || "").toLowerCase().trim();
    const itemCategory = String(item.category || "").toLowerCase().trim();

    const matchesCategory =
      !currentCategory ||
      currentCategory === "all" ||
      itemCategory === currentCategory;

    return matchesSearch && matchesTab && matchesCategory;
  });

  // Calculate pending count dynamically
  const pendingCount = vouchers.filter((v) =>
    String(v.status).toLowerCase().includes("pending")
  ).length;

  // Render Detail Page if a voucher is selected
  if (selectedVoucher) {
    return (
      <VoucherDetailPage
        voucher={selectedVoucher}
        onBack={() => setSelectedVoucher(null)}
        onApprove={(v) => {
          setVouchers((prev) =>
            prev.map((item) => (item.id === v.id ? { ...item, status: "approved" } : item))
          );
          setSelectedVoucher(null);
        }}
        onReject={(v) => {
          setVouchers((prev) =>
            prev.map((item) => (item.id === v.id ? { ...item, status: "rejected" } : item))
          );
          setSelectedVoucher(null);
        }}
      />
    );
  }

  // Check if Leisure Home category is active (case-insensitive check)
  const isLeisureHomeSelected =
    String(selectedCategory).toLowerCase().trim() === "leisure home";

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#3CD2C4] flex flex-col pb-6">
      <Navbar />

      <main className="max-w-[1400px] w-full mx-auto mt-4 px-4 lg:px-8 flex-1 flex flex-col min-h-0 overflow-hidden">
        {isLeisureHomeSelected ? (
          /* Render Leisure Home View when category is selected */
          <LeisureHomeView
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onOpenAddModal={() => setIsAddModalOpen(true)}
            onOpenFilterModal={() => setIsFilterModalOpen(true)}
          />
        ) : (
          /* Standard Voucher Layout */
          <>
            <VoucherHeader
              activeTab={activeTab}
              onAddVoucher={() => setIsAddModalOpen(true)}
            />

            <VoucherToolbar
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onOpenFilterModal={() => setIsFilterModalOpen(true)}
              pendingCount={pendingCount}
            />

            <div className="flex-1 min-h-0 overflow-hidden mt-1">
              <VoucherGrid
                vouchers={filteredVouchers}
                onSelectVoucher={(v) => setSelectedVoucher(v)}
                onEditVoucher={(v) => setEditingVoucher(v)}
                onDeleteVoucher={handleDeleteVoucher}
              />
            </div>
          </>
        )}
      </main>

      <AddVoucherModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddVoucherSubmit}
      />

      <EditVoucherModal
        isOpen={Boolean(editingVoucher)}
        voucher={editingVoucher}
        onClose={() => setEditingVoucher(null)}
        onSave={handleSaveEditedVoucher}
      />

      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        onApply={(filterData) => console.log(filterData)}
      />
    </div>
  );
}