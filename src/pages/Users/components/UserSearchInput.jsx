// src/pages/Users/components/UserSearchInput.jsx
import React from "react";
import search from "../../../assets/search.png";

export default function UserSearchInput({ searchTerm, setSearchTerm }) {
  return (
    <div className="flex items-center bg-white rounded-lg p-1 pl-6 w-full sm:w-80 shadow-xs">
      <input
        type="text"
        placeholder="Search here..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full bg-transparent text-xs font-medium text-gray-700 outline-none placeholder-gray-400 py-1.5"
      />
      <button
        type="button"
        className="flex justify-center items-center h-8 w-8 bg-[#3DDED0] hover:bg-[#34c3b6] rounded-lg transition-colors cursor-pointer shrink-0 ml-2"
      >
        <img
          src={search}
          alt="Search"
          className="h-3.5 w-3.5 rounded-lg object-contain brightness-0 invert"
        />
      </button>
    </div>
  );
}