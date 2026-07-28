// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Page Components
import CompaniesPage from "./pages/CompaniesPage";
import UsersPage from "./pages/Users/UsersPage";
import VouchersPage from "./pages/VouchersPage";
// Other Pages
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Vouchers from "./pages/Vouchers";
import Packages from "./pages/Packages";
import Revenue from "./pages/Revenue";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Route */}
        <Route path="/" element={<Login />} />

        {/* Main Application Routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/company" element={<CompaniesPage />} />
        <Route path="/vouchers" element={<VouchersPage />} /> 
        <Route path="/packages" element={<Packages />} /> 
        <Route path="/revenue" element={<Revenue />} /> 

        {/* Settings Redirect */}
        <Route path="/setting" element={<Navigate to="/packages" replace />} />

        {/* Users Routes - Captures /user, /user/active, /user/block */}
        <Route path="/user/*" element={<UsersPage />} />

        {/* Fallback Wildcard */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;