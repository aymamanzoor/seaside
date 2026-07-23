import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Users from "./pages/Users";
import Company from "./pages/Company";
import Vouchers from "./pages/Vouchers"; // 1. Import Vouchers page

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Route */}
        <Route path="/" element={<Login />} />

        {/* Main Application Routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/company" element={<Company />} />
        <Route path="/vouchers" element={<Vouchers />} /> {/* 2. Added Vouchers Route */}

        {/* Users Routes - Captures /user, /user/active, /user/block */}
        <Route path="/user/*" element={<Users />} />

        {/* Fallback Wildcard */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;