import { useState, useRef, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

import title from "../assets/title.png";
import dashIcon from "../assets/dashIcon.png";
import company from "../assets/company.png";
import user from "../assets/user.png";
import setting from "../assets/setting.png";
import voucher from "../assets/voucher.png";

// Import your icon assets (replace paths if needed)

import packageIcon from "../assets/packages.png"; 
import revenueIcon from "../assets/revenue.png";
import logoutIcon from "../assets/logout.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [settingsHovered, setSettingsHovered] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const userRef = useRef(null);

  const isUserActive = location.pathname.startsWith("/user");
  const isSettingsActive =
    location.pathname.startsWith("/setting") ||
    location.pathname.startsWith("/packages") ||
    location.pathname.startsWith("/revenue");

  useEffect(() => {
    function handleClickOutside(event) {
      if (userRef.current && !userRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Settings dropdown configuration matching the screenshot layout
  const settingsSubItems = [
    { name: "Settings", icon: setting, path: "/setting", isBold: true },
    { name: "Packages", icon: packageIcon, path: "/packages", isBold: true },
    { name: "Revenue", icon: revenueIcon, path: "/revenue", isMuted: true },
    { name: "Logout", icon: logoutIcon, path: "/logout", isAction: true, isMuted: true },
  ];

  const navItem = [
    { name: "Dashboard", icon: dashIcon, path: "/dashboard" },
    {
      name: "Users",
      icon: user,
      path: "/user",
      hasDropdown: true,
      subItems: [
        { name: "Active", path: "/user/active" },
        { name: "Block", path: "/user/block" },
      ],
    },
    { name: "Company", icon: company, path: "/company" },
    { name: "Vouchers", icon: voucher, path: "/vouchers" },
    {
      name: "Settings",
      icon: setting,
      path: "/setting",
      hasDropdown: true,
      subItems: settingsSubItems,
    },
  ];

  const handleSettingsClick = (sub) => {
    if (sub.isAction && sub.name === "Logout") {
      navigate("/login");
    } else {
      navigate(sub.path);
    }
  };

  return (
    <nav className="mx-4 mt-4 rounded-2xl bg-[#FE9D33] px-6 py-3 lg:mx-8">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <img
          src={title}
          alt="Logo"
          className="w-[120px] object-contain cursor-pointer"
          onClick={() => navigate("/dashboard")}
        />

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6">
          {navItem.map((item) => {
            // USERS (Original Click Toggle with Chevron)
            if (item.name === "Users") {
              const isSelected = isUserActive || userDropdownOpen;

              return (
                <div key={item.name} className="relative" ref={userRef}>
                  <button
                    type="button"
                    className={`flex items-center gap-2 rounded-xl px-5 py-2.5 transition font-semibold text-sm ${
                      isSelected
                        ? "bg-[#3DDED0] text-gray-900 shadow-sm"
                        : "text-white hover:bg-white/10"
                    }`}
                    onClick={() => {
                      navigate(item.path);
                      setUserDropdownOpen((prev) => !prev);
                    }}
                  >
                    <img src={item.icon} alt={item.name} className="h-4 w-4" />
                    <span>{item.name}</span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 text-gray-700 ${
                        userDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute top-full left-0 mt-2 w-48 rounded-2xl bg-white shadow-xl z-50 overflow-hidden border border-gray-100 flex flex-col">
                      {item.subItems.map((sub, idx) => (
                        <NavLink
                          key={sub.name}
                          to={sub.path}
                          onClick={() => setUserDropdownOpen(false)}
                          className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition ${
                              idx < item.subItems.length - 1
                                ? "border-b border-dashed border-gray-200"
                                : ""
                            } ${
                              isActive
                                ? "text-gray-900 font-semibold bg-gray-50"
                                : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                            }`
                          }
                        >
                          <img
                            src={user}
                            alt={sub.name}
                            className="h-4 w-4 grayscale opacity-60 object-contain"
                          />
                          <span>{sub.name}</span>
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            // SETTINGS (Hover Dropdown matching image styling)
            if (item.name === "Settings") {
              const isSelected = isSettingsActive || settingsHovered;

              return (
                <div
                  key={item.name}
                  className="relative py-2"
                  onMouseEnter={() => setSettingsHovered(true)}
                  onMouseLeave={() => setSettingsHovered(false)}
                >
                  <button
                    type="button"
                    onClick={() => navigate(item.path)}
                    className={`flex items-center gap-2 rounded-xl px-5 py-2.5 transition font-semibold text-sm ${
                      isSelected
                        ? "bg-[#3DDED0] text-gray-900 shadow-sm"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    <img src={item.icon} alt={item.name} className="h-4 w-4" />
                    <span>{item.name}</span>
                  </button>

                  {/* Dropdown Card */}
                  {settingsHovered && (
                    <div className="absolute top-full right-0 mt-1 w-44 rounded-[22px] bg-white shadow-xl z-50 overflow-hidden border border-gray-100 flex flex-col py-1.5 px-1">
                      {item.subItems.map((sub, idx) => (
                        <button
                          key={sub.name}
                          type="button"
                          onClick={() => handleSettingsClick(sub)}
                          className={`flex items-center gap-3 px-3 py-2.5 text-sm transition text-left w-full ${
                            idx < item.subItems.length - 1
                              ? "border-b border-dotted border-gray-200"
                              : ""
                          } ${
                            sub.isMuted
                              ? "text-gray-400 font-normal hover:bg-gray-50"
                              : "text-black font-bold hover:bg-gray-50"
                          }`}
                        >
                          <img
                            src={sub.icon}
                            alt={sub.name}
                            className={`h-4 w-4 object-contain ${
                              sub.isMuted ? "opacity-40 grayscale" : "opacity-80"
                            }`}
                          />
                          <span>{sub.name}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            // STANDARD LINKS
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-5 py-2.5 transition text-sm font-semibold ${
                    isActive
                      ? "bg-[#3DDED0] text-gray-900 shadow-sm"
                      : "text-white hover:bg-white/10"
                  }`
                }
              >
                <img src={item.icon} alt={item.name} className="h-4 w-4" />
                {item.name}
              </NavLink>
            );
          })}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="text-white lg:hidden focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mt-4 flex flex-col gap-2 lg:hidden pt-2 border-t border-white/20">
          {navItem.map((item) => (
            <div key={item.name}>
              <NavLink
                to={item.path}
                onClick={() => !item.hasDropdown && setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3 font-medium transition ${
                    isActive ||
                    (item.name === "Users" && isUserActive) ||
                    (item.name === "Settings" && isSettingsActive)
                      ? "bg-[#3DDED0] text-gray-900"
                      : "text-white hover:bg-white/10"
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <img src={item.icon} alt={item.name} className="h-5 w-5" />
                  {item.name}
                </div>
              </NavLink>

              {/* Mobile Sub-items */}
              {item.hasDropdown && (
                <div className="ml-8 mt-1 flex flex-col gap-1 border-l-2 border-white/30 pl-3">
                  {item.subItems.map((sub) => (
                    <button
                      key={sub.name}
                      onClick={() => {
                        setMenuOpen(false);
                        handleSettingsClick(sub);
                      }}
                      className="py-2 text-left text-sm font-medium transition text-white/80 hover:text-white"
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;