// src/pages/Users/components/UserHeader.jsx
import React from "react";
import UserSearchInput from "./UserSearchInput";

export default function UserHeader({ title, searchTerm, setSearchTerm }) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between px-8 lg:px-12 py-3 gap-4 shrink-0">
      <h1 className="font-Lato font-medium text-2xl sm:text-3xl text-white underline  underline-offset-4  mb-2">
        {title}
      </h1>

      <UserSearchInput 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
      />
    </div>
  );
}