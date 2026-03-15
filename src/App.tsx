import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PortalLayout from './components/layout/PortalLayout';
import PortalSelection from './portals/auth/PortalSelection';
import CustomerLogin from './portals/auth/CustomerLogin';
import AgentLogin from './portals/auth/AgentLogin';
import AdminLogin from './portals/auth/AdminLogin';

// Customer Pages
import Discover from './portals/customer/Discover';
import MyTrips from './portals/customer/MyTrips';
import Wishlist from './portals/customer/Wishlist';
import CustomerProfile from './portals/customer/CustomerProfile';
import ItineraryBuilder from './portals/customer/ItineraryBuilder';

// Agent Pages
import AgentDashboard from './portals/agent/AgentDashboard';
import ClientList from './portals/agent/ClientList';
import BookingEngine from './portals/agent/BookingEngine';
import CommunicationHub from './portals/agent/CommunicationHub';
import CommissionTracker from './portals/agent/CommissionTracker';
import QuotationBuilder from './portals/agent/QuotationBuilder';
import AgentItineraryBuilder from './portals/agent/AgentItineraryBuilder';

// Admin Pages
import AdminDashboard from './portals/admin/AdminDashboard';
import AgentManagement from './portals/admin/AgentManagement';
import Financials from './portals/admin/Financials';
import Suppliers from './portals/admin/Suppliers';
import Products from './portals/admin/Products';
import Analytics from './portals/admin/Analytics';
import Compliance from './portals/admin/Compliance';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public / Auth Routes */}
        <Route path="/" element={<PortalSelection />} />
        <Route path="/login/customer" element={<CustomerLogin />} />
        <Route path="/login/agent" element={<AgentLogin />} />
        <Route path="/login/admin" element={<AdminLogin />} />

        {/* Customer Portal */}
        <Route path="/customer" element={<PortalLayout requiredPortal="customer" />}>
          <Route index element={<Navigate to="/customer/discover" replace />} />
          <Route path="discover" element={<Discover />} />
          <Route path="trips" element={<MyTrips />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="profile" element={<CustomerProfile />} />
          <Route path="itinerary" element={<ItineraryBuilder />} />
        </Route>

        {/* Agent Portal */}
        <Route path="/agent" element={<PortalLayout requiredPortal="agent" />}>
          <Route index element={<Navigate to="/agent/dashboard" replace />} />
          <Route path="dashboard" element={<AgentDashboard />} />
          <Route path="clients" element={<ClientList />} />
          <Route path="booking" element={<BookingEngine />} />
          <Route path="messages" element={<CommunicationHub />} />
          <Route path="commissions" element={<CommissionTracker />} />
          <Route path="quotations" element={<QuotationBuilder />} />
          <Route path="itineraries" element={<AgentItineraryBuilder />} />
        </Route>

        {/* Admin Portal */}
        <Route path="/admin" element={<PortalLayout requiredPortal="admin" />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="agents" element={<AgentManagement />} />
          <Route path="financials" element={<Financials />} />
          <Route path="suppliers" element={<Suppliers />} />
          <Route path="products" element={<Products />} />
          <Route path="channels" element={<div className="p-6">Channel Manager (Coming Soon)</div>} />
          <Route path="compliance" element={<Compliance />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
