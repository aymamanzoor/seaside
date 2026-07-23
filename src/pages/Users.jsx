import { useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Table from "../components/Table";
import search from "../assets/search.png";

function Users() {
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
      <div className="flex flex-col sm:flex-row items-center justify-between px-8 lg:px-12 py-3 gap-4 shrink-0">
        <h1 className="font-Lato font-medium text-2xl text-[#FFFFFF] border-b-2 border-white pb-1">
          {getPageTitle()}
        </h1>

        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Search here..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-white rounded-full py-2.5 pl-6 pr-12 w-full text-sm text-gray-700 outline-none shadow-sm placeholder-gray-400"
          />
          <button
            type="button"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 flex justify-center items-center h-8 w-8 bg-[#3DDED0] hover:bg-[#34c3b6] rounded-full transition-colors cursor-pointer"
          >
            <img src={search} alt="Search" className="h-3.5 w-3.5 object-contain" />
          </button>
        </div>
      </div>

      {/* Main Table Section */}
      <div className="flex-1 mx-4 lg:mx-8 mb-6 overflow-hidden flex flex-col">
        <Table searchTerm={searchTerm} statusFilter={currentFilter} />
      </div>
    </div>
  );
}

export default Users;