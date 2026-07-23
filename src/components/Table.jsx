import { useState } from "react";

import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import logo4 from "../assets/logo4.png";
import logo5 from "../assets/logo5.png";
import logo3 from "../assets/logo3.png";

function Table({ searchTerm = "", statusFilter = "All" }) {
  const initialData = [
    {
      id: 1,
      logo: logo1,
      name: "Equinox",
      email: "equinox23@gmail.com",
      contact: "Esther Howard",
      number: "(219) 555-0114",
      status: "Active",
    },
    {
      id: 2,
      logo: logo2,
      name: "Ventana Culinaria",
      email: "ventana56@yahoo.com",
      contact: "Cameron Williamson",
      number: "(303) 555-0105",
      status: "Blocked",
    },
    {
      id: 3,
      logo: logo4,
      name: "zakkanoya",
      email: "guyhaxks34@gmail.com",
      contact: "Jenny Wilson",
      number: "(225) 555-0118",
      status: "Active",
    },
    {
      id: 4,
      logo: logo5,
      name: "IKEA",
      email: "gayhawkingh12@gmail.com",
      contact: "Floyd Miles",
      number: "(270) 555-0117",
      status: "Blocked",
    },
    {
      id: 5,
      logo: logo3,
      name: "Norway",
      email: "hawkingh12@gmail.com",
      contact: "William Kim",
      number: "(836) 921-2310",
      status: "Active",
    },
  ];

  const [tableData, setTableData] = useState(initialData);

  // Toggle status on button click
  const toggleStatus = (id) => {
    setTableData((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "Active" ? "Blocked" : "Active" }
          : item
      )
    );
  };

  // Filter dataset by search term AND navbar dropdown selection
  const filteredData = tableData.filter((item) => {
    // Status check
    const matchesStatus =
      statusFilter === "All" ||
      item.status.toLowerCase() === statusFilter.toLowerCase();

    // Search query check
    const query = searchTerm.toLowerCase();
    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.contact.toLowerCase().includes(query) ||
      item.email.toLowerCase().includes(query) ||
      item.number.includes(query);

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="w-full bg-white rounded-3xl shadow-lg overflow-hidden flex flex-col h-full">
      <div className="overflow-x-auto overflow-y-auto flex-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <table className="w-full text-left border-collapse min-w-[700px]">
          {/* Table Header */}
          <thead>
            <tr className="bg-[#F8F9FA] border-b border-gray-100 text-gray-800 sticky top-0 bg-white z-10">
              <th className="py-6 px-8 font-Lato font-bold text-xl sm:text-2xl">
                Business Name
              </th>
              <th className="py-6 px-6 font-Lato font-bold text-xl sm:text-2xl">
                Contact Name
              </th>
              <th className="py-6 px-6 font-Lato font-bold text-xl sm:text-2xl">
                Phone Number
              </th>
              <th className="py-6 px-8 font-Lato font-bold text-xl sm:text-2xl text-center">
                Status
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-gray-100">
            {filteredData.length > 0 ? (
              filteredData.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50/60 transition-colors">
                  <td className="py-5 px-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-gray-50 border border-gray-100 shrink-0 shadow-sm">
                        <img
                          src={row.logo}
                          alt={`${row.name} logo`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-base">
                          {row.name}
                        </h3>
                        <p className="text-xs text-gray-400 font-medium">
                          {row.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-5 px-6 font-Lato text-gray-700 text-base font-medium">
                    {row.contact}
                  </td>

                  <td className="py-5 px-6 font-Lato text-gray-700 text-base font-medium">
                    {row.number}
                  </td>

                  <td className="py-5 px-8 text-center">
                    <button
                      type="button"
                      onClick={() => toggleStatus(row.id)}
                      className={`inline-block w-24 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                        row.status === "Active"
                          ? "bg-[#E8F8D8] text-[#82C43C] border-[#82C43C] hover:bg-[#dff5cb]"
                          : "bg-[#FFEBEB] text-[#FF5B5B] border-[#FF5B5B] hover:bg-[#ffdcdc]"
                      }`}
                    >
                      {row.status}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="py-12 text-center text-gray-400 font-medium">
                  No users found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Table;