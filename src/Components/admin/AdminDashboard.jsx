// =============================================
// src/Components/admin/AdminDashboard.jsx (UPDATED)
// =============================================

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, ShoppingBag, Users, Truck, 
  ShoppingCart, BarChart3, Settings, LogOut, Menu, X,
  TrendingUp, TrendingDown, AlertCircle, CheckCircle,
  DollarSign, Calendar, Clock, Star, UserPlus, Award,
  Zap, Sparkles, Search, Bell, Mail, Sun, Moon, Tag,
  Percent, Warehouse, MapPin, CreditCard, FileText,
  PieChart, Shield, UserCog, Gift, BellRing, Key, Database,
  ClipboardList, ClipboardCheck, Truck as TruckIcon,
  Store, Users as UsersIcon, Heart, Coffee, Package as PackageIcon,
  ChartBar 
} from 'lucide-react';

// Import ALL inventory components
import DashboardOverview from './inventory/DashboardOverview';
import ProductManagement from './inventory/ProductManagement';
import CategoryManagement from './inventory/CategoryManagement';
import InventoryManagement from './inventory/InventoryManagement';
import SupplierManagement from './inventory/SupplierManagement';
import PurchaseManagement from './inventory/PurchaseManagement';
import OrderManagement from './inventory/OrderManagement';
import CustomerManagement from './inventory/CustomerManagement';
import PricingManagement from './inventory/PricingManagement';
import WarehouseManagement from './inventory/WarehouseManagement';
import DeliveryManagement from './inventory/DeliveryManagement';
import PaymentManagement from './inventory/PaymentManagement';
import ReportsAnalytics from './inventory/ReportsAnalytics';
import DashboardCharts from './inventory/DashboardCharts'; 
import UserRoleManagement from './inventory/UserRoleManagement';
import NotificationSystem from './inventory/NotificationSystem';
import SecurityFeatures from './inventory/SecurityFeatures';
import SettingsPage from './inventory/SettingsPage';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [user, setUser] = useState({
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'Administrator',
    avatar: 'A'
  });

  useEffect(() => {
    // Load dark mode preference
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode) {
      setDarkMode(savedDarkMode === 'true');
    }

    // Load notifications
    const saved = localStorage.getItem('adminNotifications');
    if (saved) {
      try {
        setNotifications(JSON.parse(saved));
      } catch (e) {
        setNotifications(getSampleNotifications());
      }
    } else {
      setNotifications(getSampleNotifications());
    }
  }, []);

  // Save dark mode preference and apply to document
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
      document.documentElement.style.backgroundColor = '#111827';
      document.body.style.backgroundColor = '#111827';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
      document.documentElement.style.backgroundColor = '#f9fafb';
      document.body.style.backgroundColor = '#f9fafb';
    }
  }, [darkMode]);

  const getSampleNotifications = () => [
    { id: 1, title: 'New Order #ORD-001', description: 'Order placed by John Doe', time: '5 min ago', type: 'order', read: false },
    { id: 2, title: 'Low Stock Alert', description: 'Fresh Apples - Only 5 left', time: '15 min ago', type: 'inventory', read: false },
    { id: 3, title: 'Payment Received', description: '₹1,200 from Customer ABC', time: '1 hour ago', type: 'payment', read: false },
    { id: 4, title: 'Supplier Payment Due', description: 'Payment to FreshMart due in 2 days', time: '2 hours ago', type: 'supplier', read: false },
  ];

  // ====== MENU ITEMS - Charts added BELOW Reports ======
  const menuItems = [
    { id: 'dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard' },
    { id: 'products', icon: <Package className="w-5 h-5" />, label: 'Products' },
    { id: 'categories', icon: <Tag className="w-5 h-5" />, label: 'Categories' },
    { id: 'inventory', icon: <ClipboardList className="w-5 h-5" />, label: 'Inventory' },
    { id: 'suppliers', icon: <Truck className="w-5 h-5" />, label: 'Suppliers' },
    { id: 'purchase', icon: <ShoppingCart className="w-5 h-5" />, label: 'Purchase' },
    { id: 'orders', icon: <ShoppingBag className="w-5 h-5" />, label: 'Orders' },
    { id: 'customers', icon: <Users className="w-5 h-5" />, label: 'Customers' },
    { id: 'pricing', icon: <Percent className="w-5 h-5" />, label: 'Pricing & Discount' },
    { id: 'warehouse', icon: <Warehouse className="w-5 h-5" />, label: 'Warehouse' },
    { id: 'delivery', icon: <TruckIcon className="w-5 h-5" />, label: 'Delivery' },
    { id: 'payments', icon: <CreditCard className="w-5 h-5" />, label: 'Payments' },
    { id: 'reports', icon: <BarChart3 className="w-5 h-5" />, label: 'Reports' },
    { id: 'charts', icon: <PieChart className="w-5 h-5" />, label: 'Charts' },
    { id: 'users', icon: <UserCog className="w-5 h-5" />, label: 'User & Role' },
    { id: 'notifications', icon: <BellRing className="w-5 h-5" />, label: 'Notifications' },
    { id: 'security', icon: <Shield className="w-5 h-5" />, label: 'Security' },
    { id: 'settings', icon: <Settings className="w-5 h-5" />, label: 'Settings' },
  ];

  const renderContent = () => {
    switch(activeMenu) {
      case 'dashboard': return <DashboardOverview darkMode={darkMode} />;
      case 'products': return <ProductManagement darkMode={darkMode} />;
      case 'categories': return <CategoryManagement darkMode={darkMode} />;
      case 'inventory': return <InventoryManagement darkMode={darkMode} />;
      case 'suppliers': return <SupplierManagement darkMode={darkMode} />;
      case 'purchase': return <PurchaseManagement darkMode={darkMode} />;
      case 'orders': return <OrderManagement darkMode={darkMode} />;
      case 'customers': return <CustomerManagement darkMode={darkMode} />;
      case 'pricing': return <PricingManagement darkMode={darkMode} />;
      case 'warehouse': return <WarehouseManagement darkMode={darkMode} />;
      case 'delivery': return <DeliveryManagement darkMode={darkMode} />;
      case 'payments': return <PaymentManagement darkMode={darkMode} />;
      case 'reports': return <ReportsAnalytics darkMode={darkMode} />;
      case 'charts': return <DashboardCharts darkMode={darkMode} />;
      case 'users': return <UserRoleManagement darkMode={darkMode} />;
      case 'notifications': return <NotificationSystem 
        notifications={notifications}
        setNotifications={setNotifications}
        darkMode={darkMode}
      />;
      case 'security': return <SecurityFeatures darkMode={darkMode} />;
      case 'settings': return <SettingsPage 
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        user={user}
        setUser={setUser}
      />;
      default: return <DashboardOverview darkMode={darkMode} />;
    }
  };

  const getMenuLabel = () => {
    const found = menuItems.find(m => m.id === activeMenu);
    return found ? found.label : 'Dashboard';
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/login');
  };

  return (
    <div className={`min-h-screen w-full ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'} mt-20`}>
      <div className={`flex h-screen overflow-hidden pt-16 lg:pt-16 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        
        {/* ===== SIDEBAR - Desktop always visible, Mobile slides in ===== */}
        <div 
          className={`fixed inset-y-0 left-0 z-50 w-64 shadow-2xl transition-transform duration-300 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 lg:static lg:flex-shrink-0 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
          style={{ top: '64px', height: 'calc(100vh - 64px)' }}
        >
          <div className="flex flex-col h-full">
            
            {/* Logo - Theme: Emerald + Light Orange */}
            <div className={`flex items-center justify-between p-4 border-b flex-shrink-0 ${darkMode ? 'border-gray-700' : 'border-gray-100'} mt-20 lg:mt-0`}>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-orange-400 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <Store className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    <span className="text-emerald-500">Admin</span>
                    <span className="text-orange-400">Panel</span>
                  </h1>
                  <p className={`text-[10px] ${darkMode ? 'text-gray-400' : 'text-gray-400'}`}>Grocery Items</p>
                </div>
              </div>
              {/* Close button - only on mobile */}
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <X className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} />
              </button>
            </div>

            {/* Menu */}
            <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveMenu(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 text-sm ${
                    activeMenu === item.id
                      ? darkMode 
                        ? 'bg-gradient-to-r from-emerald-900/30 to-orange-900/30 text-emerald-400 shadow-lg shadow-emerald-900/20'
                        : 'bg-gradient-to-r from-emerald-50 to-orange-50 text-emerald-700 shadow-lg shadow-emerald-100/50'
                      : darkMode
                        ? 'text-gray-300 hover:bg-gray-700'
                        : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span className={activeMenu === item.id ? 'text-emerald-500' : ''}>
                    {item.icon}
                  </span>
                  <span className="font-medium flex-1 text-left">{item.label}</span>
                  {activeMenu === item.id && (
                    <div className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-orange-400 rounded-full"></div>
                  )}
                </button>
              ))}
            </nav>

            {/* Logout */}
            <div className={`p-3 border-t flex-shrink-0 ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
              <button
                onClick={() => setShowLogoutModal(true)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-300 text-sm"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>

        {/* ===== OVERLAY FOR MOBILE ===== */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            style={{ top: '64px' }}
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ===== MAIN CONTENT AREA ===== */}
        <div className="flex-1 flex flex-col min-w-0">
          
          {/* ===== DASHBOARD HEADER - Theme: Emerald + Light Orange ===== */}
          <div className={`flex-shrink-0 p-4 border-b ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-orange-100 bg-gradient-to-r from-emerald-50 to-orange-50'}`}>
            <div className="flex items-center justify-between">
              {/* Left side - Hamburger + Title */}
              <div className="flex items-center gap-3">
                {/* Hamburger Menu Button - Only on mobile */}
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden p-2 rounded-lg bg-white/50 hover:bg-white/80 dark:bg-gray-700/50 dark:hover:bg-gray-700/80 transition-colors shadow-sm"
                  aria-label="Toggle menu"
                >
                  <Menu className={`w-6 h-6 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </button>
                
                {/* Page Title with icon */}
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded-lg ${darkMode ? 'bg-emerald-900/30' : 'bg-white/60'} shadow-sm`}>
                    {menuItems.find(m => m.id === activeMenu)?.icon && (
                      <span className={`${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                        {menuItems.find(m => m.id === activeMenu)?.icon}
                      </span>
                    )}
                  </div>
                  <h2 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    <span className="text-emerald-600 dark:text-emerald-400">{getMenuLabel().split(' ')[0]}</span>
                    {getMenuLabel().split(' ').slice(1).length > 0 && (
                      <span className="text-orange-500 dark:text-orange-400"> {getMenuLabel().split(' ').slice(1).join(' ')}</span>
                    )}
                  </h2>
                </div>
              </div>

              {/* Right side - Logout button with theme */}
              <button
                onClick={() => setShowLogoutModal(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-orange-400 text-white hover:from-emerald-600 hover:to-orange-500 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>

          {/* Content - Scrollable */}
          <main className={`flex-1 p-4 sm:p-6 overflow-y-auto ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
            {renderContent()}
          </main>
        </div>
      </div>

      {/* ===== LOGOUT CONFIRMATION MODAL ===== */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div 
            className={`relative w-full max-w-md rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 scale-100 ${
              darkMode ? 'bg-gray-800' : 'bg-white'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className={`p-6 border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
                  <LogOut className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    Confirm Logout
                  </h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Are you sure you want to logout?
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                You will be redirected to the login page. Any unsaved changes will be lost.
              </p>
            </div>

            {/* Modal Footer - Buttons */}
            <div className={`p-4 border-t flex flex-col sm:flex-row gap-3 ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
              <button
                onClick={() => setShowLogoutModal(false)}
                className={`flex-1 px-4 py-2.5 rounded-xl font-medium transition-all duration-300 ${
                  darkMode 
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 px-4 py-2.5 rounded-xl font-medium text-white bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;