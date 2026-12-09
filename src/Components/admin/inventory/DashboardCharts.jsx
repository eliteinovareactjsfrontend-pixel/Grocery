// src/Components/admin/inventory/DashboardCharts.jsx

import React, { useState, useEffect } from 'react';
import {
  BarChart3, LineChart, PieChart, TrendingUp, TrendingDown,
  DollarSign, Package, ShoppingCart, Users, Truck,
  CheckCircle, X, Clock, AlertCircle, Info, Eye,
  Download, Printer, RefreshCw, Loader, Sparkles,
  Calendar, ChevronDown, ChevronRight, ArrowUp,
  ArrowDown, Star, Crown, Zap, Gift, Layers,
  Tag, Percent, Shield, User, Building,
  Mail, Phone, MapPin, Globe, Activity,
  Award, Medal, ThumbsUp, MessageCircle,
  FileText, Clipboard, Settings, Bell,
  Moon, Sun, Search, Filter, Grid, List,
  Maximize2, Minimize2, ExternalLink, Share2,
  Rocket, Flame, Target, Compass, Navigation,
  Home, Building2, Map, Locate, Crosshair
} from 'lucide-react';

// ====== IMPORT PRODUCT DATA ======
import { products as freshProducts } from '../../data/FreshProductsData';
import { products as kitchenProducts } from '../../data/KitchenEssentialsData';
import { products as spicesProducts } from '../../data/SpicesAndDryFruitsData';
import { products as dairyProducts } from '../../data/DairyProductsAndSnacksData';

// ====== COMBINE ALL PRODUCTS ======
const allProducts = [...freshProducts, ...kitchenProducts, ...spicesProducts, ...dairyProducts];

// ====== STOCK HELPER ======
const getStockValue = (product) => {
  if (typeof product.stock === 'number' && product.stock > 0) return product.stock;
  const seed = String(product.id ?? product.name ?? '')
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return 15 + (seed % 80);
};

const truncateLabel = (label, max = 10) =>
  label && label.length > max ? `${label.slice(0, max - 1)}…` : label;

// ====== TOAST ======
const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />,
    error: <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5" />,
    info: <Info className="w-4 h-4 sm:w-5 sm:h-5" />,
    warning: <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5" />
  };

  const colors = {
    success: 'bg-emerald-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-orange-500'
  };

  return (
    <div className="fixed top-20 right-2 sm:right-4 z-[100] max-w-[90%] sm:max-w-sm w-full animate-slideInRight mt-18">
      <div className={`${colors[type]} text-white rounded-xl sm:rounded-2xl shadow-2xl p-3 sm:p-4 flex items-center gap-2 sm:gap-3 backdrop-blur-sm bg-opacity-95`}>
        <div className="flex-shrink-0">{icons[type]}</div>
        <p className="text-xs sm:text-sm font-medium flex-1 text-white">{message}</p>
        <button onClick={onClose} className="hover:bg-white/20 rounded-lg sm:rounded-xl p-1 transition-all">
          <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
        </button>
      </div>
    </div>
  );
};

