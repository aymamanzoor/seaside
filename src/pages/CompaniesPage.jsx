import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Header from "../components/companies/Header";
import Toolbar from "../components/companies/Toolbar";
import CompanyGrid from "../components/companies/CompanyGrid";
import CompanyDetail from "../components/companies/CompanyDetail";
import AddCompanyModal from "../components/companies/AddCompanyModal";
import FilterModal from "../components/companies/FilterModal";

import buildingImg from "../assets/card1.png";
import buildingImg1 from "../assets/card2.png";
import buildingImg2 from "../assets/card3.png";

const INITIAL_COMPANIES = [
  // --- Basic Plan Companies ---
  {
    id: 1,
    name: "The Walt Disney Company",
    email: "disney@zoomit.com",
    status: "Approved",
    plan: "Basic Plan",
    imageUrl: buildingImg,
  },
  {
    id: 2,
    name: "Saneisha Na...",
    email: "nesmithjadesia99@gmail.com",
    status: "Approved",
    plan: "Basic Plan",
    imageUrl: buildingImg1,
  },
  {
    id: 3,
    name: "Acme Corp",
    email: "acme@business.com",
    status: "Approved",
    plan: "Basic Plan",
    imageUrl: buildingImg2,
  },
  {
    id: 4,
    name: "Zulauf Group",
    email: "zulauf@hotmail.com",
    status: "Disapproved",
    plan: "Basic Plan",
    imageUrl: buildingImg,
  },

  // --- Standard Plan Companies ---
  {
    id: 5,
    name: "Wintheiser LLC",
    email: "kate452@hotmail.com",
    status: "Approved",
    plan: "Standard Plan",
    imageUrl: buildingImg1,
  },
  {
    id: 6,
    name: "Barone LLC.",
    email: "kate452@hotmail.com",
    status: "Disapproved",
    plan: "Standard Plan",
    imageUrl: buildingImg,
  },
  {
    id: 7,
    name: "Delta - Delta Corporation",
    email: "kate452@hotmail.com",
    status: "Approved",
    plan: "Standard Plan",
    imageUrl: buildingImg2,
  },

  // --- Premium Plan Companies ---
  {
    id: 8,
    name: "Global Enterprise Ltd.",
    email: "contact@globalent.com",
    status: "Approved",
    plan: "Premium Plan",
    imageUrl: buildingImg2,
  },
  {
    id: 9,
    name: "Apex Holdings",
    email: "support@apex.com",
    status: "Disapproved",
    plan: "Premium Plan",
    imageUrl: buildingImg1,
  },
];

export default function CompaniesPage() {
  const [companies, setCompanies] = useState(INITIAL_COMPANIES);
  const [activeTab, setActiveTab] = useState("approved"); // 'approved', 'pending', or 'disapproved'
  const [activePlan, setActivePlan] = useState("Standard"); // 'Basic', 'Standard', 'Premium'
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);

  // Handle adding a new company from the modal
  const handleAddCompanySubmit = (formData) => {
    const newCompany = {
      id: Date.now(),
      name: formData.businessName || "New Company",
      email: formData.emailAddress || "info@company.com",
      status: "Approved",
      plan: `${formData.paymentType || activePlan} Plan`,
      imageUrl: formData.image ? URL.createObjectURL(formData.image) : buildingImg,
    };

    setCompanies((prev) => [newCompany, ...prev]);
  };

  // Handle apply from FilterModal
  const handleApplyFilterModal = ({ filterBy }) => {
    const filterLower = filterBy.toLowerCase();

    if (["basic", "standard", "premium"].includes(filterLower)) {
      setActivePlan(filterBy);
    } else if (["pending", "disapproved", "approved"].includes(filterLower)) {
      setActiveTab(filterLower);
    }
  };

  // Filter Logic handling search, status tabs, and plan tiers
  const filteredCompanies = companies.filter((item) => {
    // 1. Search Query Match
    const searchLower = searchQuery.toLowerCase().trim();
    const matchesSearch =
      item.name.toLowerCase().includes(searchLower) ||
      item.email.toLowerCase().includes(searchLower);

    // 2. Tab Status Match
    const currentTab = activeTab.toLowerCase().trim();
    const companyStatus = item.status.toLowerCase().trim();

    let matchesTab = false;
    if (currentTab === "approved") {
      matchesTab = companyStatus === "approved";
    } else if (currentTab === "pending" || currentTab === "disapproved") {
      matchesTab = companyStatus === "disapproved" || companyStatus === "pending";
    } else {
      matchesTab = companyStatus === currentTab;
    }

    // 3. Plan Tier Match
    const matchesPlan = item.plan
      .toLowerCase()
      .includes(activePlan.toLowerCase().trim());

    return matchesSearch && matchesTab && matchesPlan;
  });

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#3CD2C4] flex flex-col pb-6">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Container */}
      <main className="max-w-[1400px] w-full mx-auto mt-4 px-4 lg:px-8 flex-1 flex flex-col min-h-0 overflow-hidden">
        {/* Conditional Rendering: Detail View vs Grid View */}
        {selectedCompany ? (
          <CompanyDetail
            company={selectedCompany}
            onBack={() => setSelectedCompany(null)}
          />
        ) : (
          <>
            {/* Header with activeTab passed dynamically */}
            <Header
              activeTab={activeTab}
              onAddCompany={() => setIsModalOpen(true)}
            />

            <Toolbar
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              activePlan={activePlan}
              setActivePlan={setActivePlan}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onOpenFilterModal={() => setIsFilterModalOpen(true)}
            />

            {/* Grid Container */}
            <div className="flex-1 min-h-0 overflow-hidden mt-3">
              <CompanyGrid
                companies={filteredCompanies}
                onSelectCompany={(company) => setSelectedCompany(company)}
              />
            </div>
          </>
        )}
      </main>

      {/* Add Company Modal Component */}
      <AddCompanyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddCompanySubmit}
      />

      {/* Filter Popover Modal Component */}
      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        onApply={handleApplyFilterModal}
        initialFilterBy={activeTab === "pending" ? "Pending" : activePlan}
        initialType="Active"
      />
    </div>
  );
}