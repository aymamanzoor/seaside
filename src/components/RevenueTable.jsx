// components/RevenueTable.jsx
import React from "react";

export default function RevenueTable({ data, totalAmount }) {
  return (
    <div className="rounded-3xl bg-white p-6 lg:p-8 shadow-md">
      <div className="w-full overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-[#38BDF8] text-sm font-bold text-gray-900">
              <th className="pb-4 pl-2 font-bold">Company Name</th>
              <th className="pb-4 text-center font-bold">Company Email</th>
              <th className="pb-4 text-center font-bold">Date</th>
              <th className="pb-4 pr-2 text-right font-bold">
                Amount Received
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-dotted divide-gray-300 text-sm">
            {data.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50/50 transition">
                <td className="py-4 pl-2 font-medium text-[#3DDED0] cursor-pointer hover:underline">
                  {row.name}
                </td>
                <td className="py-4 text-center text-gray-800">{row.email}</td>
                <td className="py-4 text-center font-medium text-gray-800">
                  {row.displayDate}
                </td>
                <td className="py-4 pr-2 text-right font-semibold text-gray-900">
                  {row.amount}
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={4} className="py-8 text-center text-gray-500">
                  No revenue records found.
                </td>
              </tr>
            )}
          </tbody>

          <tfoot>
            <tr>
              <td colSpan={3}></td>
              <td className="pt-6 pr-2 text-right text-base font-bold text-gray-900">
                £{totalAmount}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}