// src/Components/admin/inventory/NotificationSystem.jsx

import React, { useState, useEffect } from 'react';
import {
  Bell, BellRing, BellOff, CheckCircle, X, AlertCircle,
  Info, Eye, Filter, Download, Printer, RefreshCw,
  Loader, Sparkles, TrendingUp, ArrowUp, ArrowDown,
  Moon, Sun, Search, Grid, List, Plus, Edit, Trash2,
  Settings, Copy, Save, Calendar, Clock, Tag,
  Package, Truck, ShoppingCart, Users, DollarSign,
  AlertTriangle, Gift, Star, Crown, Zap, Shield,
  User, Building, Mail, Phone, MapPin, Globe,
  MessageCircle, ThumbsUp, Award, Medal, Trophy,
  Flame, Target, Compass, Navigation, Rocket,
  Zap as ZapIcon, Sparkles as SparklesIcon,
  CheckCircle as CheckCircleIcon, XCircle,
  Clock as ClockIcon, Calendar as CalendarIcon,
  Bell as BellIcon, BellRing as BellRingIcon,
  BellOff as BellOffIcon, Eye as EyeIcon,
  Filter as FilterIcon, Download as DownloadIcon,
  Printer as PrinterIcon, RefreshCw as RefreshCwIcon,
  FolderOpen, Inbox, Archive, Trash, MailOpen,
  MailCheck, MailX, MailQuestion, Send, Reply,
  Star as StarIcon, Heart, Bookmark, Flag,
  Layers, BarChart3, PieChart, Activity
} from 'lucide-react';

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
    warning: <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5" />
  };

  const gradients = {
    success: 'from-emerald-400 to-teal-500',
    error: 'from-rose-400 to-red-500',
    info: 'from-blue-400 to-indigo-500',
    warning: 'from-amber-400 to-orange-500'
  };

  return (
    <div className="fixed top-20 sm:top-24 right-2 sm:right-6 z-[100] max-w-[70%] sm:max-w-sm w-full animate-slideInRight mt-15">
      <div className={`bg-gradient-to-r ${gradients[type]} text-white rounded-xl sm:rounded-2xl shadow-2xl p-3 sm:p-5 flex items-center gap-2 sm:gap-4 backdrop-blur-sm shadow-lg shadow-${type === 'success' ? 'emerald' : type === 'error' ? 'red' : type === 'warning' ? 'amber' : 'blue'}-500/30`}>
        <div className="flex-shrink-0 bg-white/20 rounded-lg sm:rounded-xl p-1.5 sm:p-2 backdrop-blur-sm">
          {icons[type]}
        </div>
        <p className="text-xs sm:text-sm font-medium flex-1 leading-relaxed">{message}</p>
        <button onClick={onClose} className="hover:bg-white/20 rounded-lg sm:rounded-xl p-1 sm:p-1.5 transition-all duration-200 hover:scale-110">
          <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>
    </div>
  );
};

