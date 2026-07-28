import Navbar from "../components/Navbar";

function Dashboard() {
  const stats = [
    // Row 1: Users
    { title: "Total User", value: "20" },
    { title: "Active User", value: "12" },
    { title: "Block User", value: "08" },
    // Row 2: Companies
    { title: "Total Companies", value: "20" },
    { title: "Approved Companies", value: "10" },
    { title: "Pending Companies", value: "10" },
    // Row 3: Vouchers
    { title: "Total Vouchers", value: "12" },
    { title: "Approved Vouchers", value: "15" },
    { title: "Pending Vouchers", value: "20" },
  ];

  return (
    <div className="bg-[#3DDED0] h-screen w-full flex flex-col overflow-hidden">
      <Navbar />

      <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-4 flex-1 flex flex-col">
        {/* Title */}
        <h1 className="font-Lato font-medium text-2xl sm:text-3xl text-white underline underline-offset-4 mb-4">
          Dashboard
        </h1>

        {/* Fits screen height dynamically without scrolling */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 pb-4">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl sm:rounded-3xl p-5 shadow-sm flex flex-col justify-center"
            >
              <h2 className="font-Inter font-semibold text-gray-500 text-base sm:text-lg mb-1">
                {item.title}
              </h2>
              <p className="font-Lato font-bold text-black text-3xl sm:text-4xl">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;