// ====== STAT CARD ======
const StatCard = ({ icon, label, value, change, color, subtitle }) => {
  const colorClasses = {
    emerald: 'from-emerald-500/20 to-emerald-600/5 border-emerald-200/50',
    blue: 'from-blue-500/20 to-blue-600/5 border-blue-200/50',
    orange: 'from-orange-500/20 to-orange-600/5 border-orange-200/50',
    purple: 'from-purple-500/20 to-purple-600/5 border-purple-200/50',
    red: 'from-red-500/20 to-red-600/5 border-red-200/50',
    yellow: 'from-yellow-500/20 to-yellow-600/5 border-yellow-200/50',
    green: 'from-green-500/20 to-green-600/5 border-green-200/50',
    pink: 'from-pink-500/20 to-pink-600/5 border-pink-200/50',
    cyan: 'from-cyan-500/20 to-cyan-600/5 border-cyan-200/50',
    indigo: 'from-indigo-500/20 to-indigo-600/5 border-indigo-200/50'
  };

  const iconColors = {
    emerald: 'text-emerald-600 dark:text-emerald-400',
    blue: 'text-blue-600 dark:text-blue-400',
    orange: 'text-orange-600 dark:text-orange-400',
    purple: 'text-purple-600 dark:text-purple-400',
    red: 'text-red-600 dark:text-red-400',
    yellow: 'text-yellow-600 dark:text-yellow-400',
    green: 'text-green-600 dark:text-green-400',
    pink: 'text-pink-600 dark:text-pink-400',
    cyan: 'text-cyan-600 dark:text-cyan-400',
    indigo: 'text-indigo-600 dark:text-indigo-400'
  };

  const bgColors = {
    emerald: 'bg-emerald-100 dark:bg-emerald-900/30',
    blue: 'bg-blue-100 dark:bg-blue-900/30',
    orange: 'bg-orange-100 dark:bg-orange-900/30',
    purple: 'bg-purple-100 dark:bg-purple-900/30',
    red: 'bg-red-100 dark:bg-red-900/30',
    yellow: 'bg-yellow-100 dark:bg-yellow-900/30',
    green: 'bg-green-100 dark:bg-green-900/30',
    pink: 'bg-pink-100 dark:bg-pink-900/30',
    cyan: 'bg-cyan-100 dark:bg-cyan-900/30',
    indigo: 'bg-indigo-100 dark:bg-indigo-900/30'
  };

  const isPositive = change && change > 0;

  return (
    <div className={`bg-gradient-to-br ${colorClasses[color]} rounded-lg sm:rounded-2xl p-2.5 sm:p-5 shadow-lg border backdrop-blur-sm hover:shadow-xl hover:scale-105 transition-all duration-300 group relative overflow-hidden`}>
      <div className="absolute top-0 right-0 w-20 sm:w-32 bg-gradient-to-br from-white/10 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
      <div className="flex items-center justify-between relative">
        <div className={`w-7 h-7 sm:w-12 sm:h-12 ${bgColors[color]} rounded-lg sm:rounded-2xl flex items-center justify-center ${iconColors[color]} group-hover:scale-110 transition-all duration-300 shadow-lg`}>
          {icon}
        </div>
        {change && (
          <div className={`flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-[8px] sm:text-[10px] font-medium ${
            isPositive ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
          }`}>
            {isPositive ? <ArrowUp className="w-2 h-2 sm:w-3 sm:h-3" /> : <ArrowDown className="w-2 h-2 sm:w-3 sm:h-3" />}
            {Math.abs(change)}%
          </div>
        )}
      </div>
      <div className="mt-1 sm:mt-3 relative">
        <p className="text-base sm:text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
        <p className="text-[8px] sm:text-sm font-medium text-gray-700 dark:text-gray-300">{label}</p>
        {subtitle && <p className="text-[7px] sm:text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1">{subtitle}</p>}
      </div>
    </div>
  );
};

