import { useState, useRef, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, LogOut } from "lucide-react";

import title from "../assets/title.png";
import dashIcon from "../assets/dashIcon.png";
import company from "../assets/company.png";
import user from "../assets/user.png";
import setting from "../assets/setting.png";
import voucher from "../assets/voucher.png";

// Import icon assets
import packageIcon from "../assets/packages.png";
import revenueIcon from "../assets/revenue.png";
import logoutIcon from "../assets/logout.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [settingsHovered, setSettingsHovered] = useState(false);

  // Logout Modal State
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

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

  // Settings dropdown items
  const settingsSubItems = [
    { name: "Settings", icon: setting, path: "/setting" },
    { name: "Packages", icon: packageIcon, path: "/packages" },
    { name: "Revenue", icon: revenueIcon, path: "/revenue" },
    { name: "Logout", icon: logoutIcon, path: "/logout", isAction: true },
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

  const handleSettingsClick = (e, sub) => {
    setSettingsHovered(false);
    if (sub.isAction && sub.name === "Logout") {
      e.preventDefault();
      setIsLogoutModalOpen(true);
    }
  };

  const handleConfirmLogout = () => {
    setIsLogoutModalOpen(false);
    navigate("/");
  };

  // Helper class for icon dynamic coloring (Dark icon when active, Crisp White when inactive)
  const getIconClass = (isSelected) =>
    `h-4 w-4 object-contain transition-all ${
      isSelected ? "brightness-0 opacity-80" : "brightness-0 invert opacity-100"
    }`;

  return (
    <>
      {/* Outer Navbar Container with decreased corner roundness */}
      <nav className="mx-4 sm:mx-6 mt-4 mb-2 rounded-xl bg-[#FE9D33] px-5 sm:px-8 py-3 shadow-sm">
        <div className="flex items-center justify-between px-5 mr-25">
          
          {/* Logo */}
          <img
            src={title}
            alt="Seaside Vouchers"
            className="h-8 sm:h-9 md:h-10 w-auto object-contain cursor-pointer"
            onClick={() => navigate("/dashboard")}
          />

          {/* Desktop Menu - Adjusted roundness and item spacing */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-10">
            {navItem.map((item) => {
              // USERS DROPDOWN
              if (item.name === "Users") {
                const isSelected = isUserActive || userDropdownOpen;

                return (
                  <div key={item.name} className="relative" ref={userRef}>
                    <button
                      type="button"
                      className={`flex items-center gap-2 rounded-xl px-5 py-2.5 transition font-semibold text-sm xl:text-base ${
                        isSelected
                          ? "bg-[#3DDED0] text-gray-900 shadow-xs"
                          : "text-white hover:bg-white/10"
                      }`}
                      onClick={() => {
                        navigate(item.path);
                        setUserDropdownOpen((prev) => !prev);
                      }}
                    >
                      <img
                        src={item.icon}
                        alt={item.name}
                        className={getIconClass(isSelected)}
                      />
                      <span>{item.name}</span>
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-200 ${
                          isSelected ? "text-gray-800" : "text-white"
                        } ${userDropdownOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    {userDropdownOpen && (
                      <div className="absolute top-full left-0 mt-2 w-48 rounded-xl bg-white shadow-xl z-50 overflow-hidden border border-gray-100 flex flex-col">
                        {item.subItems.map((sub, idx) => (
                          <NavLink
                            key={sub.name}
                            to={sub.path}
                            onClick={() => setUserDropdownOpen(false)}
                            className={({ isActive }) =>
                              `flex items-center gap-3 px-4 py-2.5 text-sm transition ${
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

              // SETTINGS DROPDOWN
              if (item.name === "Settings") {
                const isSelected = isSettingsActive || settingsHovered;

                return (
                  <div
                    key={item.name}
                    className="relative py-1"
                    onMouseEnter={() => setSettingsHovered(true)}
                    onMouseLeave={() => setSettingsHovered(false)}
                  >
                    <button
                      type="button"
                      onClick={() => navigate(item.path)}
                      className={`flex items-center gap-2 rounded-xl px-5 py-2.5 transition font-semibold text-sm xl:text-base ${
                        isSelected
                          ? "bg-[#3DDED0] text-gray-900 shadow-xs"
                          : "text-white hover:bg-white/10"
                      }`}
                    >
                      <img
                        src={item.icon}
                        alt={item.name}
                        className={getIconClass(isSelected)}
                      />
                      <span>{item.name}</span>
                    </button>

                    {settingsHovered && (
                      <div className="absolute top-full right-0 mt-1 w-44 rounded-xl bg-white shadow-xl z-50 overflow-hidden border border-gray-100 flex flex-col py-1.5 px-1">
                        {item.subItems.map((sub, idx) => (
                          <NavLink
                            key={sub.name}
                            to={sub.path}
                            onClick={(e) => handleSettingsClick(e, sub)}
                            className={({ isActive }) =>
                              `flex items-center gap-3 px-3 py-2.5 text-sm transition text-left w-full ${
                                idx < item.subItems.length - 1
                                  ? "border-b border-dotted border-gray-200"
                                  : ""
                              } ${
                                isActive && !sub.isAction
                                  ? "text-gray-900 font-semibold bg-gray-50"
                                  : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                              }`
                            }
                          >
                            {({ isActive }) => (
                              <>
                                <img
                                  src={sub.icon}
                                  alt={sub.name}
                                  className={`h-4 w-4 object-contain transition-opacity ${
                                    isActive && !sub.isAction
                                      ? "opacity-100 grayscale-0"
                                      : "opacity-50 grayscale"
                                  }`}
                                />
                                <span>{sub.name}</span>
                              </>
                            )}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              // STANDARD NAV LINKS
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-xl px-5 py-2.5 transition text-sm xl:text-base font-semibold ${
                      isActive
                        ? "bg-[#3DDED0] text-gray-900 shadow-xs"
                        : "text-white hover:bg-white/10"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <img
                        src={item.icon}
                        alt={item.name}
                        className={getIconClass(isActive)}
                      />
                      {item.name}
                    </>
                  )}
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

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="mt-3 flex flex-col gap-2 lg:hidden pt-2 border-t border-white/20">
            {navItem.map((item) => (
              <div key={item.name}>
                <NavLink
                  to={item.path}
                  onClick={() => !item.hasDropdown && setMenuOpen(false)}
                  className={({ isActive }) => {
                    const isSelected =
                      isActive ||
                      (item.name === "Users" && isUserActive) ||
                      (item.name === "Settings" && isSettingsActive);
                    return `flex items-center justify-between rounded-xl px-4 py-3 font-medium transition ${
                      isSelected
                        ? "bg-[#3DDED0] text-gray-900"
                        : "text-white hover:bg-white/10"
                    }`;
                  }}
                >
                  {({ isActive }) => {
                    const isSelected =
                      isActive ||
                      (item.name === "Users" && isUserActive) ||
                      (item.name === "Settings" && isSettingsActive);
                    return (
                      <div className="flex items-center gap-3">
                        <img
                          src={item.icon}
                          alt={item.name}
                          className={`h-5 w-5 object-contain transition-all ${
                            isSelected
                              ? "brightness-0 opacity-80"
                              : "brightness-0 invert opacity-100"
                          }`}
                        />
                        {item.name}
                      </div>
                    );
                  }}
                </NavLink>

                {item.hasDropdown && (
                  <div className="ml-8 mt-1 flex flex-col gap-1 border-l-2 border-white/30 pl-3">
                    {item.subItems.map((sub) => (
                      <NavLink
                        key={sub.name}
                        to={sub.path}
                        onClick={(e) => {
                          setMenuOpen(false);
                          handleSettingsClick(e, sub);
                        }}
                        className={({ isActive }) =>
                          `py-2 text-left text-sm font-medium transition ${
                            isActive && !sub.isAction
                              ? "text-white font-bold"
                              : "text-white/80 hover:text-white"
                          }`
                        }
                      >
                        {sub.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </nav>

      {/* --- LOGOUT POPUP MODAL --- */}
      {isLogoutModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-sm rounded-3xl bg-white p-6 pt-11 text-center shadow-2xl transition-all">
            <div className="absolute -top-10 left-1/2 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full bg-[#EF4444] border-4 border-white shadow-lg">
              <LogOut size={32} className="text-white ml-1" />
            </div>

            <h3 className="mt-2 text-xl font-bold text-gray-900">Logout</h3>
            <p className="mt-3 text-xs font-medium text-gray-400 leading-relaxed px-2">
              If logged out, you will not be able to receive shift notifications to your phone, are you sure you'd like to proceed and continue logging out?
            </p>

            <div className="my-5 border-b border-dashed border-gray-200" />

            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setIsLogoutModalOpen(false)}
                className="h-10 w-28 rounded-full border border-gray-300 bg-white text-xs font-semibold text-gray-800 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmLogout}
                className="h-10 w-28 rounded-full bg-[#EF4444] text-xs font-semibold text-white hover:bg-red-600 transition shadow-xs"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;