// ====== NOTIFICATION CARD ======
const NotificationCard = ({ notification, onMarkRead, onDelete, onMarkUnread, isBulkMode, isSelected, onSelect }) => {
  const getIcon = (type) => {
    const icons = {
      order: <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />,
      payment: <DollarSign className="w-4 h-4 sm:w-5 sm:h-5" />,
      inventory: <Package className="w-4 h-4 sm:w-5 sm:h-5" />,
      expiry: <Clock className="w-4 h-4 sm:w-5 sm:h-5" />,
      cancellation: <X className="w-4 h-4 sm:w-5 sm:h-5" />,
      delivery: <Truck className="w-4 h-4 sm:w-5 sm:h-5" />,
      supplier: <Users className="w-4 h-4 sm:w-5 sm:h-5" />,
      system: <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
    };
    return icons[type] || <Bell className="w-4 h-4 sm:w-5 sm:h-5" />;
  };

  const getGradient = (type) => {
    const gradients = {
      order: 'from-blue-400 to-indigo-500',
      payment: 'from-emerald-400 to-teal-500',
      inventory: 'from-amber-400 to-orange-500',
      expiry: 'from-rose-400 to-red-500',
      cancellation: 'from-rose-400 to-red-500',
      delivery: 'from-violet-400 to-purple-500',
      supplier: 'from-cyan-400 to-sky-500',
      system: 'from-gray-400 to-slate-500'
    };
    return gradients[type] || 'from-gray-400 to-slate-500';
  };

  const getBadgeColor = (type) => {
    const colors = {
      order: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      payment: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
      inventory: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
      expiry: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
      cancellation: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
      delivery: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
      supplier: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
      system: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400'
    };
    return colors[type] || 'bg-gray-100 text-gray-700';
  };

  const getTimeAgo = (date) => {
    const diff = Date.now() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className={`group relative bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-xl sm:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden border ${isSelected ? 'border-emerald-500 ring-2 ring-emerald-500/50 ring-offset-2 dark:ring-offset-gray-900' : 'border-gray-100 dark:border-gray-700/50'} ${!notification.read ? 'bg-gradient-to-br from-emerald-50/80 to-orange-50/80 dark:from-emerald-950/20 dark:to-orange-950/20' : ''}`}>
      <div className={`h-1 sm:h-1.5 bg-gradient-to-r ${getGradient(notification.type)}`}></div>
      
      <div className="p-4 sm:p-6">
        <div className="flex items-start gap-3 sm:gap-5">
          {isBulkMode && (
            <div className="flex-shrink-0 pt-1">
              <input 
                type="checkbox" 
                checked={isSelected} 
                onChange={() => onSelect(notification.id)} 
                className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 rounded-lg border-2 border-gray-300 dark:border-gray-600 focus:ring-emerald-500 focus:ring-offset-2 cursor-pointer transition-all duration-200"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}
          
          <div className="relative flex-shrink-0">
            <div className={`w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br ${getGradient(notification.type)} rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-lg shadow-${notification.type === 'order' ? 'indigo' : notification.type === 'payment' ? 'emerald' : notification.type === 'inventory' ? 'amber' : notification.type === 'expiry' ? 'rose' : 'violet'}-500/30 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
              {getIcon(notification.type)}
            </div>
            {!notification.read && (
              <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-rose-500 rounded-full animate-pulse ring-2 ring-white dark:ring-gray-800"></div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 sm:gap-3">
              <div>
                <h4 className={`font-semibold text-xs sm:text-sm ${!notification.read ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                  {notification.title}
                </h4>
                <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed line-clamp-2">{notification.message}</p>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-3 mt-2 sm:mt-4">
              <span className={`text-[8px] sm:text-[10px] px-2 sm:px-3 py-1 sm:py-1.5 rounded-full font-medium ${getBadgeColor(notification.type)}`}>
                {notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
              </span>
              <span className="text-[8px] sm:text-[10px] text-gray-400 dark:text-gray-500 flex items-center gap-1 sm:gap-1.5">
                <Clock className="w-2 h-2 sm:w-3 sm:h-3" />
                {getTimeAgo(notification.createdAt)}
              </span>
              {notification.priority === 'high' && (
                <span className="text-[8px] sm:text-[10px] text-rose-500 dark:text-rose-400 flex items-center gap-1 sm:gap-1.5 animate-pulse">
                  <Flame className="w-2 h-2 sm:w-3 sm:h-3" /> Urgent
                </span>
              )}
            </div>
          </div>
        </div>
        
        {!isBulkMode && (
          <div className="flex items-center justify-end gap-1.5 sm:gap-2 mt-3 sm:mt-5 pt-3 sm:pt-4 border-t border-gray-100 dark:border-gray-700/50">
            {!notification.read ? (
              <>
                <button 
                  onClick={() => onMarkRead(notification.id)}
                  className="px-2.5 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-[10px] font-medium bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:hover:bg-emerald-900/40 rounded-lg sm:rounded-xl transition-all duration-300 flex items-center gap-1 sm:gap-1.5 hover:scale-105 hover:shadow-lg"
                >
                  <MailCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> <span className="hidden xs:inline">Mark Read</span>
                </button>
                <button 
                  onClick={() => onDelete(notification.id)}
                  className="px-2.5 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-[10px] font-medium bg-rose-50 text-rose-500 hover:bg-rose-100 dark:bg-rose-900/20 dark:text-rose-400 dark:hover:bg-rose-900/40 rounded-lg sm:rounded-xl transition-all duration-300 flex items-center gap-1 sm:gap-1.5 hover:scale-105 hover:shadow-lg"
                >
                  <Trash2 className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> <span className="hidden xs:inline">Delete</span>
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => onMarkUnread(notification.id)}
                  className="px-2.5 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-[10px] font-medium bg-orange-50 text-orange-600 hover:bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:hover:bg-orange-900/40 rounded-lg sm:rounded-xl transition-all duration-300 flex items-center gap-1 sm:gap-1.5 hover:scale-105 hover:shadow-lg"
                >
                  <Mail className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> <span className="hidden xs:inline">Unread</span>
                </button>
                <button 
                  onClick={() => onDelete(notification.id)}
                  className="px-2.5 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-[10px] font-medium bg-rose-50 text-rose-500 hover:bg-rose-100 dark:bg-rose-900/20 dark:text-rose-400 dark:hover:bg-rose-900/40 rounded-lg sm:rounded-xl transition-all duration-300 flex items-center gap-1 sm:gap-1.5 hover:scale-105 hover:shadow-lg"
                >
                  <Trash2 className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> <span className="hidden xs:inline">Delete</span>
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// ====== CONFIRM DELETE MODAL ======
const ConfirmDeleteModal = ({ isOpen, onClose, onConfirm, title, message, count = 1 }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[200] animate-fadeIn p-2 sm:p-4">
      <div className="bg-white dark:bg-gray-800/95 rounded-2xl sm:rounded-3xl shadow-2xl max-w-[95%] sm:max-w-md w-full border border-rose-200 dark:border-rose-800/50 animate-scaleIn overflow-hidden">
        <div className="p-4 sm:p-8">
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-rose-400 to-rose-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-xl shadow-rose-500/30">
              <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <div>
              <h3 className="text-base sm:text-xl font-bold text-gray-900 dark:text-white">Delete Notification</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1">{title}</p>
            </div>
          </div>
        </div>
        
        <div className="px-4 sm:px-8 pb-4 sm:pb-6">
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{message}</p>
          {count > 1 && (
            <p className="text-xs text-rose-500 dark:text-rose-400 mt-2 sm:mt-3 font-medium">
              You are about to delete {count} notifications
            </p>
          )}
          <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
            <button 
              onClick={onClose}
              className="flex-1 py-2.5 sm:py-3.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg sm:rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 text-xs sm:text-sm"
            >
              Cancel
            </button>
            <button 
              onClick={onConfirm}
              className="flex-1 py-2.5 sm:py-3.5 bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-lg sm:rounded-xl font-medium hover:from-rose-600 hover:to-rose-700 transition-all duration-300 text-xs sm:text-sm shadow-lg shadow-rose-500/30 flex items-center justify-center gap-1.5 sm:gap-2 hover:scale-105"
            >
              <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ====== STAT CARD ======
const StatCard = ({ icon, label, value, color, trend, trendValue }) => {
  const gradients = {
    emerald: 'from-emerald-400 to-emerald-600',
    orange: 'from-orange-400 to-orange-600',
    teal: 'from-teal-400 to-teal-600',
    amber: 'from-amber-400 to-amber-600'
  };

  return (
    <div className="group bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700/50">
      <div className="flex items-center justify-between">
        <div className={`w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br ${gradients[color]} rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-lg shadow-${color}-500/30 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center gap-0.5 sm:gap-1 text-[8px] sm:text-[10px] font-medium ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
            {trend === 'up' ? <ArrowUp className="w-2 h-2 sm:w-3 sm:h-3" /> : <ArrowDown className="w-2 h-2 sm:w-3 sm:h-3" />}
            {trendValue}
          </div>
        )}
      </div>
      <div className="mt-2 sm:mt-4">
        <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1">{label}</p>
      </div>
    </div>
  );
};

// ====== MAIN COMPONENT ======
const NotificationSystem = () => {
  const [notifications, setNotifications] = useState([]);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedIds, setSelectedIds] = useState([]);
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterType, setFilterType] = useState('all');
  const [filterDate, setFilterDate] = useState('all');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteType, setDeleteType] = useState('single');

  const generateSampleNotifications = () => {
    const now = new Date();
    const types = ['order', 'payment', 'inventory', 'expiry', 'cancellation', 'delivery', 'supplier', 'system'];
    const titles = {
      order: ['🛒 New Order #ORD-001', '📦 Order #ORD-002 Placed', '🛍️ New Order Received', '📋 Order Confirmed'],
      payment: ['💰 Payment Received ₹1,200', '💳 Payment Confirmed ₹3,500', '❌ Payment Failed', '🔄 Refund Processed'],
      inventory: ['⚠️ Low Stock: Fresh Apples', '📦 Stock Alert: Basmati Rice', '🚫 Out of Stock: Almonds'],
      expiry: ['⏰ Product Expiry Alert: Milk', '⚠️ Expiry Warning: Cheese', '📅 Expiry Notice: Yogurt'],
      cancellation: ['❌ Order Cancelled #ORD-005', '📝 Cancellation Requested', '🚫 Order Cancelled by Customer'],
      delivery: ['🚚 Delivery Update: Out for Delivery', '✅ Delivered Successfully', '⏳ Delivery Delayed'],
      supplier: ['📋 Supplier Payment Due', '📦 Supplier Order Placed', '👤 New Supplier Registered'],
      system: ['🔧 System Update Completed', '🛠️ Maintenance Scheduled', '🔒 Security Alert']
    };
    const messages = {
      order: ['New order has been placed and is ready for processing', 'Order is ready for fulfillment', 'Customer order has been confirmed'],
      payment: ['Payment has been received and verified', 'Payment was successful and processed', 'Refund has been processed successfully'],
      inventory: ['Stock is running low, please reorder soon', 'Please reorder to maintain inventory levels', 'Product is currently out of stock'],
      expiry: ['Product will expire within 48 hours', 'Please check expiry dates immediately', 'Product has reached expiry date'],
      cancellation: ['Order has been cancelled successfully', 'Cancellation has been processed', 'Order was cancelled by customer'],
      delivery: ['Package is out for delivery', 'Delivery was successful and confirmed', 'Delivery is delayed due to weather'],
      supplier: ['Payment to supplier is due within 3 days', 'Order has been placed with supplier', 'New supplier has been registered'],
      system: ['System update has been completed successfully', 'Maintenance is scheduled for 2 AM', 'Security alert detected and logged']
    };

    const notifications = [];
    for (let i = 0; i < 30; i++) {
      const type = types[i % types.length];
      const date = new Date(now);
      date.setMinutes(date.getMinutes() - Math.floor(Math.random() * 1440));
      
      notifications.push({
        id: i + 1,
        type: type,
        title: titles[type][i % titles[type].length],
        message: messages[type][i % messages[type].length],
        read: Math.random() > 0.4,
        createdAt: date.toISOString(),
        updatedAt: date.toISOString(),
        link: '#',
        priority: Math.random() > 0.7 ? 'high' : 'normal'
      });
    }
    return notifications;
  };

  const sampleNotifications = generateSampleNotifications();

  useEffect(() => {
    setTimeout(() => { loadNotifications(); setIsLoading(false); }, 500);
  }, []);

  const loadNotifications = () => {
    const saved = localStorage.getItem('notificationsData');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data?.length) {
          setNotifications(data);
          setFilteredNotifications(data);
          return;
        }
      } catch (e) {}
    }
    setNotifications(sampleNotifications);
    setFilteredNotifications(sampleNotifications);
    localStorage.setItem('notificationsData', JSON.stringify(sampleNotifications));
  };

  useEffect(() => {
    let filtered = [...notifications];
    
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(n =>
        n.title.toLowerCase().includes(term) ||
        n.message.toLowerCase().includes(term)
      );
    }

    if (activeTab === 'unread') {
      filtered = filtered.filter(n => !n.read);
    } else if (activeTab === 'read') {
      filtered = filtered.filter(n => n.read);
    }

    if (filterType !== 'all') {
      filtered = filtered.filter(n => n.type === filterType);
    }

    if (filterDate === 'today') {
      const today = new Date().toDateString();
      filtered = filtered.filter(n => new Date(n.createdAt).toDateString() === today);
    } else if (filterDate === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      filtered = filtered.filter(n => new Date(n.createdAt) >= weekAgo);
    } else if (filterDate === 'month') {
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      filtered = filtered.filter(n => new Date(n.createdAt) >= monthAgo);
    }

    setFilteredNotifications(filtered);
  }, [searchTerm, notifications, activeTab, filterType, filterDate]);

  const stats = {
    total: notifications.length,
    unread: notifications.filter(n => !n.read).length,
    read: notifications.filter(n => n.read).length,
    today: notifications.filter(n => new Date(n.createdAt).toDateString() === new Date().toDateString()).length
  };

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const handleMarkRead = (id) => {
    const updated = notifications.map(n => 
      n.id === id ? { ...n, read: true, updatedAt: new Date().toISOString() } : n
    );
    setNotifications(updated);
    setFilteredNotifications(updated);
    localStorage.setItem('notificationsData', JSON.stringify(updated));
    showToast('✨ Notification marked as read', 'success');
  };

  const handleMarkUnread = (id) => {
    const updated = notifications.map(n => 
      n.id === id ? { ...n, read: false, updatedAt: new Date().toISOString() } : n
    );
    setNotifications(updated);
    setFilteredNotifications(updated);
    localStorage.setItem('notificationsData', JSON.stringify(updated));
    showToast('✨ Notification marked as unread', 'success');
  };

  const handleMarkAllRead = () => {
    if (notifications.filter(n => !n.read).length === 0) {
      showToast('All notifications are already read', 'info');
      return;
    }
    const updated = notifications.map(n => ({ ...n, read: true, updatedAt: new Date().toISOString() }));
    setNotifications(updated);
    setFilteredNotifications(updated);
    localStorage.setItem('notificationsData', JSON.stringify(updated));
    showToast('✨ All notifications marked as read', 'success');
  };

  const handleDeleteSingle = (id) => {
    setDeleteTarget({ id, type: 'single' });
    setShowDeleteModal(true);
  };

  const confirmDeleteSingle = () => {
    if (!deleteTarget) return;
    const updated = notifications.filter(n => n.id !== deleteTarget.id);
    setNotifications(updated);
    setFilteredNotifications(updated);
    localStorage.setItem('notificationsData', JSON.stringify(updated));
    setShowDeleteModal(false);
    setDeleteTarget(null);
    showToast('🗑️ Notification deleted', 'info');
  };

  const handleDeleteAll = () => {
    if (notifications.length === 0) {
      showToast('No notifications to delete', 'info');
      return;
    }
    setDeleteTarget({ type: 'all' });
    setShowDeleteModal(true);
  };

  const confirmDeleteAll = () => {
    setNotifications([]);
    setFilteredNotifications([]);
    localStorage.setItem('notificationsData', JSON.stringify([]));
    setShowDeleteModal(false);
    setDeleteTarget(null);
    showToast('🗑️ All notifications deleted', 'info');
  };

  const handleBulkDelete = () => {
    if (selectedIds.length === 0) {
      showToast('Please select notifications to delete', 'warning');
      return;
    }
    setDeleteTarget({ ids: [...selectedIds], type: 'bulk' });
    setShowDeleteModal(true);
  };

  const confirmBulkDelete = () => {
    if (!deleteTarget || !deleteTarget.ids) return;
    const updated = notifications.filter(n => !deleteTarget.ids.includes(n.id));
    setNotifications(updated);
    setFilteredNotifications(updated);
    localStorage.setItem('notificationsData', JSON.stringify(updated));
    setSelectedIds([]);
    setIsBulkMode(false);
    setShowDeleteModal(false);
    setDeleteTarget(null);
    showToast(`🗑️ ${deleteTarget.ids.length} notifications deleted`, 'info');
  };

  const handleBulkMarkRead = () => {
    if (selectedIds.length === 0) {
      showToast('Please select notifications to mark as read', 'warning');
      return;
    }
    const updated = notifications.map(n => 
      selectedIds.includes(n.id) ? { ...n, read: true, updatedAt: new Date().toISOString() } : n
    );
    setNotifications(updated);
    setFilteredNotifications(updated);
    localStorage.setItem('notificationsData', JSON.stringify(updated));
    setSelectedIds([]);
    setIsBulkMode(false);
    showToast(`✨ ${selectedIds.length} notifications marked as read`, 'success');
  };

  const toggleBulkMode = () => {
    setIsBulkMode(!isBulkMode);
    if (isBulkMode) {
      setSelectedIds([]);
    }
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      loadNotifications();
      setIsLoading(false);
      showToast('🔄 Notifications refreshed!', 'success');
    }, 1000);
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredNotifications.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredNotifications.map(n => n.id));
    }
  };

  const getTypeLabel = (type) => {
    const labels = {
      order: 'Order',
      payment: 'Payment',
      inventory: 'Inventory',
      expiry: 'Expiry',
      cancellation: 'Cancellation',
      delivery: 'Delivery',
      supplier: 'Supplier',
      system: 'System'
    };
    return labels[type] || 'System';
  };

  const getTypeColor = (type) => {
    const colors = {
      order: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      payment: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
      inventory: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
      expiry: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
      cancellation: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
      delivery: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
      supplier: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
      system: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400'
    };
    return colors[type] || 'bg-gray-100 text-gray-700';
  };

  const getTimeAgo = (date) => {
    const diff = Date.now() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return new Date(date).toLocaleDateString();
  };

  if (isLoading) {
    return (
      <div className="space-y-4 sm:space-y-8 mt-12 sm:mt-16 p-3 sm:p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
          <div><div className="h-8 sm:h-12 w-40 sm:w-64 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-2xl sm:rounded-3xl animate-pulse" /></div>
          <div className="h-10 sm:h-14 w-36 sm:w-48 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-2xl sm:rounded-3xl animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800/80 rounded-2xl sm:rounded-3xl p-3 sm:p-6 h-20 sm:h-32 animate-pulse" />
          ))}
        </div>
        <div className="space-y-3 sm:space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800/80 rounded-2xl sm:rounded-3xl p-4 sm:p-6 h-20 sm:h-28 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-8 mt-10 sm:mt-16 p-3 sm:p-6 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-emerald-950/20 min-h-screen">
      
      {/* Toasts */}
      <div>
        {toasts.map(toast => (
          <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} />
        ))}
      </div>

      {/* ====== HEADER ====== */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6 animate-slideUp -mt-20 sm:-mt-30">
        <div>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative">
              <div className="w-10 h-10 sm:w-16 sm:h-16 bg-gradient-to-br from-emerald-400 via-emerald-500 to-orange-400 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-emerald-500/40 animate-float">
                <BellRing className="w-5 h-5 sm:w-8 sm:h-8" />
              </div>
              {stats.unread > 0 && (
                <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-4 h-4 sm:w-6 sm:h-6 bg-rose-500 rounded-full flex items-center justify-center text-[8px] sm:text-[10px] font-bold text-white shadow-lg shadow-rose-500/50 animate-pulse">
                  {stats.unread}
                </div>
              )}
            </div>
            <div>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-orange-500 dark:from-emerald-400 dark:via-emerald-300 dark:to-orange-400">
                  Notification Center
                </span>
              </h2>
              <p className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="hidden xs:inline">Stay updated with real-time alerts</span>
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-3 flex-wrap w-full sm:w-auto">
          <button 
            onClick={toggleBulkMode}
            className={`px-3 sm:px-5 py-2 sm:py-3 rounded-xl sm:rounded-2xl transition-all duration-500 text-[10px] sm:text-sm font-medium flex items-center gap-1.5 sm:gap-2 hover:scale-105 flex-1 sm:flex-none justify-center ${
              isBulkMode 
                ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-xl shadow-emerald-500/30' 
                : 'bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">{isBulkMode ? 'Exit Bulk' : 'Bulk Actions'}</span>
          </button>
          <button 
            onClick={handleMarkAllRead}
            className="px-3 sm:px-5 py-2 sm:py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl sm:rounded-2xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-500 text-[10px] sm:text-sm font-medium flex items-center gap-1.5 sm:gap-2 hover:scale-105 shadow-xl shadow-emerald-500/30 flex-1 sm:flex-none justify-center"
          >
            <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Mark All Read</span>
          </button>
          <button 
            onClick={handleRefresh}
            className="px-3 sm:px-5 py-2 sm:py-3 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl sm:rounded-2xl hover:border-emerald-300 dark:hover:border-emerald-700 transition-all duration-500 text-[10px] sm:text-sm font-medium flex items-center gap-1.5 sm:gap-2 hover:scale-105 text-gray-700 dark:text-gray-300 flex-1 sm:flex-none justify-center"
          >
            <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500" />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* ====== STATS ====== */}
      <div className="grid grid-cols-2 sm:grid-cols-4  gap-3 sm:gap-6 animate-slideUp">
        <StatCard 
          icon={<Bell className="w-4 h-4 sm:w-6 sm:h-6" />} 
          label="Total" 
          value={stats.total} 
          color="emerald"
          trend="up"
          trendValue="+12%"
        />
        <StatCard 
          icon={<BellRing className="w-4 h-4 sm:w-6 sm:h-6" />} 
          label="Unread" 
          value={stats.unread} 
          color="orange"
          trend="up"
          trendValue="+5%"
        />
        <StatCard 
          icon={<MailOpen className="w-4 h-4 sm:w-6 sm:h-6" />} 
          label="Read" 
          value={stats.read} 
          color="teal"
          trend="down"
          trendValue="-3%"
        />
        <StatCard 
          icon={<Calendar className="w-4 h-4 sm:w-6 sm:h-6" />} 
          label="Today" 
          value={stats.today} 
          color="amber"
          trend="up"
          trendValue="+8%"
        />
      </div>

      {/* ====== BULK ACTIONS BAR ====== */}
      {isBulkMode && (
        <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-orange-50 dark:from-emerald-950/30 dark:via-teal-950/30 dark:to-orange-950/30 rounded-xl sm:rounded-3xl p-3 sm:p-5 border-2 border-emerald-200 dark:border-emerald-800/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 animate-fadeIn backdrop-blur-sm">
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/30">
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <span className="font-semibold text-gray-800 dark:text-gray-200 text-xs sm:text-sm">
                {selectedIds.length > 0 ? `${selectedIds.length} selected` : 'Select notifications'}
              </span>
              {selectedIds.length > 0 && (
                <button 
                  onClick={toggleSelectAll}
                  className="ml-2 sm:ml-3 text-[10px] sm:text-xs text-emerald-600 dark:text-emerald-400 hover:underline font-medium"
                >
                  {selectedIds.length === filteredNotifications.length ? 'Deselect All' : 'Select All'}
                </button>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-3 flex-wrap w-full sm:w-auto">
            <button 
              onClick={handleBulkMarkRead} 
              className={`px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl text-[10px] sm:text-sm font-medium transition-all duration-300 hover:scale-105 flex-1 sm:flex-none justify-center ${
                selectedIds.length > 0 
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-xl shadow-emerald-500/30 hover:from-emerald-600 hover:to-teal-700' 
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
              }`}
              disabled={selectedIds.length === 0}
            >
              <MailCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline mr-1 sm:mr-2" /> <span className="hidden xs:inline">Mark Read</span>
            </button>
            <button 
              onClick={handleBulkDelete} 
              className={`px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl text-[10px] sm:text-sm font-medium transition-all duration-300 hover:scale-105 flex-1 sm:flex-none justify-center ${
                selectedIds.length > 0 
                  ? 'bg-gradient-to-r from-rose-500 to-red-600 text-white shadow-xl shadow-rose-500/30 hover:from-rose-600 hover:to-red-700' 
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
              }`}
              disabled={selectedIds.length === 0}
            >
              <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline mr-1 sm:mr-2" /> <span className="hidden xs:inline">Delete</span>
            </button>
            <button 
              onClick={() => { setSelectedIds([]); }} 
              className="px-3 sm:px-5 py-1.5 sm:py-2.5 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl hover:border-gray-300 dark:hover:border-gray-600 text-[10px] sm:text-sm font-medium transition-all duration-300 hover:scale-105 text-gray-700 dark:text-gray-300 flex-1 sm:flex-none justify-center"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* ====== TABS & FILTERS ====== */}
      <div className="flex flex-col gap-3 sm:gap-4 animate-slideUp">
        <div className="flex flex-wrap gap-1.5 sm:gap-2 p-1.5 sm:p-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700/50">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 sm:px-6 py-2 sm:py-3 text-[8px] sm:text-xs font-semibold rounded-xl sm:rounded-2xl transition-all duration-500 flex items-center gap-1.5 sm:gap-2 hover:scale-105 ${
              activeTab === 'all'
                ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-xl shadow-emerald-500/30'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            <Bell className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">All</span> ({stats.total})
          </button>
          <button
            onClick={() => setActiveTab('unread')}
            className={`px-3 sm:px-6 py-2 sm:py-3 text-[8px] sm:text-xs font-semibold rounded-xl sm:rounded-2xl transition-all duration-500 flex items-center gap-1.5 sm:gap-2 hover:scale-105 ${
              activeTab === 'unread'
                ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-xl shadow-emerald-500/30'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            <BellRing className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">Unread</span> ({stats.unread})
            {stats.unread > 0 && <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-rose-500 rounded-full animate-pulse"></span>}
          </button>
          <button
            onClick={() => setActiveTab('read')}
            className={`px-3 sm:px-6 py-2 sm:py-3 text-[8px] sm:text-xs font-semibold rounded-xl sm:rounded-2xl transition-all duration-500 flex items-center gap-1.5 sm:gap-2 hover:scale-105 ${
              activeTab === 'read'
                ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-xl shadow-emerald-500/30'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            <MailOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">Read</span> ({stats.read})
          </button>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 sm:gap-3 p-2 sm:p-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700/50">
          <div className="flex-1 min-w-[150px] sm:min-w-[220px] relative">
            <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              className="w-full pl-8 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-3 bg-gray-50 dark:bg-gray-900/50 border-2 border-gray-200 dark:border-gray-700 rounded-xl sm:rounded-2xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20 dark:focus:ring-emerald-400/10 transition-all duration-300 text-gray-800 dark:text-white text-xs sm:text-sm" 
            />
          </div>
          <select 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)}
            className="px-2 sm:px-5 py-2 sm:py-3 bg-gray-50 dark:bg-gray-900/50 border-2 border-gray-200 dark:border-gray-700 rounded-xl sm:rounded-2xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20 dark:focus:ring-emerald-400/10 transition-all duration-300 text-gray-800 dark:text-white text-[10px] sm:text-sm cursor-pointer flex-1 sm:flex-none"
          >
            <option value="all">All Types</option>
            <option value="order">🛒 Order</option>
            <option value="payment">💰 Payment</option>
            <option value="inventory">📦 Inventory</option>
            <option value="expiry">⏰ Expiry</option>
            <option value="cancellation">❌ Cancel</option>
            <option value="delivery">🚚 Delivery</option>
            <option value="supplier">👥 Supplier</option>
            <option value="system">🔔 System</option>
          </select>
          <select 
            value={filterDate} 
            onChange={(e) => setFilterDate(e.target.value)}
            className="px-2 sm:px-5 py-2 sm:py-3 bg-gray-50 dark:bg-gray-900/50 border-2 border-gray-200 dark:border-gray-700 rounded-xl sm:rounded-2xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20 dark:focus:ring-emerald-400/10 transition-all duration-300 text-gray-800 dark:text-white text-[10px] sm:text-sm cursor-pointer flex-1 sm:flex-none"
          >
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
          <div className="flex items-center gap-1 sm:gap-2 bg-gray-50 dark:bg-gray-900/50 rounded-xl sm:rounded-2xl p-1 border-2 border-gray-200 dark:border-gray-700">
            <button 
              onClick={() => setViewMode('grid')} 
              className={`p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl transition-all duration-300 hover:scale-105 ${
                viewMode === 'grid' 
                  ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/30' 
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <Grid className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <button 
              onClick={() => setViewMode('list')} 
              className={`p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl transition-all duration-300 hover:scale-105 ${
                viewMode === 'list' 
                  ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/30' 
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              <List className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ====== CONTENT ====== */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6">
          {filteredNotifications.length === 0 ? (
            <div className="col-span-full text-center py-12 sm:py-20">
              <div className="text-5xl sm:text-7xl mb-4 sm:mb-6 animate-float">🔔</div>
              <h3 className="text-base sm:text-xl font-semibold text-gray-600 dark:text-gray-400">No notifications found</h3>
              <p className="text-xs sm:text-sm text-gray-400 dark:text-gray-500 mt-1 sm:mt-2">Try adjusting your filters or search terms</p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <NotificationCard 
                key={notification.id}
                notification={notification}
                onMarkRead={handleMarkRead}
                onMarkUnread={handleMarkUnread}
                onDelete={handleDeleteSingle}
                isBulkMode={isBulkMode}
                isSelected={selectedIds.includes(notification.id)}
                onSelect={toggleSelect}
              />
            ))
          )}
        </div>
      ) : (
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead className="bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-950/30 dark:to-orange-950/30 border-b-2 border-gray-200 dark:border-gray-700/50">
                <tr>
                  {isBulkMode && (
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-left w-8 sm:w-10">
                      <input 
                        type="checkbox" 
                        checked={selectedIds.length === filteredNotifications.length && filteredNotifications.length > 0} 
                        onChange={toggleSelectAll} 
                        className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 rounded-lg border-2 border-gray-300 dark:border-gray-600 focus:ring-emerald-500 focus:ring-offset-2 cursor-pointer transition-all duration-200" 
                      />
                    </th>
                  )}
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Notification</th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Time</th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-right text-[8px] sm:text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredNotifications.length === 0 ? (
                  <tr><td colSpan={isBulkMode ? 6 : 5} className="px-3 sm:px-6 py-8 sm:py-12 text-center text-gray-400 dark:text-gray-500 text-xs sm:text-sm">No notifications found</td></tr>
                ) : (
                  filteredNotifications.map((notification) => (
                    <tr key={notification.id} className={`border-b border-gray-100 dark:border-gray-700/30 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20 transition-all duration-300 ${!notification.read ? 'bg-emerald-50/30 dark:bg-emerald-950/10' : ''}`}>
                      {isBulkMode && (
                        <td className="px-3 sm:px-6 py-3 sm:py-4">
                          <input 
                            type="checkbox" 
                            checked={selectedIds.includes(notification.id)} 
                            onChange={() => toggleSelect(notification.id)} 
                            className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 rounded-lg border-2 border-gray-300 dark:border-gray-600 focus:ring-emerald-500 focus:ring-offset-2 cursor-pointer transition-all duration-200" 
                          />
                        </td>
                      )}
                      <td className="px-3 sm:px-6 py-3 sm:py-4">
                        <span className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-[8px] sm:text-[10px] font-semibold flex items-center gap-1 sm:gap-1.5 ${getTypeColor(notification.type)}`}>
                          {notification.type === 'order' && <ShoppingCart className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
                          {notification.type === 'payment' && <DollarSign className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
                          {notification.type === 'inventory' && <Package className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
                          {notification.type === 'expiry' && <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
                          {notification.type === 'cancellation' && <X className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
                          {notification.type === 'delivery' && <Truck className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
                          {notification.type === 'supplier' && <Users className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
                          {notification.type === 'system' && <Bell className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
                          <span className="hidden sm:inline">{getTypeLabel(notification.type)}</span>
                        </span>
                      </td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4">
                        <div>
                          <p className={`text-[10px] sm:text-xs font-semibold ${!notification.read ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                            {notification.title}
                          </p>
                          <p className="text-[8px] sm:text-[10px] text-gray-400 dark:text-gray-500 truncate max-w-[120px] sm:max-w-[250px] mt-0.5">{notification.message}</p>
                        </div>
                      </td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-[8px] sm:text-[10px] text-gray-500 dark:text-gray-400">{getTimeAgo(notification.createdAt)}</td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4">
                        {notification.read ? (
                          <span className="text-[8px] sm:text-[10px] text-gray-400 flex items-center gap-1 sm:gap-1.5">
                            <MailOpen className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> <span className="hidden xs:inline">Read</span>
                          </span>
                        ) : (
                          <span className="text-[8px] sm:text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 sm:gap-1.5 animate-pulse">
                            <BellRing className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> <span className="hidden xs:inline">Unread</span>
                          </span>
                        )}
                      </td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-right">
                        {!isBulkMode && (
                          <div className="flex items-center justify-end gap-1 sm:gap-2">
                            {!notification.read ? (
                              <button onClick={() => handleMarkRead(notification.id)} className="p-1 sm:p-2 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" title="Mark Read">
                                <MailCheck className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                              </button>
                            ) : (
                              <button onClick={() => handleMarkUnread(notification.id)} className="p-1 sm:p-2 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" title="Mark Unread">
                                <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-orange-600 dark:group-hover:text-orange-400" />
                              </button>
                            )}
                            <button onClick={() => handleDeleteSingle(notification.id)} className="p-1 sm:p-2 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" title="Delete">
                              <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-rose-600 dark:group-hover:text-rose-400" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ====== FOOTER ====== */}
      {filteredNotifications.length > 0 && (
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-[10px] sm:text-xs text-gray-400 dark:text-gray-500 border-t-2 border-gray-100 dark:border-gray-700/50 pt-4 sm:pt-6">
          <span className="flex items-center gap-1.5 sm:gap-2">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500 animate-pulse" />
            Showing <span className="text-emerald-600 dark:text-emerald-400 font-bold">{filteredNotifications.length}</span> of <span className="text-orange-600 dark:text-orange-400 font-bold">{notifications.length}</span>
          </span>
          <div className="flex items-center gap-2 sm:gap-4 flex-wrap justify-center">
            <span className="flex items-center gap-1 sm:gap-1.5">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-rose-500 rounded-full animate-pulse" />
              Unread: <span className="font-semibold text-rose-500">{stats.unread}</span>
            </span>
            {stats.unread > 0 && (
              <button onClick={handleMarkAllRead} className="text-emerald-600 dark:text-emerald-400 hover:underline transition-all duration-300 font-medium text-[10px] sm:text-xs">
                Mark all read
              </button>
            )}
            {notifications.length > 0 && (
              <button onClick={handleDeleteAll} className="text-rose-500 hover:underline transition-all duration-300 font-medium text-[10px] sm:text-xs">
                Delete all
              </button>
            )}
          </div>
        </div>
      )}

      {/* ====== CONFIRM DELETE MODAL ====== */}
      <ConfirmDeleteModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setDeleteTarget(null);
        }}
        onConfirm={() => {
          if (deleteTarget?.type === 'single') confirmDeleteSingle();
          else if (deleteTarget?.type === 'bulk') confirmBulkDelete();
          else if (deleteTarget?.type === 'all') confirmDeleteAll();
        }}
        title={
          deleteTarget?.type === 'single' ? 'Delete Notification' :
          deleteTarget?.type === 'bulk' ? 'Delete Multiple' :
          'Delete All'
        }
        message={
          deleteTarget?.type === 'single' ? 'Are you sure you want to delete this notification?' :
          deleteTarget?.type === 'bulk' ? `Are you sure you want to delete ${deleteTarget?.ids?.length || 0} notifications?` :
          'Are you sure you want to delete ALL notifications?'
        }
        count={deleteTarget?.type === 'bulk' ? deleteTarget?.ids?.length || 0 : 1}
      />

      {/* ====== GLOBAL ANIMATION STYLES ====== */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(3deg); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.6s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.4s ease-out;
        }
        .animate-slideInRight {
          animation: slideInRight 0.5s ease-out;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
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

export default NotificationSystem;