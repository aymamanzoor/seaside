import React from "react";
import VoucherCard from "./VoucherCard";

export default function VoucherGrid({
  vouchers,
  onSelectVoucher,
  onEditVoucher,
  onDeleteVoucher,
}) {
  if (!vouchers || vouchers.length === 0) {
    return (
      <div className="bg-white/30 rounded-2xl p-12 text-center text-white font-semibold backdrop-blur-xs">
        No vouchers found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 auto-rows-max items-start h-full overflow-y-auto pr-1">
      {vouchers.map((voucher) => (
        <VoucherCard
          key={voucher.id}
          voucher={voucher}
          onSelect={onSelectVoucher} // <--- Passes onSelectVoucher down
          onEdit={onEditVoucher}
          onDelete={onDeleteVoucher}
        />
      ))}
    </div>
  );
}