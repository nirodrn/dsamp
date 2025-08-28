import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// Public Pages
import Home from '../pages/public/Home';
import About from '../pages/public/About';
import Help from '../pages/public/Help';
import Policies from '../pages/public/Policies';
import Contact from '../pages/public/Contact';
import CampaignList from '../pages/public/CampaignList';
import CampaignDetails from '../pages/public/CampaignDetails';
import ImpactReport from '../pages/public/ImpactReport';
import ShareCampaign from '../pages/public/ShareCampaign';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';

// Donor Pages
import DonorDashboard from '../pages/donor/DonorDashboard';
import DonorProfile from '../pages/donor/DonorProfile';
import DonorNotifications from '../pages/donor/DonorNotifications';
import DonorLeaderboard from '../pages/donor/DonorLeaderboard';
import DonorHistory from '../pages/donor/DonorHistory';
import Donate from '../pages/public/Donate';
import DonationConfirmation from '../pages/public/DonationConfirmation';

// Leader Pages
import LeaderDashboard from '../pages/leader/LeaderDashboard.js';
import CampaignManagement from '../pages/leader/CampaignManagement.js';
import CampaignDetailLeader from '../pages/leader/CampaignDetailLeader.js';
import CampaignUpdates from '../pages/leader/CampaignUpdates.js';
import DonorList from '../pages/leader/DonorList.js';
import Communication from '../pages/leader/Communication.js';
import LeaderReports from '../pages/leader/LeaderReports.js';
import LeaderNotifications from '../pages/leader/LeaderNotifications.js';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard.js';
import AdminCampaignManagement from '../pages/admin/CampaignManagement.js';
import DonationTracking from '../pages/admin/DonationTracking.js';
import ImpactReports from '../pages/admin/ImpactReports.js';
import DonorManagement from '../pages/admin/DonorManagement.js';
import AdminSettings from '../pages/admin/AdminSettings.js';
import AdminNotifications from '../pages/admin/AdminNotifications.js';

const AppRouter = () => {
  return React.createElement(Router, null,
    React.createElement(Routes, null,
      // Public Routes
      React.createElement(Route, { path: "/", element: React.createElement(Home) }),
      React.createElement(Route, { path: "/about", element: React.createElement(About) }),
      React.createElement(Route, { path: "/help", element: React.createElement(Help) }),
      React.createElement(Route, { path: "/policies", element: React.createElement(Policies) }),
      React.createElement(Route, { path: "/contact", element: React.createElement(Contact) }),
      React.createElement(Route, { path: "/campaigns", element: React.createElement(CampaignList) }),
      React.createElement(Route, { path: "/campaign/:id", element: React.createElement(CampaignDetails) }),
      React.createElement(Route, { path: "/impact", element: React.createElement(ImpactReport) }),
      React.createElement(Route, { path: "/share/:id", element: React.createElement(ShareCampaign) }),
      
      // Auth Routes
      React.createElement(Route, { path: "/login", element: React.createElement(Login) }),
      React.createElement(Route, { path: "/register", element: React.createElement(Register) }),
      
      // Donor Routes
      React.createElement(Route, { path: "/donor/dashboard", element: React.createElement(ProtectedRoute, { role: "donor" }, React.createElement(DonorDashboard)) }),
      React.createElement(Route, { path: "/donor/profile", element: React.createElement(ProtectedRoute, { role: "donor" }, React.createElement(DonorProfile)) }),
      React.createElement(Route, { path: "/donor/notifications", element: React.createElement(ProtectedRoute, { role: "donor" }, React.createElement(DonorNotifications)) }),
      React.createElement(Route, { path: "/donor/leaderboard", element: React.createElement(ProtectedRoute, { role: "donor" }, React.createElement(DonorLeaderboard)) }),
      React.createElement(Route, { path: "/donor/history", element: React.createElement(ProtectedRoute, { role: "donor" }, React.createElement(DonorHistory)) }),
      React.createElement(Route, { path: "/donate/:id", element: React.createElement(Donate) }),
      React.createElement(Route, { path: "/donation/confirmation", element: React.createElement(DonationConfirmation) }),
      
      // Leader Routes
      React.createElement(Route, { path: "/leader/dashboard", element: React.createElement(ProtectedRoute, { role: "leader" }, React.createElement(LeaderDashboard)) }),
      React.createElement(Route, { path: "/leader/campaigns", element: React.createElement(ProtectedRoute, { role: "leader" }, React.createElement(CampaignManagement)) }),
      React.createElement(Route, { path: "/leader/campaign/:id", element: React.createElement(ProtectedRoute, { role: "leader" }, React.createElement(CampaignDetailLeader)) }),
      React.createElement(Route, { path: "/leader/updates/:id", element: React.createElement(ProtectedRoute, { role: "leader" }, React.createElement(CampaignUpdates)) }),
      React.createElement(Route, { path: "/leader/donors/:id", element: React.createElement(ProtectedRoute, { role: "leader" }, React.createElement(DonorList)) }),
      React.createElement(Route, { path: "/leader/communication", element: React.createElement(ProtectedRoute, { role: "leader" }, React.createElement(Communication)) }),
      React.createElement(Route, { path: "/leader/reports", element: React.createElement(ProtectedRoute, { role: "leader" }, React.createElement(LeaderReports)) }),
      React.createElement(Route, { path: "/leader/notifications", element: React.createElement(ProtectedRoute, { role: "leader" }, React.createElement(LeaderNotifications)) }),
      
      // Admin Routes
      React.createElement(Route, { path: "/admin/dashboard", element: React.createElement(ProtectedRoute, { role: "admin" }, React.createElement(AdminDashboard)) }),
      React.createElement(Route, { path: "/admin/campaigns", element: React.createElement(ProtectedRoute, { role: "admin" }, React.createElement(AdminCampaignManagement)) }),
      React.createElement(Route, { path: "/admin/donations", element: React.createElement(ProtectedRoute, { role: "admin" }, React.createElement(DonationTracking)) }),
      React.createElement(Route, { path: "/admin/reports", element: React.createElement(ProtectedRoute, { role: "admin" }, React.createElement(ImpactReports)) }),
      React.createElement(Route, { path: "/admin/donors", element: React.createElement(ProtectedRoute, { role: "admin" }, React.createElement(DonorManagement)) }),
      React.createElement(Route, { path: "/admin/settings", element: React.createElement(ProtectedRoute, { role: "admin" }, React.createElement(AdminSettings)) }),
      React.createElement(Route, { path: "/admin/notifications", element: React.createElement(ProtectedRoute, { role: "admin" }, React.createElement(AdminNotifications)) })
    )
  );
};

const ProtectedRoute = ({ children, role }) => {
  const { isAuthenticated, userRole } = useAuth();
  
  if (!isAuthenticated) {
    return React.createElement(Navigate, { to: "/login", replace: true });
  }
  
  if (role && userRole !== role) {
    return React.createElement(Navigate, { to: "/", replace: true });
  }
  
  return children;
};

export default AppRouter;