// ====== BAR CHART COMPONENT ======
const BarChart = ({ data, title, xKey, yKey, color = '#10B981', height = 200 }) => {
  const maxValue = Math.max(...data.map(d => d[yKey] || 0), 1);
  const padding = 15;
  const bottomPadding = 40;
  const chartHeight = height - padding - bottomPadding;
  const slotWidth = 55;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="p-2 sm:p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700/30 dark:to-gray-800/30 flex justify-between items-center">
        <div className="flex items-center gap-1.5 sm:gap-3">
          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-emerald-500/25">
            <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
          </div>
          <h3 className="font-semibold text-gray-800 dark:text-white text-[10px] sm:text-sm truncate max-w-[120px] sm:max-w-none">{title}</h3>
        </div>
      </div>
      <div className="p-2 sm:p-4">
        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${data.length * slotWidth + padding * 2} ${height}`} className="w-full" style={{ minWidth: data.length * slotWidth }}>
            {data.map((item, index) => {
              const barHeight = ((item[yKey] || 0) / maxValue) * chartHeight;
              const x = padding + index * slotWidth + 8;
              const y = padding + (chartHeight - barHeight);
              const labelX = x + 22;
              const labelY = padding + chartHeight + 12;

              return (
                <g key={index}>
                  <rect
                    x={x}
                    y={y}
                    width={38}
                    height={barHeight}
                    fill={color}
                    rx="3"
                    className="hover:opacity-80 transition-opacity cursor-pointer"
                  />
                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor="end"
                    transform={`rotate(-35, ${labelX}, ${labelY})`}
                    className="text-[6px] sm:text-[8px] fill-gray-600 dark:fill-gray-400"
                  >
                    {truncateLabel(String(item[xKey]))}
                  </text>
                  <text
                    x={x + 19}
                    y={y - 4}
                    textAnchor="middle"
                    className="text-[6px] sm:text-[8px] font-semibold fill-gray-700 dark:fill-gray-300"
                  >
                    {item[yKey]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};

// ====== LINE CHART COMPONENT ======
const LineChartComponent = ({ data, title, xKey, yKey, color = '#10B981', height = 180 }) => {
  const maxValue = Math.max(...data.map(d => d[yKey] || 0), 1);
  const padding = 15;
  const chartHeight = height - padding * 2;
  const chartWidth = Math.max(50, (data.length * 40));

  const points = data.map((item, index) => ({
    x: padding + index * 40 + 20,
    y: padding + (1 - (item[yKey] || 0) / maxValue) * chartHeight
  }));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="p-2 sm:p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700/30 dark:to-gray-800/30 flex justify-between items-center">
        <div className="flex items-center gap-1.5 sm:gap-3">
          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-emerald-500/25">
            <LineChart className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
          </div>
          <h3 className="font-semibold text-gray-800 dark:text-white text-[10px] sm:text-sm truncate max-w-[120px] sm:max-w-none">{title}</h3>
        </div>
      </div>
      <div className="p-2 sm:p-4">
        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${data.length * 40 + padding * 2} ${height}`} className="w-full">
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
              const y = padding + (1 - ratio) * chartHeight;
              return (
                <g key={index}>
                  <line x1={padding} y1={y} x2={data.length * 40 + padding} y2={y} stroke="#E5E7EB" strokeWidth="0.5" className="dark:stroke-gray-700" />
                  <text x={padding - 4} y={y + 2} textAnchor="end" className="text-[5px] sm:text-[6px] fill-gray-500 dark:fill-gray-400">
                    {Math.round(maxValue * ratio)}
                  </text>
                </g>
              );
            })}
            <polyline
              points={points.map(p => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-all duration-500"
            />
            {points.map((p, i) => (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r="2.5"
                fill={color}
                className="cursor-pointer hover:r-4 transition-all"
              />
            ))}
            {data.map((item, index) => {
              const x = padding + index * 40 + 20;
              return (
                <text
                  key={index}
                  x={x}
                  y={height - padding + 12}
                  textAnchor="middle"
                  className="text-[6px] sm:text-[8px] fill-gray-600 dark:fill-gray-400"
                >
                  {item[xKey]}
                </text>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};

// ====== PIE CHART COMPONENT ======
const PieChartComponent = ({ data, title, labelKey, valueKey, height = 180, colors = ['#10B981', '#F59E0B', '#3B82F6', '#8B5CF6', '#EF4444', '#EC4899', '#14B8A6'] }) => {
  const total = data.reduce((sum, d) => sum + (d[valueKey] || 0), 0);
  const size = Math.min(height, 160);
  const radius = size / 2 - 18;
  const center = size / 2;

  let currentAngle = 0;
  const segments = data.map((item, index) => {
    const percentage = total > 0 ? (item[valueKey] || 0) / total * 100 : 0;
    const angle = (percentage / 100) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;

    const startRad = (startAngle - 90) * (Math.PI / 180);
    const endRad = (endAngle - 90) * (Math.PI / 180);

    const x1 = center + radius * Math.cos(startRad);
    const y1 = center + radius * Math.sin(startRad);
    const x2 = center + radius * Math.cos(endRad);
    const y2 = center + radius * Math.sin(endRad);

    const largeArc = angle > 180 ? 1 : 0;

    return {
      ...item,
      percentage,
      path: `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`,
      color: colors[index % colors.length]
    };
  });

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="p-2 sm:p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700/30 dark:to-gray-800/30 flex justify-between items-center">
        <div className="flex items-center gap-1.5 sm:gap-3">
          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-emerald-500/25">
            <PieChart className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
          </div>
          <h3 className="font-semibold text-gray-800 dark:text-white text-[10px] sm:text-sm truncate max-w-[120px] sm:max-w-none">{title}</h3>
        </div>
      </div>
      <div className="p-2 sm:p-4">
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
          <svg viewBox={`0 0 ${size} ${size}`} className="w-32 h-32 sm:w-48 sm:h-48 flex-shrink-0">
            {segments.map((segment, index) => (
              <path
                key={index}
                d={segment.path}
                fill={segment.color}
                className="transition-all duration-500 hover:opacity-80 cursor-pointer"
              />
            ))}
            <circle cx={center} cy={center} r={radius / 2.5} fill="white" className="dark:fill-gray-800" />
            <text x={center} y={center - 4} textAnchor="middle" className="text-base sm:text-lg font-bold text-gray-800 dark:text-white">
              {total}
            </text>
            <text x={center} y={center + 12} textAnchor="middle" className="text-[6px] sm:text-[8px] fill-gray-500 dark:text-gray-400">
              Total
            </text>
          </svg>
          <div className="flex-1 space-y-1 sm:space-y-1.5 w-full">
            {segments.map((segment, index) => (
              <div key={index} className="flex items-center justify-between p-1 sm:p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all duration-200">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded flex-shrink-0" style={{ backgroundColor: segment.color }}></div>
                  <span className="text-[10px] sm:text-xs text-gray-700 dark:text-gray-300 truncate max-w-[60px] sm:max-w-[80px]">{segment[labelKey]}</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                  <span className="text-[10px] sm:text-xs font-semibold text-gray-800 dark:text-white">{segment[valueKey]}</span>
                  <span className="text-[8px] sm:text-[10px] text-gray-500 dark:text-gray-400">{segment.percentage.toFixed(1)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ====== MAIN COMPONENT ======
const DashboardCharts = () => {
  const [activeTab, setActiveTab] = useState('sales');
  const [isLoading, setIsLoading] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [dateRange, setDateRange] = useState('monthly');

  // ====== GENERATE DATA FROM PRODUCTS ======
  const getProductCategories = () => {
    const categories = {};
    allProducts.forEach(product => {
      const stock = getStockValue(product);
      if (categories[product.category]) {
        categories[product.category] += product.price * stock;
      } else {
        categories[product.category] = product.price * stock;
      }
    });
    return Object.entries(categories).map(([category, sales]) => ({
      category,
      sales: Math.round(sales)
    }));
  };

  const getTopProducts = () => {
    return allProducts
      .map(p => ({ ...p, __stock: getStockValue(p) }))
      .sort((a, b) => (b.price * b.__stock) - (a.price * a.__stock))
      .slice(0, 5)
      .map(product => ({
        name: product.name,
        sales: Math.round(product.price * product.__stock),
        units: product.__stock
      }));
  };

  const getInventoryStock = () => {
    const seenCategories = new Set();
    const spread = [];
    for (const product of allProducts) {
      if (!seenCategories.has(product.category)) {
        seenCategories.add(product.category);
        spread.push(product);
      }
      if (spread.length >= 6) break;
    }
    const picks = spread.length >= 6 ? spread : allProducts.slice(0, 6);

    return picks.map(product => {
      const stock = getStockValue(product);
      return {
        product: product.name,
        stock,
        reorder: Math.floor(stock * 0.4)
      };
    });
  };

  // ====== STATE WITH DYNAMIC DATA ======
  const [dailySales, setDailySales] = useState([
    { day: 'Mon', sales: 5200, orders: 18 },
    { day: 'Tue', sales: 4800, orders: 15 },
    { day: 'Wed', sales: 6500, orders: 22 },
    { day: 'Thu', sales: 5800, orders: 20 },
    { day: 'Fri', sales: 7200, orders: 25 },
    { day: 'Sat', sales: 8900, orders: 30 },
    { day: 'Sun', sales: 5600, orders: 19 }
  ]);

  const [monthlyRevenue, setMonthlyRevenue] = useState([
    { month: 'Jan', revenue: 98000, profit: 16000 },
    { month: 'Feb', revenue: 112000, profit: 18000 },
    { month: 'Mar', revenue: 125000, profit: 22000 },
    { month: 'Apr', revenue: 108000, profit: 20000 },
    { month: 'May', revenue: 135000, profit: 24000 },
    { month: 'Jun', revenue: 142000, profit: 26000 },
    { month: 'Jul', revenue: 158000, profit: 28000 },
    { month: 'Aug', revenue: 165000, profit: 30000 }
  ]);

  const [orderStatus, setOrderStatus] = useState([
    { status: 'Completed', count: 145 },
    { status: 'Pending', count: 32 },
    { status: 'Processing', count: 28 },
    { status: 'Cancelled', count: 15 },
    { status: 'Returned', count: 8 }
  ]);

  const [productCategories, setProductCategories] = useState(getProductCategories());
  const [inventoryStock, setInventoryStock] = useState(getInventoryStock());
  const [topProducts, setTopProducts] = useState(getTopProducts());

  const [customerGrowth, setCustomerGrowth] = useState([
    { month: 'Jan', customers: 320, new: 45 },
    { month: 'Feb', customers: 380, new: 52 },
    { month: 'Mar', customers: 450, new: 60 },
    { month: 'Apr', customers: 520, new: 48 },
    { month: 'May', customers: 590, new: 55 },
    { month: 'Jun', customers: 680, new: 70 }
  ]);

  const [supplierPerformance, setSupplierPerformance] = useState([
    { name: 'Fresh Farms', deliveries: 45, onTime: 42, rating: 4.8 },
    { name: 'TechMart', deliveries: 32, onTime: 30, rating: 4.5 },
    { name: 'FashionHub', deliveries: 28, onTime: 25, rating: 4.2 },
    { name: 'Global Foods', deliveries: 38, onTime: 35, rating: 4.6 },
    { name: 'Stationery World', deliveries: 22, onTime: 20, rating: 4.3 }
  ]);

  // ====== STATS ======
  const stats = {
    totalRevenue: monthlyRevenue.reduce((sum, d) => sum + d.revenue, 0),
    totalOrders: dailySales.reduce((sum, d) => sum + d.orders, 0),
    totalProducts: allProducts.length,
    totalCustomers: customerGrowth[customerGrowth.length - 1]?.customers || 0,
    averageOrder: Math.round(monthlyRevenue.reduce((sum, d) => sum + d.revenue, 0) / dailySales.reduce((sum, d) => sum + d.orders, 0))
  };

  // ====== TOAST FUNCTIONS ======
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  // ====== LOADING ======
  useEffect(() => {
    setTimeout(() => setIsLoading(false), 500);
  }, []);

  // ====== REFRESH DATA ======
  const refreshData = () => {
    setProductCategories(getProductCategories());
    setInventoryStock(getInventoryStock());
    setTopProducts(getTopProducts());
  };

  // ====== EXPORT FUNCTIONS ======
  const handleExport = (format = 'csv') => {
    let exportData = [];
    let filename = `chart_export_${new Date().toISOString().split('T')[0]}`;
    let headers = [];
    let rows = [];

    switch(activeTab) {
      case 'sales':
        exportData = dailySales;
        headers = ['Day', 'Sales', 'Orders'];
        rows = exportData.map(d => [d.day, d.sales, d.orders]);
        filename = `sales_data_${new Date().toISOString().split('T')[0]}`;
        break;
      case 'orders':
        exportData = orderStatus;
        headers = ['Status', 'Count'];
        rows = exportData.map(d => [d.status, d.count]);
        filename = `order_status_${new Date().toISOString().split('T')[0]}`;
        break;
      case 'inventory':
        exportData = inventoryStock;
        headers = ['Product', 'Stock', 'Reorder Level'];
        rows = exportData.map(d => [d.product, d.stock, d.reorder]);
        filename = `inventory_stock_${new Date().toISOString().split('T')[0]}`;
        break;
      case 'products':
        exportData = topProducts;
        headers = ['Product', 'Sales', 'Units'];
        rows = exportData.map(d => [d.name, d.sales, d.units]);
        filename = `top_products_${new Date().toISOString().split('T')[0]}`;
        break;
      case 'customers':
        exportData = customerGrowth;
        headers = ['Month', 'Customers', 'New Customers'];
        rows = exportData.map(d => [d.month, d.customers, d.new]);
        filename = `customer_growth_${new Date().toISOString().split('T')[0]}`;
        break;
      case 'suppliers':
        exportData = supplierPerformance;
        headers = ['Supplier', 'Deliveries', 'On-Time', 'Rating'];
        rows = exportData.map(d => [d.name, d.deliveries, d.onTime, d.rating]);
        filename = `supplier_performance_${new Date().toISOString().split('T')[0]}`;
        break;
      default:
        exportData = dailySales;
        headers = ['Day', 'Sales', 'Orders'];
        rows = exportData.map(d => [d.day, d.sales, d.orders]);
        filename = `chart_data_${new Date().toISOString().split('T')[0]}`;
    }

    if (activeTab === 'sales') {
      const totalSales = exportData.reduce((sum, d) => sum + d.sales, 0);
      const totalOrders = exportData.reduce((sum, d) => sum + d.orders, 0);
      rows.push(['TOTAL', totalSales, totalOrders]);
    } else if (activeTab === 'orders') {
      const totalCount = exportData.reduce((sum, d) => sum + d.count, 0);
      rows.push(['TOTAL', totalCount]);
    } else if (activeTab === 'inventory') {
      const totalStock = exportData.reduce((sum, d) => sum + d.stock, 0);
      rows.push(['TOTAL', totalStock, '']);
    } else if (activeTab === 'products') {
      const totalSales = exportData.reduce((sum, d) => sum + d.sales, 0);
      const totalUnits = exportData.reduce((sum, d) => sum + d.units, 0);
      rows.push(['TOTAL', totalSales, totalUnits]);
    } else if (activeTab === 'customers') {
      const totalCustomers = exportData.reduce((sum, d) => sum + d.customers, 0);
      const totalNew = exportData.reduce((sum, d) => sum + d.new, 0);
      rows.push(['TOTAL', totalCustomers, totalNew]);
    } else if (activeTab === 'suppliers') {
      const totalDeliveries = exportData.reduce((sum, d) => sum + d.deliveries, 0);
      const totalOnTime = exportData.reduce((sum, d) => sum + d.onTime, 0);
      const avgRating = (exportData.reduce((sum, d) => sum + d.rating, 0) / exportData.length).toFixed(1);
      rows.push(['TOTAL', totalDeliveries, totalOnTime, avgRating]);
    }

    let csvContent = '';
    const title = `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Report`;
    csvContent += `${title}\n`;
    csvContent += `Generated: ${new Date().toLocaleString()}\n\n`;
    csvContent += headers.join(',') + '\n';
    rows.forEach(row => {
      csvContent += row.join(',') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`📊 Chart exported as CSV successfully!`, 'success');
  };

  const handlePrint = () => {
    window.print();
    showToast('🖨️ Chart sent to printer', 'info');
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      refreshData();
      setIsLoading(false);
      showToast('🔄 Data refreshed successfully!', 'success');
    }, 1000);
  };

  // ====== RENDER FUNCTIONS ======

  const renderSalesCharts = () => (
    <div className="space-y-3 sm:space-y-4 ">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-3 ">
        <StatCard 
          icon={<DollarSign className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Total Revenue"
          value={`₹${stats.totalRevenue.toLocaleString()}`}
          change={12.5}
          color="emerald"
          subtitle="This month"
        />
        <StatCard 
          icon={<ShoppingCart className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Total Orders"
          value={stats.totalOrders}
          change={8.3}
          color="blue"
          subtitle="This month"
        />
        <StatCard 
          icon={<TrendingUp className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Avg Order"
          value={`₹${stats.averageOrder.toLocaleString()}`}
          change={5.2}
          color="orange"
          subtitle="Per order"
        />
        <StatCard 
          icon={<Users className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Customers"
          value={stats.totalCustomers}
          change={15.7}
          color="purple"
          subtitle="Total active"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
        <BarChart
          data={dailySales}
          title="Daily Sales"
          xKey="day"
          yKey="sales"
          color="#10B981"
          height={180}
        />
        <BarChart
          data={dailySales}
          title="Daily Orders"
          xKey="day"
          yKey="orders"
          color="#3B82F6"
          height={180}
        />
      </div>

      <LineChartComponent
        data={monthlyRevenue}
        title="Monthly Revenue Trend"
        xKey="month"
        yKey="revenue"
        color="#10B981"
        height={180}
      />
    </div>
  );

  const renderOrderCharts = () => (
    <div className="space-y-3 sm:space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-3">
        <StatCard 
          icon={<CheckCircle className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Completed"
          value={orderStatus.find(s => s.status === 'Completed')?.count || 0}
          color="emerald"
        />
        <StatCard 
          icon={<Clock className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Pending"
          value={orderStatus.find(s => s.status === 'Pending')?.count || 0}
          color="yellow"
        />
        <StatCard 
          icon={<RefreshCw className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Processing"
          value={orderStatus.find(s => s.status === 'Processing')?.count || 0}
          color="blue"
        />
        <StatCard 
          icon={<X className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Cancelled"
          value={orderStatus.find(s => s.status === 'Cancelled')?.count || 0}
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
        <PieChartComponent
          data={orderStatus}
          title="Order Status Distribution"
          labelKey="status"
          valueKey="count"
          colors={['#10B981', '#F59E0B', '#3B82F6', '#EF4444', '#8B5CF6']}
          height={180}
        />
        <BarChart
          data={orderStatus}
          title="Order Status Count"
          xKey="status"
          yKey="count"
          color="#8B5CF6"
          height={180}
        />
      </div>
    </div>
  );

  const renderInventoryCharts = () => (
    <div className="space-y-3 sm:space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-3">
        <StatCard 
          icon={<Package className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Total Products"
          value={stats.totalProducts}
          color="emerald"
          subtitle="From all categories"
        />
        <StatCard 
          icon={<AlertCircle className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Low Stock"
          value={inventoryStock.filter(p => p.stock < p.reorder).length}
          color="yellow"
        />
        <StatCard 
          icon={<Tag className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Categories"
          value={productCategories.length}
          color="blue"
        />
        <StatCard 
          icon={<DollarSign className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Total Value"
          value={`₹${(allProducts.reduce((sum, p) => sum + (p.price * getStockValue(p)), 0) / 1000).toFixed(1)}L`}
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
        <BarChart
          data={inventoryStock}
          title="Inventory Stock Levels"
          xKey="product"
          yKey="stock"
          color="#10B981"
          height={180}
        />
        <PieChartComponent
          data={productCategories}
          title="Product Category Sales"
          labelKey="category"
          valueKey="sales"
          colors={['#10B981', '#F59E0B', '#3B82F6', '#8B5CF6', '#EF4444', '#EC4899']}
          height={180}
        />
      </div>
    </div>
  );

  const renderTopProducts = () => (
    <div className="space-y-3 sm:space-y-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300">
        <div className="p-2 sm:p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700/30 dark:to-gray-800/30 flex justify-between items-center">
          <div className="flex items-center gap-1.5 sm:gap-3">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-emerald-500/25">
              <Star className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </div>
            <h3 className="font-semibold text-gray-800 dark:text-white text-[10px] sm:text-sm">Top Selling Products</h3>
            <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">From {allProducts.length} products</span>
          </div>
        </div>
        <div className="p-2 sm:p-4">
          <div className="space-y-2 sm:space-y-3">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center gap-2 sm:gap-4 p-2 sm:p-3 rounded-lg sm:rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all duration-200">
                <div className="flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-emerald-100 to-orange-100 dark:from-emerald-900/30 dark:to-orange-900/30 text-xs sm:text-sm font-bold text-emerald-600 dark:text-emerald-400 flex-shrink-0">
                  {index === 0 ? <Crown className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" /> : 
                   index === 1 ? <Medal className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500" /> :
                   index === 2 ? <Award className="w-3 h-3 sm:w-4 sm:h-4 text-amber-500" /> :
                   `#${index + 1}`}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] sm:text-sm font-medium text-gray-800 dark:text-white truncate">{product.name}</p>
                  <p className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">{product.units} units in stock</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[10px] sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400">₹{product.sales.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
        <BarChart
          data={topProducts}
          title="Sales by Product"
          xKey="name"
          yKey="sales"
          color="#F59E0B"
          height={180}
        />
        <BarChart
          data={topProducts}
          title="Units in Stock by Product"
          xKey="name"
          yKey="units"
          color="#3B82F6"
          height={180}
        />
      </div>
    </div>
  );

  const renderCustomerGrowth = () => (
    <div className="space-y-3 sm:space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-3">
        <StatCard 
          icon={<Users className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Total Customers"
          value={stats.totalCustomers}
          change={15.7}
          color="emerald"
        />
        <StatCard 
          icon={<User className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="New Customers"
          value={customerGrowth[customerGrowth.length - 1]?.new || 0}
          change={12.3}
          color="blue"
        />
        <StatCard 
          icon={<TrendingUp className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Growth Rate"
          value="18.5%"
          change={5.2}
          color="orange"
        />
        <StatCard 
          icon={<CheckCircle className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Retention Rate"
          value="68%"
          change={3.7}
          color="purple"
        />
      </div>

      <LineChartComponent
        data={customerGrowth}
        title="Customer Growth Trend"
        xKey="month"
        yKey="customers"
        color="#10B981"
        height={180}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
        <BarChart
          data={customerGrowth}
          title="New Customers by Month"
          xKey="month"
          yKey="new"
          color="#3B82F6"
          height={180}
        />
        <BarChart
          data={customerGrowth}
          title="Total Customers by Month"
          xKey="month"
          yKey="customers"
          color="#8B5CF6"
          height={180}
        />
      </div>
    </div>
  );

  const renderSupplierPerformance = () => (
    <div className="space-y-3 sm:space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-3">
        <StatCard 
          icon={<Truck className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Total Suppliers"
          value={supplierPerformance.length}
          color="emerald"
        />
        <StatCard 
          icon={<CheckCircle className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="On-Time Rate"
          value="85%"
          change={4.2}
          color="blue"
        />
        <StatCard 
          icon={<Star className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Avg Rating"
          value="4.5"
          change={2.1}
          color="orange"
        />
        <StatCard 
          icon={<Package className="w-4 h-4 sm:w-6 sm:h-6" />}
          label="Total Deliveries"
          value={supplierPerformance.reduce((sum, s) => sum + s.deliveries, 0)}
          color="purple"
        />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300">
        <div className="p-2 sm:p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700/30 dark:to-gray-800/30 flex justify-between items-center">
          <div className="flex items-center gap-1.5 sm:gap-3">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-emerald-500/25">
              <Truck className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </div>
            <h3 className="font-semibold text-gray-800 dark:text-white text-[10px] sm:text-sm">Supplier Performance</h3>
          </div>
        </div>
        <div className="p-2 sm:p-4">
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead className="bg-gray-50 dark:bg-gray-700/30">
                <tr>
                  <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-600 dark:text-gray-400 uppercase">Supplier</th>
                  <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-center text-[8px] sm:text-[10px] font-semibold text-gray-600 dark:text-gray-400 uppercase">Deliveries</th>
                  <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-center text-[8px] sm:text-[10px] font-semibold text-gray-600 dark:text-gray-400 uppercase">On-Time</th>
                  <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-center text-[8px] sm:text-[10px] font-semibold text-gray-600 dark:text-gray-400 uppercase">Rate</th>
                  <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-center text-[8px] sm:text-[10px] font-semibold text-gray-600 dark:text-gray-400 uppercase">Rating</th>
                </tr>
              </thead>
              <tbody>
                {supplierPerformance.map((supplier, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all duration-200">
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-xs font-medium text-gray-800 dark:text-white truncate max-w-[80px] sm:max-w-none">{supplier.name}</td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-xs text-center text-gray-700 dark:text-gray-300">{supplier.deliveries}</td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-xs text-center text-gray-700 dark:text-gray-300">{supplier.onTime}</td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-xs text-center">
                      <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[7px] sm:text-[10px] font-medium ${
                        supplier.onTime / supplier.deliveries >= 0.9 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                        supplier.onTime / supplier.deliveries >= 0.7 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                        'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {Math.round((supplier.onTime / supplier.deliveries) * 100)}%
                      </span>
                    </td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-xs text-center">
                      <div className="flex items-center justify-center gap-0.5">
                        <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-gray-700 dark:text-gray-300 font-medium">{supplier.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );

  // ====== TABS ======
  const tabs = [
    { id: 'sales', label: 'Sales', icon: <DollarSign className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
    { id: 'orders', label: 'Orders', icon: <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
    { id: 'inventory', label: 'Inventory', icon: <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
    { id: 'products', label: 'Top Products', icon: <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
    { id: 'customers', label: 'Customers', icon: <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
    { id: 'suppliers', label: 'Suppliers', icon: <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> }
  ];

  // ====== RENDER CONTENT ======
  const renderContent = () => {
    switch(activeTab) {
      case 'sales': return renderSalesCharts();
      case 'orders': return renderOrderCharts();
      case 'inventory': return renderInventoryCharts();
      case 'products': return renderTopProducts();
      case 'customers': return renderCustomerGrowth();
      case 'suppliers': return renderSupplierPerformance();
      default: return renderSalesCharts();
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4 sm:space-y-6 mt-12 sm:mt-16 p-3 sm:p-0">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div><div className="h-8 sm:h-10 w-40 sm:w-56 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" /></div>
          <div className="h-10 sm:h-12 w-32 sm:w-40 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-2xl p-3 sm:p-5 h-20 sm:h-28 animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-2xl p-4 sm:p-6 h-48 sm:h-64 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 sm:space-y-6 mt-10 sm:mt-16 p-3 sm:p-0">
      
      {/* Toasts */}
      <div>
        {toasts.map(toast => (
          <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} />
        ))}
      </div>

      {/* ====== HEADER ====== */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 animate-slideUp -mt-10 sm:-mt-15">
        <div>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-emerald-400 to-orange-400 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-xl shadow-emerald-500/30 animate-bounce-subtle">
              <BarChart3 className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
            </div>
            <div>
              <h2 className="text-base sm:text-2xl lg:text-3xl font-bold">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-orange-500">
                  Dashboard Charts
                </span>
              </h2>
              <p className="text-[10px] sm:text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="hidden xs:inline text-gray-600 dark:text-gray-400">Visualize key business metrics with interactive charts</span>
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap w-full sm:w-auto">
          <button onClick={handleExport} className="flex-1 sm:flex-none px-2.5 sm:px-4 py-1.5 sm:py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2 hover:scale-105 duration-300 justify-center">
            <Download className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600" /> <span className="hidden sm:inline text-gray-700 dark:text-gray-300">Export</span>
          </button>
          <button onClick={handlePrint} className="flex-1 sm:flex-none px-2.5 sm:px-4 py-1.5 sm:py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2 hover:scale-105 duration-300 justify-center">
            <Printer className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600" /> <span className="hidden sm:inline text-gray-700 dark:text-gray-300">Print</span>
          </button>
          <button onClick={handleRefresh} className="flex-1 sm:flex-none px-3 sm:px-4 py-1.5 sm:py-2.5 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg sm:rounded-xl hover:from-emerald-700 hover:to-orange-600 transition-all text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2 shadow-lg shadow-emerald-500/25 hover:scale-105 duration-300 justify-center">
            <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4 text-white" /> <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* ====== TABS ====== */}
      <div className="flex flex-wrap gap-1 border-b border-gray-200 dark:border-gray-700 pb-1.5 sm:pb-2 bg-white dark:bg-gray-800 p-1.5 sm:p-2 rounded-xl sm:rounded-2xl shadow-lg animate-slideUp">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-2.5 sm:px-5 py-1.5 sm:py-2.5 text-[8px] sm:text-xs font-medium rounded-lg sm:rounded-xl transition-all flex items-center gap-1 sm:gap-2 hover:scale-105 duration-300 ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {tab.icon}
            <span className="text-gray-700 dark:text-gray-300">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* ====== CONTENT ====== */}
      {renderContent()}

      {/* ====== GLOBAL ANIMATION STYLES ====== */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
        @keyframes slideInRight { from { opacity: 0; transform: translateX(50px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes bounce-subtle { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
        .animate-slideUp { animation: slideUp 0.5s ease-out; }
        .animate-scaleIn { animation: scaleIn 0.3s ease-out; }
        .animate-slideInRight { animation: slideInRight 0.4s ease-out; }
        .animate-bounce-subtle { animation: bounce-subtle 2s ease-in-out infinite; }
        @media (max-width: 480px) {
          .xs\\:inline {
            display: inline;
          }
        }
        @media (min-width: 481px) {
          .xs\\:inline {
            display: none;
          }
        }
        @media (min-width: 640px) {
          .xs\\:inline {
            display: inline;
          }
        }
      `}</style>
    </div>
  );
};

export default DashboardCharts;