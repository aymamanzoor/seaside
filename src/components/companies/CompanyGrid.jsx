import React from "react";
import CompanyCard from "./CompanyCard";

export default function CompanyGrid({ companies, onSelectCompany }) {
  if (!companies || companies.length === 0) {
    return (
      <div className="bg-white/30 rounded-2xl p-8 text-center text-white font-medium backdrop-blur-xs">
        No companies matching your filter criteria.
      </div>
    );
  }

  return (
    /* Added 'items-start' and 'auto-rows-max' so grid rows do NOT stretch vertically */
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3.5 auto-rows-max items-start h-full overflow-y-auto pr-1">
      {companies.map((company) => (
        <CompanyCard
          key={company.id}
          company={company}
          onSelect={onSelectCompany}
        />
      ))}
    </div>
  );
}