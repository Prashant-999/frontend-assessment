import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LoginPage } from "./pages/LoginPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ManagementPage } from "./pages/ManagementPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route
          path="/institute"
          element={<ManagementPage title="Institute Management" />}
        />
        <Route
          path="/users"
          element={<ManagementPage title="User Management" />}
        />
        <Route
          path="/roles"
          element={<ManagementPage title="Roles & Permissions" />}
        />
        <Route
          path="/config"
          element={<ManagementPage title="Configuration" />}
        />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
