// src/pages/Users/UsersPage.jsx
import { useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Table from "../../components/Table";
import UserHeader from "./components/UserHeader";

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const location = useLocation();

  // Determine current filter directly from the URL route
  const getFilterFromPath = () => {
    if (location.pathname === "/user/active") return "Active";
    if (location.pathname === "/user/block" || location.pathname === "/user/blocked") return "Blocked";
    return "All";
  };

  const currentFilter = getFilterFromPath();

  // Dynamic Page Title
  const getPageTitle = () => {
    if (currentFilter === "Active") return "Active Users";
    if (currentFilter === "Blocked") return "Blocked Users";
    return "All Users";
  };

  return (
    <div className="bg-[#3DDED0] h-screen w-full flex flex-col overflow-hidden">
      {/* Top Navigation Bar */}
      <Navbar />

      {/* Page Title & Search Bar */}
      <UserHeader 
        title={getPageTitle()} 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
      />

      {/* Main Table Section */}
      <div className="flex-1 mx-4 lg:mx-8 mb-6 overflow-hidden flex flex-col">
        <Table searchTerm={searchTerm} statusFilter={currentFilter} />
      </div>
    </div>
  );
}