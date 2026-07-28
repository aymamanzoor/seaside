import React, { useState } from "react";
import Navbar from "../components/Navbar";
import RevenueHeader from "../components/RevenueHeader";
import RevenueTable from "../components/RevenueTable";
import RevenueFilterModal from "../components/RevenueFilterModal";

const initialRevenueData = [
  {
    id: 1,
    name: "Wade Warren",
    email: "michelle.rivera@example.com",
    date: "2012-10-28",
    displayDate: "10/28/12",
    amount: "£450",
    value: 450,
  },
  {
    id: 2,
    name: "Esther Howard",
    email: "felicia.reid@example.com",
    date: "2015-08-21",
    displayDate: "8/21/15",
    amount: "£360",
    value: 360,
  },
  {
    id: 3,
    name: "Brooklyn Simmons",
    email: "sara.cruz@example.com",
    date: "2016-10-11",
    displayDate: "10/11/16",
    amount: "£500",
    value: 500,
  },
  {
    id: 4,
    name: "Jenny Wilson",
    email: "jackson.graham@example.com",
    date: "2017-08-15",
    displayDate: "8/15/17",
    amount: "£150",
    value: 150,
  },
];

export default function Revenue() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Applied Filter States
  const [appliedStartDate, setAppliedStartDate] = useState("");
  const [appliedEndDate, setAppliedEndDate] = useState("");

  // Handle Modal Actions
  const handleApplyFilter = (e) => {
    e.preventDefault();
    setAppliedStartDate(startDate);
    setAppliedEndDate(endDate);
    setIsFilterOpen(false);
  };

  const handleCancelFilter = () => {
    setStartDate(appliedStartDate);
    setEndDate(appliedEndDate);
    setIsFilterOpen(false);
  };

  // Filter list based on search term & date range
  const filteredData = initialRevenueData.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStartDate = appliedStartDate
      ? new Date(item.date) >= new Date(appliedStartDate)
      : true;

    const matchesEndDate = appliedEndDate
      ? new Date(item.date) <= new Date(appliedEndDate)
      : true;

    return matchesSearch && matchesStartDate && matchesEndDate;
  });

  // Calculate total amount
  const totalAmount = filteredData.reduce((acc, item) => acc + item.value, 0);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#3DDED0] flex flex-col justify-between pb-6">
      {/* Navbar Area */}
      <div className="flex-shrink-0">
        <Navbar />
      </div>

      {/* Main Content Area */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-6 pt-6 lg:px-12">
        <RevenueHeader
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onOpenFilter={() => setIsFilterOpen(true)}
        />

        <RevenueTable data={filteredData} totalAmount={totalAmount} />
      </main>

      {/* Filter Modal */}
      <RevenueFilterModal
        isOpen={isFilterOpen}
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
        onApply={handleApplyFilter}
        onCancel={handleCancelFilter}
      />
    </div>
  );
}