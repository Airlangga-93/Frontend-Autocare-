import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Maintenance from "./pages/Services/Maintenance";
import Repair from "./pages/Services/Repair";
import Detailing from "./pages/Services/Detailing";
import Pricing from "./pages/Services/Pricing";
import Vision from "./pages/Services/Vision";
import Team from "./pages/Services/Team";
import Gallery from "./pages/Services/Gallery";
import Profile from "./pages/Services/Profile";
import History from "./pages/Services/History";
import AddVehicle from "./pages/Services/AddVehicle";
import Contact from "./pages/Contact";
import Login2 from "./pages/Login2";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./Layouts/MainLayouts";
import Dashboard from "./pages/Dashboard";
import Cars from "./pages/Cars";
import Settings from "./pages/Settings";
import ServiceCheckout from "./pages/ServiceCheckout";
import DetailingCatalog from "./pages/DetailingCatalog";
import DigitalScan from "./pages/Services/DigitalScan";
import Consultation from "./pages/Services/Consultation";
import ManageCars from "./pages/ManageCars"; 

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />

      {/* Services */}
      <Route path="/services/maintenance" element={<Maintenance />} />
      <Route path="/services/repair" element={<Repair />} />
      <Route path="/services/detailing" element={<Detailing />} />
      <Route path="/services/pricing" element={<Pricing />} />

      <Route path="/services/digital-scan" element={<DigitalScan />} />
      <Route path="/services/consultation" element={<Consultation />} />

      {/* About */}
      <Route path="/services/vision" element={<Vision />} />
      <Route path="/services/team" element={<Team />} />
      <Route path="/services/gallery" element={<Gallery />} />

      {/* Vehicle */}
      <Route path="/services/profile" element={<Profile />} />
      <Route path="/services/history" element={<History />} />
      <Route path="/services/addvehicle" element={<AddVehicle />} />

      {/* Contact */}
      <Route path="/contact" element={<Contact />} />

      {/* Login */}
      <Route path="/login" element={<Login2 />} />

      {/* Service Checkout */}
      <Route path="/checkout" element={<ServiceCheckout />} />
      <Route path="/detailing/catalog" element={<DetailingCatalog />} />

      {/* Protected Admin Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<MainLayout />}>
          {/* Index route untuk /admin */}
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="cars" element={<Cars />} />
          
          {/* DATA KENDARAAN PROTOCOL */}
          <Route path="data-kendaraan" element={<ManageCars />} />
          <Route path="settings" element={<Settings />} />
          
          {/* Fallback Admin agar tidak menumpuk URL */}
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Route>
      </Route>

      {/* Global Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;