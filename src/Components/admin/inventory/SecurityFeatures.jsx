// src/Components/admin/inventory/SecurityFeatures.jsx

import React, { useState, useEffect } from 'react';
import {
  Shield, ShieldCheck, ShieldAlert, Lock, Unlock,
  Fingerprint, Key, Database, Server, Globe,
  User, Users, UserCheck, UserX, UserCog,
  CheckCircle, X, AlertCircle, Info, Eye,
  EyeOff, Plus, Search, Edit, Trash2, Grid, List,
  Download, Printer, RefreshCw, Loader,
  Sparkles, TrendingUp, ArrowUp, ArrowDown,
  Moon, Sun, Bell, Mail, Phone, MapPin,
  Package, Truck, ShoppingCart, Wallet, CreditCard,
  FileText, Clipboard, Layers, Award, Trophy,
  Star, Crown, Zap, Gift, Settings,
  Clock, Calendar, Activity, BarChart3,
  PieChart, LineChart, LogOut, Menu,
  Home, Building, Map, Locate, Crosshair,
  Maximize, Minimize, ExternalLink, Share2,
  Globe as GlobeIcon, Zap as ZapIcon, Rocket,
  Flame, Target, Compass, Navigation,
  UserPlus, UserMinus, UserCog as UserCogIcon,
  ClipboardCheck, ClipboardList, Database as DatabaseIcon,
  Server as ServerIcon, Shield as ShieldIcon,
  ShieldCheck as ShieldCheckIcon, ShieldAlert as ShieldAlertIcon,
  Lock as LockIcon, Unlock as UnlockIcon,
  Fingerprint as FingerprintIcon, Key as KeyIcon,
  Activity as ActivityIcon, Clock as ClockIcon,
  Calendar as CalendarIcon, FileText as FileTextIcon,
  Settings as SettingsIcon, LogOut as LogOutIcon,
  QrCode, ChevronDown, FileSpreadsheet, FileJson,
  Gauge, Radar, Scan, Wifi, Cpu, HardDrive
} from 'lucide-react';

// ====== TOAST ======
const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: <CheckCircle className="w-5 h-5" />,
    error: <AlertCircle className="w-5 h-5" />,
    info: <Info className="w-5 h-5" />,
    warning: <AlertCircle className="w-5 h-5" />
  };

  const gradients = {
    success: 'from-emerald-400 to-teal-500',
    error: 'from-rose-400 to-red-500',
    info: 'from-blue-400 to-indigo-500',
    warning: 'from-amber-400 to-orange-500'
  };

  const shadowColors = {
    success: 'shadow-emerald-500/30',
    error: 'shadow-red-500/30',
    info: 'shadow-blue-500/30',
    warning: 'shadow-amber-500/30'
  };

  return (
    <div className="fixed top-20 right-2 left-2 sm:left-auto sm:right-4 z-[100] max-w-sm mx-auto sm:mx-0 w-full mt-15">
      <div className={`bg-gradient-to-r ${gradients[type]} text-white rounded-2xl shadow-2xl p-4 flex items-center gap-3 backdrop-blur-sm ${shadowColors[type]}`}>
        <div className="flex-shrink-0 bg-white/20 rounded-xl p-1.5 sm:p-2 backdrop-blur-sm">
          {icons[type]}
        </div>
        <p className="text-sm font-medium flex-1 break-words leading-relaxed">{message}</p>
        <button onClick={onClose} className="hover:bg-white/20 rounded-xl p-1.5 transition-all duration-200 hover:scale-110 flex-shrink-0">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// ====== STATUS BADGE ======
const StatusBadge = ({ status }) => {
  const styles = {
    active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    inactive: 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400',
    enabled: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    disabled: 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400',
    warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    critical: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
    healthy: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    completed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    failed: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
    allowed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    blocked: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
    idle: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    expired: 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400'
  };

  return (
    <span className={`px-2 sm:px-3 py-1 rounded-full text-[8px] sm:text-[10px] font-semibold ${styles[status] || styles.active}`}>
      <span className="hidden xs:inline">{status.charAt(0).toUpperCase() + status.slice(1)}</span>
      <span className="xs:hidden">{status.charAt(0).toUpperCase()}</span>
    </span>
  );
};

// ====== FEATURE CARD - Mobile Optimized ======
const FeatureCard = ({ icon, title, description, status, onToggle, color, badge }) => {
  const gradients = {
    emerald: 'from-emerald-400 via-emerald-500 to-teal-500',
    blue: 'from-blue-400 via-blue-500 to-indigo-500',
    purple: 'from-purple-400 via-purple-500 to-violet-500',
    orange: 'from-orange-400 via-orange-500 to-amber-500',
    rose: 'from-rose-400 via-rose-500 to-red-500',
    cyan: 'from-cyan-400 via-cyan-500 to-sky-500',
    indigo: 'from-indigo-400 via-indigo-500 to-purple-500',
    pink: 'from-pink-400 via-pink-500 to-rose-500'
  };

  const bgGradients = {
    emerald: 'bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30',
    blue: 'bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30',
    purple: 'bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-950/30 dark:to-violet-950/30',
    orange: 'bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30',
    rose: 'bg-gradient-to-br from-rose-50 to-red-50 dark:from-rose-950/30 dark:to-red-950/30',
    cyan: 'bg-gradient-to-br from-cyan-50 to-sky-50 dark:from-cyan-950/30 dark:to-sky-950/30',
    indigo: 'bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30',
    pink: 'bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-950/30 dark:to-rose-950/30'
  };

  const iconColors = {
    emerald: 'text-emerald-600 dark:text-emerald-400',
    blue: 'text-blue-600 dark:text-blue-400',
    purple: 'text-purple-600 dark:text-purple-400',
    orange: 'text-orange-600 dark:text-orange-400',
    rose: 'text-rose-600 dark:text-rose-400',
    cyan: 'text-cyan-600 dark:text-cyan-400',
    indigo: 'text-indigo-600 dark:text-indigo-400',
    pink: 'text-pink-600 dark:text-pink-400'
  };

  const isEnabled = status === 'active' || status === 'enabled';

  return (
    <div className={`group relative bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden border ${isEnabled ? 'border-emerald-200 dark:border-emerald-800/50' : 'border-gray-200 dark:border-gray-700/50'}`}>
      <div className={`h-1 sm:h-1.5 bg-gradient-to-r ${gradients[color]}`}></div>
      
      <div className="p-4 sm:p-6">
        <div className="flex items-start justify-between">
          <div className="relative">
            <div className={`w-11 h-11 sm:w-14 sm:h-14 ${bgGradients[color]} rounded-2xl flex items-center justify-center transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
              <div className={`${iconColors[color]} ${typeof icon === 'object' ? 'w-5 h-5 sm:w-6 sm:h-6' : ''}`}>
                {icon}
              </div>
            </div>
            {isEnabled && (
              <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-emerald-500 rounded-full animate-pulse ring-2 ring-white dark:ring-gray-800"></div>
            )}
          </div>
          {badge && (
            <span className={`px-2 sm:px-3 py-1 text-[7px] sm:text-[8px] font-bold rounded-full ${
              isEnabled 
                ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-lg shadow-emerald-500/30' 
                : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
            }`}>
              {badge}
            </span>
          )}
        </div>
        
        <h4 className="font-bold text-gray-800 dark:text-white mt-3 sm:mt-4 text-xs sm:text-sm">{title}</h4>
        <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">{description}</p>
        
        <div className="flex items-center justify-between mt-3 sm:mt-5 pt-3 sm:pt-4 border-t border-gray-100 dark:border-gray-700/50">
          <StatusBadge status={status} />
          <button
            onClick={onToggle}
            className={`relative w-11 h-6 sm:w-14 sm:h-7 rounded-full transition-all duration-500 ${
              isEnabled
                ? 'bg-gradient-to-r from-emerald-400 to-teal-500 shadow-lg shadow-emerald-500/30'
                : 'bg-gray-300 dark:bg-gray-600'
            }`}
          >
            <div className={`absolute top-1 w-4 h-4 sm:w-5 sm:h-5 bg-white rounded-full shadow-md transition-all duration-500 ${
              isEnabled ? 'right-1' : 'left-1'
            }`} />
          </button>
        </div>
      </div>
    </div>
  );
};

// ====== ACTIVITY LOG ITEM - Mobile Optimized ======
const ActivityLogItem = ({ log }) => {
  const getIcon = (type) => {
    const icons = {
      login: <LogOutIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
      logout: <LogOutIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
      create: <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
      update: <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
      delete: <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
      export: <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
      security: <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
      system: <Settings className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
    };
    return icons[type] || <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4" />;
  };

  const getGradient = (type) => {
    const gradients = {
      login: 'from-blue-400 to-indigo-500',
      logout: 'from-gray-400 to-slate-500',
      create: 'from-emerald-400 to-teal-500',
      update: 'from-amber-400 to-orange-500',
      delete: 'from-rose-400 to-red-500',
      export: 'from-purple-400 to-violet-500',
      security: 'from-indigo-400 to-purple-500',
      system: 'from-gray-400 to-slate-500'
    };
    return gradients[type] || 'from-gray-400 to-slate-500';
  };

  const getShadowColor = (type) => {
    const shadows = {
      login: 'shadow-blue-500/30',
      logout: 'shadow-gray-500/30',
      create: 'shadow-emerald-500/30',
      update: 'shadow-amber-500/30',
      delete: 'shadow-rose-500/30',
      export: 'shadow-purple-500/30',
      security: 'shadow-indigo-500/30',
      system: 'shadow-gray-500/30'
    };
    return shadows[type] || 'shadow-gray-500/30';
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
    <div className="flex items-center gap-2 sm:gap-4 p-2 sm:p-4 rounded-2xl hover:bg-gradient-to-r hover:from-emerald-50/50 hover:to-orange-50/50 dark:hover:from-emerald-950/20 dark:hover:to-orange-950/20 transition-all duration-300 cursor-pointer group border border-transparent hover:border-emerald-200 dark:hover:border-emerald-800/30">
      <div className={`w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br ${getGradient(log.type)} rounded-xl flex items-center justify-center text-white shadow-lg ${getShadowColor(log.type)} transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 flex-shrink-0`}>
        {getIcon(log.type)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] sm:text-xs font-semibold text-gray-800 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
          {log.user}
        </p>
        <p className="text-[8px] sm:text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 truncate">{log.action}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-[8px] sm:text-[10px] font-medium text-gray-400 dark:text-gray-500">{getTimeAgo(log.timestamp)}</p>
        <span className="text-[6px] sm:text-[8px] text-gray-400 dark:text-gray-600 font-mono hidden xs:inline">{log.ip}</span>
      </div>
    </div>
  );
};

// ====== CONFIRM DELETE MODAL - Mobile Optimized ======
const ConfirmDeleteModal = ({ isOpen, onClose, onConfirm, title, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[200] animate-fadeIn p-2 sm:p-4">
      <div className="bg-white dark:bg-gray-800/95 rounded-3xl shadow-2xl max-w-md w-full border border-rose-200 dark:border-rose-800/50 animate-scaleIn overflow-hidden mx-2 sm:mx-0">
        <div className="p-4 sm:p-8">
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-rose-400 to-rose-600 rounded-2xl flex items-center justify-center shadow-xl shadow-rose-500/30 flex-shrink-0">
              <AlertCircle className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <div>
              <h3 className="text-base sm:text-xl font-bold text-gray-900 dark:text-white">Confirm Action</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1">{title}</p>
            </div>
          </div>
        </div>
        
        <div className="px-4 sm:px-8 pb-4 sm:pb-6">
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{message}</p>
          <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
            <button 
              onClick={onClose}
              className="flex-1 py-2.5 sm:py-3.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 text-xs sm:text-sm"
            >
              Cancel
            </button>
            <button 
              onClick={onConfirm}
              className="flex-1 py-2.5 sm:py-3.5 bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-xl font-medium hover:from-rose-600 hover:to-rose-700 transition-all duration-300 text-xs sm:text-sm shadow-lg shadow-rose-500/30 flex items-center justify-center gap-1.5 sm:gap-2 hover:scale-105"
            >
              <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ====== SESSION MANAGEMENT MODAL - Mobile Optimized ======
const SessionManagementModal = ({ isOpen, onClose, sessionSettings, onUpdate }) => {
  const [timeoutValue, setTimeoutValue] = useState(sessionSettings.timeout || 30);
  const [maxSessionsValue, setMaxSessionsValue] = useState(sessionSettings.maxSessions || 5);
  const [activeSessions, setActiveSessions] = useState([
    { id: 1, user: 'Rajesh Kumar', ip: '192.168.1.1', device: 'Chrome - Windows', lastActive: '2 min ago', status: 'active' },
    { id: 2, user: 'Priya Sharma', ip: '192.168.1.2', device: 'Safari - MacOS', lastActive: '15 min ago', status: 'active' },
    { id: 3, user: 'Suresh Singh', ip: '192.168.1.3', device: 'Firefox - Linux', lastActive: '45 min ago', status: 'idle' },
    { id: 4, user: 'Anita Patel', ip: '10.0.0.5', device: 'Chrome - Windows', lastActive: '2 hours ago', status: 'expired' }
  ]);

  const handleTerminateSession = (sessionId) => {
    if (window.confirm('Are you sure you want to terminate this session?')) {
      setActiveSessions(prev => prev.filter(s => s.id !== sessionId));
      alert('✅ Session terminated successfully');
    }
  };

  const handleTerminateAllSessions = () => {
    if (window.confirm('Are you sure you want to terminate ALL active sessions?')) {
      setActiveSessions(prev => prev.filter(s => s.status === 'expired'));
      alert('✅ All active sessions terminated');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-start sm:items-center justify-center z-[200] animate-fadeIn p-2 sm:p-4 overflow-y-auto mt-40">
      <div className="bg-white dark:bg-gray-800/95 rounded-3xl shadow-2xl w-full max-w-[90%] sm:max-w-2xl lg:max-w-3xl max-h-[65vh]  flex flex-col overflow-hidden border border-pink-200 dark:border-pink-800/50 animate-scaleIn my-4 sm:my-8">
        <div className="p-3 sm:p-6 bg-gradient-to-r from-pink-50 to-rose-50 dark:from-pink-950/20 dark:to-rose-950/20 border-b border-pink-200 dark:border-pink-800/50 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-pink-500/30 flex-shrink-0">
              <Clock className="w-5 h-5 sm:w-7 sm:h-7" />
            </div>
            <div>
              <h3 className="text-base sm:text-2xl font-bold text-gray-900 dark:text-white">Session Management</h3>
              <p className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">Manage user sessions and settings</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 sm:p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition-all hover:rotate-90 duration-300 flex-shrink-0">
            <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <div className="p-3 sm:p-6 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 mb-4 sm:mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 rounded-2xl p-3 sm:p-5 border border-blue-200 dark:border-blue-800/30">
              <p className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Session Timeout</p>
              <p className="text-lg sm:text-2xl font-bold text-blue-600 dark:text-blue-400 mt-0.5 sm:mt-1">{timeoutValue} <span className="text-xs sm:text-sm font-normal text-gray-400">min</span></p>
              <button onClick={() => { const val = prompt('Enter timeout in minutes:', timeoutValue); if (val && parseInt(val) > 0) { setTimeoutValue(parseInt(val)); onUpdate('timeout', parseInt(val)); } }} className="mt-1 sm:mt-2 text-[8px] sm:text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium">Update</button>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-950/20 dark:to-violet-950/20 rounded-2xl p-3 sm:p-5 border border-purple-200 dark:border-purple-800/30">
              <p className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Max Sessions Per User</p>
              <p className="text-lg sm:text-2xl font-bold text-purple-600 dark:text-purple-400 mt-0.5 sm:mt-1">{maxSessionsValue}</p>
              <button onClick={() => { const val = prompt('Enter max sessions:', maxSessionsValue); if (val && parseInt(val) > 0) { setMaxSessionsValue(parseInt(val)); onUpdate('maxSessions', parseInt(val)); } }} className="mt-1 sm:mt-2 text-[8px] sm:text-xs text-purple-600 dark:text-purple-400 hover:underline font-medium">Update</button>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 rounded-2xl p-3 sm:p-5 border border-emerald-200 dark:border-emerald-800/30 col-span-1 xs:col-span-2 md:col-span-1">
              <p className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Active Sessions</p>
              <p className="text-lg sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 sm:mt-1">{activeSessions.filter(s => s.status === 'active').length}</p>
              <button onClick={handleTerminateAllSessions} className="mt-1 sm:mt-2 text-[8px] sm:text-xs text-rose-500 hover:underline font-medium">Terminate All</button>
            </div>
          </div>

          <h4 className="font-bold text-gray-800 dark:text-white mb-2 sm:mb-4 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
            <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500" />
            Active Sessions
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-[8px] sm:text-sm">
              <thead className="bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                <tr>
                  <th className="px-2 sm:px-4 py-1.5 sm:py-3 text-left text-[7px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">User</th>
                  <th className="px-2 sm:px-4 py-1.5 sm:py-3 text-left text-[7px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider hidden xs:table-cell">IP</th>
                  <th className="px-2 sm:px-4 py-1.5 sm:py-3 text-left text-[7px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Device</th>
                  <th className="px-2 sm:px-4 py-1.5 sm:py-3 text-left text-[7px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider hidden md:table-cell">Last Active</th>
                  <th className="px-2 sm:px-4 py-1.5 sm:py-3 text-left text-[7px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-2 sm:px-4 py-1.5 sm:py-3 text-right text-[7px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody>
                {activeSessions.length === 0 ? (
                  <tr><td colSpan="6" className="px-2 sm:px-4 py-4 sm:py-8 text-center text-gray-400 text-xs sm:text-sm">No sessions found</td></tr>
                ) : (
                  activeSessions.map(session => (
                    <tr key={session.id} className="border-b border-gray-100 dark:border-gray-700/30 hover:bg-gray-50 dark:hover:bg-gray-700/20 transition-all duration-200">
                      <td className="px-2 sm:px-4 py-1.5 sm:py-3 text-[8px] sm:text-xs font-medium text-gray-800 dark:text-white truncate max-w-[40px] sm:max-w-[100px]">{session.user}</td>
                      <td className="px-2 sm:px-4 py-1.5 sm:py-3 text-[7px] sm:text-xs text-gray-600 dark:text-gray-300 font-mono hidden xs:table-cell">{session.ip}</td>
                      <td className="px-2 sm:px-4 py-1.5 sm:py-3 text-[7px] sm:text-xs text-gray-600 dark:text-gray-300 truncate max-w-[40px] sm:max-w-[100px] hidden sm:table-cell">{session.device}</td>
                      <td className="px-2 sm:px-4 py-1.5 sm:py-3 text-[7px] sm:text-xs text-gray-500 hidden md:table-cell">{session.lastActive}</td>
                      <td className="px-2 sm:px-4 py-1.5 sm:py-3"><StatusBadge status={session.status} /></td>
                      <td className="px-2 sm:px-4 py-1.5 sm:py-3 text-right">
                        {session.status === 'active' && (
                          <button onClick={() => handleTerminateSession(session.id)} className="px-2 sm:px-3 py-1 text-[7px] sm:text-[10px] font-medium bg-rose-50 text-rose-500 hover:bg-rose-100 dark:bg-rose-900/20 dark:text-rose-400 dark:hover:bg-rose-900/40 rounded-xl transition-all hover:scale-105 duration-200">
                            Terminate
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
        <div className="flex gap-2 sm:gap-3 p-3 sm:p-6 pt-2 sm:pt-4 border-t border-gray-100 dark:border-gray-700/50 flex-shrink-0">
          <button onClick={onClose} className="flex-1 py-2.5 sm:py-3.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 text-xs sm:text-sm">Close</button>
          <button onClick={() => { onUpdate('refresh'); onClose(); }} className="flex-1 py-2.5 sm:py-3.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-medium hover:from-pink-600 hover:to-rose-600 transition-all duration-300 text-xs sm:text-sm shadow-lg shadow-pink-500/30 flex items-center justify-center gap-1.5 sm:gap-2 hover:scale-105">
            <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Refresh
          </button>
        </div>
      </div>
    </div>
  );
};

// ====== SESSION SETTINGS MODAL - Mobile Optimized ======
const SessionSettingsModal = ({ isOpen, onClose, sessionSettings, onUpdate }) => {
  const [timeoutValue, setTimeoutValue] = useState(sessionSettings.timeout || 30);
  const [maxSessionsValue, setMaxSessionsValue] = useState(sessionSettings.maxSessions || 5);

  if (!isOpen) return null;

  const handleSave = () => {
    if (timeoutValue < 1) { alert('Session timeout must be at least 1 minute'); return; }
    if (maxSessionsValue < 1) { alert('Max sessions must be at least 1'); return; }
    onUpdate('settings', { timeout: timeoutValue, maxSessions: maxSessionsValue });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[200] animate-fadeIn p-2 sm:p-4">
      <div className="bg-white dark:bg-gray-800/95 rounded-3xl shadow-2xl max-w-md w-full border border-pink-200 dark:border-pink-800/50 animate-scaleIn overflow-hidden mx-2 sm:mx-0">
        <div className="p-4 sm:p-6 bg-gradient-to-r from-pink-50 to-rose-50 dark:from-pink-950/20 dark:to-rose-950/20 border-b border-pink-200 dark:border-pink-800/50">
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-pink-500/30 flex-shrink-0">
              <Settings className="w-5 h-5 sm:w-7 sm:h-7" />
            </div>
            <div>
              <h3 className="text-base sm:text-2xl font-bold text-gray-900 dark:text-white">Session Settings</h3>
              <p className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">Configure session parameters</p>
            </div>
          </div>
        </div>
        <div className="p-4 sm:p-6">
          <div className="space-y-4 sm:space-y-5">
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2">Session Timeout (minutes)</label>
              <input type="number" value={timeoutValue} onChange={(e) => setTimeoutValue(parseInt(e.target.value) || 0)} className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-pink-400 focus:ring-4 focus:ring-pink-400/20 dark:focus:ring-pink-400/10 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm transition-all duration-300" min="1" />
              <p className="text-[8px] sm:text-[10px] text-gray-400 mt-1">Sessions will expire after this period of inactivity</p>
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2">Max Sessions Per User</label>
              <input type="number" value={maxSessionsValue} onChange={(e) => setMaxSessionsValue(parseInt(e.target.value) || 0)} className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-pink-400 focus:ring-4 focus:ring-pink-400/20 dark:focus:ring-pink-400/10 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm transition-all duration-300" min="1" />
              <p className="text-[8px] sm:text-[10px] text-gray-400 mt-1">Maximum number of concurrent sessions per user</p>
            </div>
          </div>
          <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
            <button onClick={onClose} className="flex-1 py-2.5 sm:py-3.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 text-xs sm:text-sm">Cancel</button>
            <button onClick={handleSave} className="flex-1 py-2.5 sm:py-3.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-medium hover:from-pink-600 hover:to-rose-600 transition-all duration-300 text-xs sm:text-sm shadow-lg shadow-pink-500/30 hover:scale-105">Save Settings</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ====== STAT CARD - Mobile Optimized ======
const StatCard = ({ icon, label, value, color, trend, trendValue }) => {
  const gradients = {
    emerald: 'from-emerald-400 to-teal-500',
    orange: 'from-orange-400 to-amber-500',
    blue: 'from-blue-400 to-indigo-500',
    purple: 'from-purple-400 to-violet-500'
  };

  const shadowColors = {
    emerald: 'shadow-emerald-500/30',
    orange: 'shadow-orange-500/30',
    blue: 'shadow-blue-500/30',
    purple: 'shadow-purple-500/30'
  };

  return (
    <div className="group bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700/50">
      <div className="flex items-center justify-between">
        <div className={`w-11 h-11 sm:w-14 sm:h-14 bg-gradient-to-br ${gradients[color]} rounded-2xl flex items-center justify-center text-white shadow-lg ${shadowColors[color]} transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center gap-0.5 sm:gap-1 text-[8px] sm:text-[10px] font-semibold ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
            {trend === 'up' ? <ArrowUp className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> : <ArrowDown className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
            {trendValue}
          </div>
        )}
      </div>
      <div className="mt-2 sm:mt-4">
        <p className="text-xl sm:text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
        <p className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1">{label}</p>
      </div>
    </div>
  );
};

// ====== MAIN COMPONENT ======
const SecurityFeatures = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [show2FAModal, setShow2FAModal] = useState(false);
  const [showBackupModal, setShowBackupModal] = useState(false);
  const [showIPModal, setShowIPModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [showExportDropdown, setShowExportDropdown] = useState(false);
  const [showSessionModal, setShowSessionModal] = useState(false);
  const [showSessionSettingsModal, setShowSessionSettingsModal] = useState(false);

  // Security Settings
  const [securitySettings, setSecuritySettings] = useState({
    rbac: { enabled: true, status: 'active' },
    twoFactor: { enabled: false, status: 'inactive' },
    secureLogin: { enabled: true, status: 'active' },
    passwordEncryption: { enabled: true, status: 'active' },
    activityLogs: { enabled: true, status: 'active' },
    auditTrail: { enabled: true, status: 'active' },
    sessionManagement: { enabled: true, status: 'active' },
    dataBackup: { enabled: false, status: 'inactive' },
    ipAccessControl: { enabled: false, status: 'inactive' }
  });

  // Activity Logs
  const [activityLogs, setActivityLogs] = useState([
    { id: 1, user: 'Rajesh Kumar', action: 'Logged in successfully', type: 'login', timestamp: new Date(Date.now() - 5 * 60000).toISOString(), ip: '192.168.1.1' },
    { id: 2, user: 'Priya Sharma', action: 'Updated product inventory', type: 'update', timestamp: new Date(Date.now() - 30 * 60000).toISOString(), ip: '192.168.1.2' },
    { id: 3, user: 'Suresh Singh', action: 'Created new order #ORD-001', type: 'create', timestamp: new Date(Date.now() - 2 * 3600000).toISOString(), ip: '192.168.1.3' },
    { id: 4, user: 'Anita Patel', action: 'Exported sales report', type: 'export', timestamp: new Date(Date.now() - 5 * 3600000).toISOString(), ip: '192.168.1.4' },
    { id: 5, user: 'Vikram Reddy', action: 'Deleted user account', type: 'delete', timestamp: new Date(Date.now() - 24 * 3600000).toISOString(), ip: '192.168.1.5' },
    { id: 6, user: 'System', action: 'Security alert triggered', type: 'security', timestamp: new Date(Date.now() - 48 * 3600000).toISOString(), ip: '127.0.0.1' }
  ]);

  // IP Access Control List
  const [ipList, setIpList] = useState([
    { id: 1, ip: '192.168.1.0/24', status: 'allowed', description: 'Internal Network' },
    { id: 2, ip: '10.0.0.0/8', status: 'allowed', description: 'Private Network' },
    { id: 3, ip: '203.0.113.0/24', status: 'blocked', description: 'Suspicious Network' }
  ]);

  // Backup History
  const [backupHistory, setBackupHistory] = useState([
    { id: 1, date: '2026-07-28 10:30:00', size: '2.4 GB', status: 'completed', type: 'Full' },
    { id: 2, date: '2026-07-27 10:30:00', size: '1.8 GB', status: 'completed', type: 'Incremental' },
    { id: 3, date: '2026-07-26 10:30:00', size: '1.8 GB', status: 'completed', type: 'Incremental' },
    { id: 4, date: '2026-07-25 10:30:00', size: '2.1 GB', status: 'failed', type: 'Full' }
  ]);

  // Session Settings
  const [sessionSettings, setSessionSettings] = useState({
    timeout: 30,
    activeSessions: 3,
    maxSessions: 5
  });

  // IP Form
  const [ipForm, setIpForm] = useState({
    ip: '',
    status: 'allowed',
    description: ''
  });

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

  // ====== TOGGLE SECURITY FEATURE ======
  const handleToggleFeature = (feature) => {
    setSecuritySettings(prev => {
      const current = prev[feature];
      const newStatus = current.status === 'active' ? 'inactive' : 'active';
      const newEnabled = !current.enabled;
      
      const updated = {
        ...prev,
        [feature]: { ...current, status: newStatus, enabled: newEnabled }
      };
      
      const log = {
        id: Date.now(),
        user: 'Admin',
        action: `${feature} ${newStatus === 'active' ? 'enabled' : 'disabled'}`,
        type: 'security',
        timestamp: new Date().toISOString(),
        ip: '127.0.0.1'
      };
      setActivityLogs(prevLogs => [log, ...prevLogs]);
      
      showToast(`✅ ${feature} ${newStatus === 'active' ? 'enabled' : 'disabled'}`, 'success');
      return updated;
    });
  };

  // ====== PERFORM BACKUP ======
  const handleBackup = () => {
    const newBackup = {
      id: Date.now(),
      date: new Date().toISOString().replace('T', ' ').slice(0, 19),
      size: `${(Math.random() * 3 + 1).toFixed(1)} GB`,
      status: 'completed',
      type: 'Full'
    };
    setBackupHistory(prev => [newBackup, ...prev]);
    setShowBackupModal(false);
    showToast('✅ Backup completed successfully!', 'success');
  };

  // ====== ADD IP ======
  const handleAddIP = () => {
    if (!ipForm.ip) {
      showToast('Please enter IP address', 'error');
      return;
    }
    const newIP = {
      id: Date.now(),
      ip: ipForm.ip,
      status: ipForm.status,
      description: ipForm.description || ''
    };
    setIpList(prev => [...prev, newIP]);
    setIpForm({ ip: '', status: 'allowed', description: '' });
    setShowIPModal(false);
    showToast('✅ IP added successfully!', 'success');
  };

  // ====== REMOVE IP ======
  const handleRemoveIP = (id) => {
    setDeleteTarget({ id, type: 'ip' });
    setShowDeleteModal(true);
  };

  const confirmDeleteIP = () => {
    if (!deleteTarget) return;
    setIpList(prev => prev.filter(item => item.id !== deleteTarget.id));
    setShowDeleteModal(false);
    setDeleteTarget(null);
    showToast('🗑️ IP removed', 'info');
  };

  // ====== TOGGLE IP STATUS ======
  const handleToggleIP = (id) => {
    setIpList(prev => prev.map(item => 
      item.id === id ? { ...item, status: item.status === 'allowed' ? 'blocked' : 'allowed' } : item
    ));
    showToast('✅ IP status updated', 'success');
  };

  // ====== EXPORT FUNCTIONS ======
  const handleExportLogs = (format = 'csv') => {
    const exportData = activityLogs.map(log => ({
      'User': log.user,
      'Action': log.action,
      'Type': log.type,
      'Timestamp': new Date(log.timestamp).toLocaleString(),
      'IP Address': log.ip
    }));

    if (format === 'csv') {
      const headers = ['User', 'Action', 'Type', 'Timestamp', 'IP Address'];
      const csvRows = [];
      csvRows.push(headers.join(','));
      for (const row of exportData) {
        const values = headers.map(header => {
          const value = row[header] || '';
          return `"${value.toString().replace(/"/g, '""')}"`;
        });
        csvRows.push(values.join(','));
      }
      const csvString = csvRows.join('\n');
      const blob = new Blob([csvString], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `activity_logs_${new Date().toISOString().slice(0,10)}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('📥 Logs exported as CSV!', 'success');
    } else if (format === 'json') {
      const jsonString = JSON.stringify(exportData, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `activity_logs_${new Date().toISOString().slice(0,10)}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('📥 Logs exported as JSON!', 'success');
    } else if (format === 'pdf') {
      const printWindow = window.open('', '_blank', 'width=900,height=700');
      if (printWindow) {
        printWindow.document.write(`
          <html><head><title>Activity Logs Report</title>
          <style>body{font-family:Arial;padding:20px}h1{color:#10B981}table{width:100%;border-collapse:collapse;margin-top:20px}th{background:#10B981;color:white;padding:10px;text-align:left;font-size:12px}td{padding:8px;border-bottom:1px solid #ddd;font-size:12px}.footer{text-align:center;margin-top:20px;color:#999;font-size:12px;border-top:1px solid #ddd;padding-top:10px}</style>
          </head><body>
          <h1>📋 Activity Logs Report</h1>
          <p>Generated: ${new Date().toLocaleString()}</p>
          <table><tr><th>User</th><th>Action</th><th>Type</th><th>Timestamp</th><th>IP Address</th></tr>
          ${exportData.map(row => `<tr><td>${row.User}</td><td>${row.Action}</td><td>${row.Type}</td><td>${row.Timestamp}</td><td>${row['IP Address']}</td></tr>`).join('')}
          </table>
          <div class="footer"><p>🔒 Confidential - For authorized use only</p></div>
          </body></html>
        `);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
        showToast('🖨️ Logs sent to printer!', 'info');
      } else {
        showToast('Please allow popups for printing', 'error');
      }
    }
    setShowExportDropdown(false);
  };

  // ====== CLEAR LOGS ======
  const handleClearLogs = () => {
    if (activityLogs.length === 0) {
      showToast('No logs to clear', 'info');
      return;
    }
    setDeleteTarget({ type: 'logs' });
    setShowDeleteModal(true);
  };

  const confirmClearLogs = () => {
    setActivityLogs([]);
    setShowDeleteModal(false);
    setDeleteTarget(null);
    showToast('🗑️ Logs cleared', 'info');
  };

  // ====== DELETE BACKUP ======
  const handleDeleteBackup = (id) => {
    setDeleteTarget({ id, type: 'backup' });
    setShowDeleteModal(true);
  };

  const confirmDeleteBackup = () => {
    if (!deleteTarget) return;
    setBackupHistory(prev => prev.filter(item => item.id !== deleteTarget.id));
    setShowDeleteModal(false);
    setDeleteTarget(null);
    showToast('🗑️ Backup deleted', 'info');
  };

  // ====== EXPORT BACKUP ======
  const handleExportBackup = (backup) => {
    showToast(`📥 Downloading backup ${backup.id} (${backup.size})...`, 'info');
    setTimeout(() => {
      const blob = new Blob(['Backup data placeholder'], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `backup_${backup.id}_${backup.date.replace(/[: ]/g, '_')}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('✅ Backup downloaded successfully!', 'success');
    }, 1000);
  };

  // ====== EXPORT IP LIST ======
  const handleExportIPList = (format = 'csv') => {
    const exportData = ipList.map(item => ({
      'IP Address': item.ip,
      'Status': item.status,
      'Description': item.description || '-'
    }));

    if (format === 'csv') {
      const headers = ['IP Address', 'Status', 'Description'];
      const csvRows = [];
      csvRows.push(headers.join(','));
      for (const row of exportData) {
        const values = headers.map(header => {
          const value = row[header] || '';
          return `"${value.toString().replace(/"/g, '""')}"`;
        });
        csvRows.push(values.join(','));
      }
      const csvString = csvRows.join('\n');
      const blob = new Blob([csvString], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `ip_list_${new Date().toISOString().slice(0,10)}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('📥 IP List exported as CSV!', 'success');
    }
  };

  // ====== TOGGLE 2FA ======
  const handleToggle2FA = () => {
    setShow2FAModal(true);
  };

  // ====== ENABLE 2FA ======
  const handleEnable2FA = () => {
    setShow2FAModal(false);
    setSecuritySettings(prev => ({
      ...prev,
      twoFactor: { enabled: true, status: 'active' }
    }));
    showToast('✅ Two-Factor Authentication enabled successfully!', 'success');
    const log = {
      id: Date.now(),
      user: 'Admin',
      action: 'Enabled Two-Factor Authentication',
      type: 'security',
      timestamp: new Date().toISOString(),
      ip: '127.0.0.1'
    };
    setActivityLogs(prevLogs => [log, ...prevLogs]);
  };

  // ====== UPDATE SESSION SETTINGS ======
  const handleUpdateSessionSettings = (type, value) => {
    if (type === 'timeout') {
      setSessionSettings(prev => ({ ...prev, timeout: value || 30 }));
      showToast(`✅ Session timeout updated to ${value || 30} minutes`, 'success');
    } else if (type === 'maxSessions') {
      setSessionSettings(prev => ({ ...prev, maxSessions: value || 5 }));
      showToast(`✅ Maximum sessions updated to ${value || 5}`, 'success');
    } else if (type === 'settings' && value) {
      setSessionSettings(prev => ({ ...prev, timeout: value.timeout, maxSessions: value.maxSessions }));
      showToast(`✅ Session settings updated: Timeout ${value.timeout}min, Max ${value.maxSessions}`, 'success');
    } else if (type === 'manage') {
      setShowSessionModal(true);
    } else if (type === 'refresh') {
      showToast('🔄 Sessions refreshed successfully', 'success');
    } else {
      showToast('✅ Session settings updated successfully!', 'success');
    }
  };

  // ====== RENDER OVERVIEW ======
  const renderOverview = () => (
    <div className="space-y-4 sm:space-y-6 animate-slideUp">
      <div className="grid grid-cols-1 xs:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6">
        <FeatureCard
          icon={<Shield className="w-5 h-5 sm:w-6 sm:h-6" />}
          title="Role-Based Access Control"
          description="Manage user roles and permissions"
          status={securitySettings.rbac.status}
          color="emerald"
          badge={securitySettings.rbac.enabled ? 'Active' : 'Inactive'}
          onToggle={() => handleToggleFeature('rbac')}
        />
        <FeatureCard
          icon={<Fingerprint className="w-5 h-5 sm:w-6 sm:h-6" />}
          title="Two-Factor Authentication"
          description="Extra layer of security for logins"
          status={securitySettings.twoFactor.status}
          color="blue"
          badge={securitySettings.twoFactor.enabled ? 'Active' : 'Inactive'}
          onToggle={handleToggle2FA}
        />
        <FeatureCard
          icon={<Lock className="w-5 h-5 sm:w-6 sm:h-6" />}
          title="Secure Login"
          description="Secure login with encryption"
          status={securitySettings.secureLogin.status}
          color="purple"
          badge={securitySettings.secureLogin.enabled ? 'Active' : 'Inactive'}
          onToggle={() => handleToggleFeature('secureLogin')}
        />
        <FeatureCard
          icon={<Key className="w-5 h-5 sm:w-6 sm:h-6" />}
          title="Password Encryption"
          description="Encrypt passwords in database"
          status={securitySettings.passwordEncryption.status}
          color="orange"
          badge={securitySettings.passwordEncryption.enabled ? 'Active' : 'Inactive'}
          onToggle={() => handleToggleFeature('passwordEncryption')}
        />
        <FeatureCard
          icon={<Activity className="w-5 h-5 sm:w-6 sm:h-6" />}
          title="Activity Logs"
          description="Track user activities"
          status={securitySettings.activityLogs.status}
          color="cyan"
          badge={securitySettings.activityLogs.enabled ? 'Active' : 'Inactive'}
          onToggle={() => handleToggleFeature('activityLogs')}
        />
        <FeatureCard
          icon={<ClipboardCheck className="w-5 h-5 sm:w-6 sm:h-6" />}
          title="Audit Trail"
          description="Complete audit trail"
          status={securitySettings.auditTrail.status}
          color="indigo"
          badge={securitySettings.auditTrail.enabled ? 'Active' : 'Inactive'}
          onToggle={() => handleToggleFeature('auditTrail')}
        />
        <FeatureCard
          icon={<Clock className="w-5 h-5 sm:w-6 sm:h-6" />}
          title="Session Management"
          description="Manage user sessions"
          status={securitySettings.sessionManagement.status}
          color="pink"
          badge={securitySettings.sessionManagement.enabled ? 'Active' : 'Inactive'}
          onToggle={() => handleToggleFeature('sessionManagement')}
        />
        <FeatureCard
          icon={<Database className="w-5 h-5 sm:w-6 sm:h-6" />}
          title="Data Backup"
          description="Automatic data backup"
          status={securitySettings.dataBackup.status}
          color="orange"
          badge={securitySettings.dataBackup.enabled ? 'Enabled' : 'Disabled'}
          onToggle={() => handleToggleFeature('dataBackup')}
        />
        <FeatureCard
          icon={<Globe className="w-5 h-5 sm:w-6 sm:h-6" />}
          title="IP Access Control"
          description="Control access by IP"
          status={securitySettings.ipAccessControl.status}
          color="rose"
          badge={securitySettings.ipAccessControl.enabled ? 'Enabled' : 'Disabled'}
          onToggle={() => handleToggleFeature('ipAccessControl')}
        />
      </div>
    </div>
  );

  // ====== RENDER ACTIVITY LOGS ======
  const renderActivityLogs = () => (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700/50 overflow-hidden animate-slideUp">
      <div className="p-3 sm:p-6 border-b border-gray-100 dark:border-gray-700/50 bg-gradient-to-r from-emerald-50/50 to-orange-50/50 dark:from-emerald-950/20 dark:to-orange-950/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-500/30 flex-shrink-0">
            <Activity className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h3 className="font-bold text-gray-800 dark:text-white text-sm sm:text-base">Activity Logs</h3>
            <p className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5">Recent user activities</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-3 flex-wrap">
          <div className="relative">
            <button onClick={() => setShowExportDropdown(!showExportDropdown)} className="px-2.5 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-xs font-semibold bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:hover:bg-emerald-900/40 rounded-xl transition-all duration-300 flex items-center gap-1 sm:gap-2 hover:scale-105 hover:shadow-lg">
              <Download className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> <span className="hidden xs:inline">Export</span> <ChevronDown className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </button>
            {showExportDropdown && (
              <div className="absolute right-0 mt-2 w-48 sm:w-52 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50 z-50 animate-scaleIn overflow-hidden">
                <button onClick={() => handleExportLogs('csv')} className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-left text-[10px] sm:text-xs hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 flex items-center gap-2 sm:gap-3 border-b border-gray-100 dark:border-gray-700/50">
                  <FileSpreadsheet className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500" /> Export as CSV
                </button>
                <button onClick={() => handleExportLogs('json')} className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-left text-[10px] sm:text-xs hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 flex items-center gap-2 sm:gap-3 border-b border-gray-100 dark:border-gray-700/50">
                  <FileJson className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500" /> Export as JSON
                </button>
                <button onClick={() => handleExportLogs('pdf')} className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-left text-[10px] sm:text-xs hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 flex items-center gap-2 sm:gap-3">
                  <Printer className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-500" /> Export as PDF
                </button>
              </div>
            )}
          </div>
          <button onClick={handleClearLogs} className="px-2.5 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-xs font-semibold bg-rose-50 text-rose-500 hover:bg-rose-100 dark:bg-rose-900/20 dark:text-rose-400 dark:hover:bg-rose-900/40 rounded-xl transition-all duration-300 flex items-center gap-1 sm:gap-2 hover:scale-105 hover:shadow-lg">
            <Trash2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> <span className="hidden xs:inline">Clear</span>
          </button>
        </div>
      </div>
      <div className="p-2 sm:p-4 max-h-96 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700/30">
        {activityLogs.length === 0 ? (
          <p className="text-center text-gray-400 py-6 sm:py-12 text-xs sm:text-sm">No activity logs found</p>
        ) : (
          activityLogs.map(log => <ActivityLogItem key={log.id} log={log} />)
        )}
      </div>
      <div className="p-3 sm:p-4 border-t border-gray-100 dark:border-gray-700/50 text-center">
        <span className="text-[8px] sm:text-[10px] text-gray-400 font-medium">Total {activityLogs.length} activities recorded</span>
      </div>
    </div>
  );

  // ====== RENDER IP ACCESS CONTROL - Mobile Optimized ======
  const renderIPAccess = () => (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700/50 overflow-hidden animate-slideUp">
      <div className="p-3 sm:p-6 border-b border-gray-100 dark:border-gray-700/50 bg-gradient-to-r from-rose-50/50 to-orange-50/50 dark:from-rose-950/20 dark:to-orange-950/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-rose-400 to-orange-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-rose-500/30 flex-shrink-0">
            <Globe className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h3 className="font-bold text-gray-800 dark:text-white text-sm sm:text-base">IP Access Control</h3>
            <p className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5">Manage allowed/blocked IPs</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-3 flex-wrap">
          <button onClick={() => setShowIPModal(true)} className="px-2.5 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-xs font-semibold bg-gradient-to-r from-emerald-500 to-orange-500 text-white rounded-xl hover:from-emerald-600 hover:to-orange-600 transition-all duration-300 flex items-center gap-1 sm:gap-2 shadow-xl shadow-emerald-500/30 hover:scale-105">
            <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> <span className="xs:inline">Add IP</span>
          </button>
          <button onClick={() => handleExportIPList('csv')} className="px-2.5 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-xs font-semibold bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 rounded-xl transition-all duration-300 flex items-center gap-1 sm:gap-2 hover:scale-105">
            <Download className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> <span className="hidden xs:inline">Export</span>
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-[8px] sm:text-sm">
          <thead className="bg-gray-50 dark:bg-gray-700/30">
            <tr>
              <th className="px-2 sm:px-6 py-2 sm:py-4 text-left text-[7px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">IP Address</th>
              <th className="px-2 sm:px-6 py-2 sm:py-4 text-left text-[7px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-2 sm:px-6 py-2 sm:py-4 text-left text-[7px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider hidden xs:table-cell">Description</th>
              <th className="px-2 sm:px-6 py-2 sm:py-4 text-right text-[7px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {ipList.length === 0 ? (
              <tr><td colSpan="4" className="px-2 sm:px-6 py-6 sm:py-12 text-center text-gray-400 text-xs sm:text-sm">No IPs configured</td></tr>
            ) : (
              ipList.map(item => (
                <tr key={item.id} className="border-b border-gray-100 dark:border-gray-700/30 hover:bg-gray-50 dark:hover:bg-gray-700/20 transition-all duration-200">
                  <td className="px-2 sm:px-6 py-1.5 sm:py-4 text-[8px] sm:text-xs text-gray-800 dark:text-white font-mono">{item.ip}</td>
                  <td className="px-2 sm:px-6 py-1.5 sm:py-4"><StatusBadge status={item.status} /></td>
                  <td className="px-2 sm:px-6 py-1.5 sm:py-4 text-[8px] sm:text-xs text-gray-500 dark:text-gray-400 hidden xs:table-cell">{item.description || '-'}</td>
                  <td className="px-2 sm:px-6 py-1.5 sm:py-4 text-right">
                    <div className="flex items-center justify-end gap-1 sm:gap-2">
                      <button onClick={() => handleToggleIP(item.id)} className="p-1.5 sm:p-2 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-xl transition-all duration-300 group hover:scale-110" title="Toggle Status">
                        <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                      </button>
                      <button onClick={() => handleRemoveIP(item.id)} className="p-1.5 sm:p-2 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-xl transition-all duration-300 group hover:scale-110" title="Delete">
                        <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 group-hover:text-rose-600 dark:group-hover:text-rose-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ====== RENDER BACKUP HISTORY - Mobile Optimized ======
  const renderBackupHistory = () => (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700/50 overflow-hidden animate-slideUp">
      <div className="p-3 sm:p-6 border-b border-gray-100 dark:border-gray-700/50 bg-gradient-to-r from-blue-50/50 to-cyan-50/50 dark:from-blue-950/20 dark:to-cyan-950/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-500/30 flex-shrink-0">
            <Database className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h3 className="font-bold text-gray-800 dark:text-white text-sm sm:text-base">Backup History</h3>
            <p className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5">Recent backup records</p>
          </div>
        </div>
        <button onClick={() => setShowBackupModal(true)} className="px-2.5 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-xs font-semibold bg-gradient-to-r from-emerald-500 to-orange-500 text-white rounded-xl hover:from-emerald-600 hover:to-orange-600 transition-all duration-300 flex items-center gap-1 sm:gap-2 shadow-xl shadow-emerald-500/30 hover:scale-105">
          <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> <span className="xs:inline">New Backup</span>
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-[8px] sm:text-sm">
          <thead className="bg-gray-50 dark:bg-gray-700/30">
            <tr>
              <th className="px-2 sm:px-6 py-2 sm:py-4 text-left text-[7px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-2 sm:px-6 py-2 sm:py-4 text-left text-[7px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider hidden xs:table-cell">Size</th>
              <th className="px-2 sm:px-6 py-2 sm:py-4 text-left text-[7px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Type</th>
              <th className="px-2 sm:px-6 py-2 sm:py-4 text-left text-[7px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-2 sm:px-6 py-2 sm:py-4 text-right text-[7px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {backupHistory.length === 0 ? (
              <tr><td colSpan="5" className="px-2 sm:px-6 py-6 sm:py-12 text-center text-gray-400 text-xs sm:text-sm">No backups found</td></tr>
            ) : (
              backupHistory.map(item => (
                <tr key={item.id} className="border-b border-gray-100 dark:border-gray-700/30 hover:bg-gray-50 dark:hover:bg-gray-700/20 transition-all duration-200">
                  <td className="px-2 sm:px-6 py-1.5 sm:py-4 text-[8px] sm:text-xs text-gray-800 dark:text-white">{item.date}</td>
                  <td className="px-2 sm:px-6 py-1.5 sm:py-4 text-[8px] sm:text-xs text-gray-600 dark:text-gray-300 hidden xs:table-cell">{item.size}</td>
                  <td className="px-2 sm:px-6 py-1.5 sm:py-4 text-[8px] sm:text-xs text-gray-600 dark:text-gray-300 hidden sm:table-cell">{item.type}</td>
                  <td className="px-2 sm:px-6 py-1.5 sm:py-4"><StatusBadge status={item.status} /></td>
                  <td className="px-2 sm:px-6 py-1.5 sm:py-4 text-right">
                    <div className="flex items-center justify-end gap-1 sm:gap-2">
                      <button onClick={() => handleExportBackup(item)} className="p-1.5 sm:p-2 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-xl transition-all duration-300 group hover:scale-110" title="Download Backup">
                        <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                      </button>
                      <button onClick={() => handleDeleteBackup(item.id)} className="p-1.5 sm:p-2 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-xl transition-all duration-300 group hover:scale-110" title="Delete">
                        <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 group-hover:text-rose-600 dark:group-hover:text-rose-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ====== RENDER SESSION MANAGEMENT - Mobile Optimized ======
  const renderSessionManagement = () => (
    <div className="space-y-4 sm:space-y-6 animate-slideUp">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
        <div className="group bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700/50 p-3 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-500/30 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 flex-shrink-0">
              <Clock className="w-5 h-5 sm:w-7 sm:h-7" />
            </div>
            <span className="text-xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400">{sessionSettings.timeout}</span>
          </div>
          <p className="text-[10px] sm:text-sm font-bold text-gray-700 dark:text-gray-300 mt-2 sm:mt-3">Session Timeout</p>
          <p className="text-[8px] sm:text-xs text-gray-400">minutes of inactivity</p>
          <button onClick={() => setShowSessionSettingsModal(true)} className="mt-1.5 sm:mt-3 text-[8px] sm:text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline transition-all duration-200">Update</button>
        </div>

        <div className="group bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700/50 p-3 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-emerald-500/30 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 flex-shrink-0">
              <Users className="w-5 h-5 sm:w-7 sm:h-7" />
            </div>
            <span className="text-xl sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400">{sessionSettings.activeSessions}</span>
          </div>
          <p className="text-[10px] sm:text-sm font-bold text-gray-700 dark:text-gray-300 mt-2 sm:mt-3">Active Sessions</p>
          <p className="text-[8px] sm:text-xs text-gray-400">currently active</p>
          <button onClick={() => handleUpdateSessionSettings('manage')} className="mt-1.5 sm:mt-3 text-[8px] sm:text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline transition-all duration-200">View All</button>
        </div>

        <div className="group bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700/50 p-3 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-purple-400 to-violet-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-purple-500/30 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 flex-shrink-0">
              <Settings className="w-5 h-5 sm:w-7 sm:h-7" />
            </div>
            <span className="text-xl sm:text-3xl font-bold text-purple-600 dark:text-purple-400">{sessionSettings.maxSessions}</span>
          </div>
          <p className="text-[10px] sm:text-sm font-bold text-gray-700 dark:text-gray-300 mt-2 sm:mt-3">Max Sessions</p>
          <p className="text-[8px] sm:text-xs text-gray-400">per user</p>
          <button onClick={() => setShowSessionSettingsModal(true)} className="mt-1.5 sm:mt-3 text-[8px] sm:text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline transition-all duration-200">Update</button>
        </div>

        <div className="group bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700/50 p-3 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-emerald-400 to-orange-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-emerald-500/30 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 flex-shrink-0">
              <Shield className="w-5 h-5 sm:w-7 sm:h-7" />
            </div>
            <span className="text-lg sm:text-2xl font-bold text-emerald-600 dark:text-emerald-400">Active</span>
          </div>
          <p className="text-[10px] sm:text-sm font-bold text-gray-700 dark:text-gray-300 mt-2 sm:mt-3">Session Status</p>
          <p className="text-[8px] sm:text-xs text-gray-400">all systems operational</p>
          <button onClick={() => showToast('📊 Session Status: Active | Timeout: 30min | Max: 5', 'info')} className="mt-1.5 sm:mt-3 text-[8px] sm:text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline transition-all duration-200">View Details</button>
        </div>
      </div>

      <div className="bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20 rounded-2xl sm:rounded-3xl p-3 sm:p-5 border border-amber-200 dark:border-amber-800/30 flex items-start gap-2 sm:gap-4">
        <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-xs sm:text-sm font-bold text-amber-800 dark:text-amber-300">Session Management Info</p>
          <p className="text-[10px] sm:text-xs text-amber-700 dark:text-amber-400 mt-0.5 sm:mt-1 leading-relaxed">
            Sessions will expire after <strong>{sessionSettings.timeout} minutes</strong> of inactivity. 
            Users can have up to <strong>{sessionSettings.maxSessions} concurrent sessions</strong>.
            Currently <strong>{sessionSettings.activeSessions} active sessions</strong> are running.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 sm:gap-4">
        <button onClick={() => setShowSessionSettingsModal(true)} className="px-3 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 rounded-2xl text-[10px] sm:text-sm font-semibold transition-all duration-300 hover:scale-105 shadow-xl shadow-blue-500/30 flex items-center gap-1.5 sm:gap-2">
          <Settings className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Configure
        </button>
        <button onClick={() => handleUpdateSessionSettings('manage')} className="px-3 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:from-pink-600 hover:to-rose-600 rounded-2xl text-[10px] sm:text-sm font-semibold transition-all duration-300 hover:scale-105 shadow-xl shadow-pink-500/30 flex items-center gap-1.5 sm:gap-2">
          <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Manage
        </button>
        <button onClick={() => handleUpdateSessionSettings('refresh')} className="px-3 sm:px-6 py-2 sm:py-3 bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 rounded-2xl text-[10px] sm:text-sm font-semibold transition-all duration-300 hover:scale-105 flex items-center gap-1.5 sm:gap-2">
          <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Refresh
        </button>
      </div>
    </div>
  );

  // ====== RENDER CONTENT ======
  const renderContent = () => {
    switch(activeTab) {
      case 'overview': return renderOverview();
      case 'logs': return renderActivityLogs();
      case 'ip': return renderIPAccess();
      case 'backup': return renderBackupHistory();
      case 'session': return renderSessionManagement();
      default: return renderOverview();
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4 sm:space-y-8 mt-14 sm:mt-16 p-2 sm:p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div><div className="h-10 w-48 sm:w-64 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-3xl animate-pulse" /></div>
          <div className="h-12 w-40 sm:w-48 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-3xl animate-pulse" />
        </div>
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800/80 rounded-2xl sm:rounded-3xl p-4 sm:p-6 h-48 sm:h-56 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-8 mt-14 sm:mt-16 p-2 sm:p-6 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-emerald-950/20 min-h-screen pb-20 sm:pb-0">
      
      {/* Toasts */}
      <div>
        {toasts.map(toast => (
          <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} />
        ))}
      </div>

      {/* ====== HEADER ====== */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6 animate-slideUp -mt-20">
        <div>
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="relative">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-emerald-400 via-emerald-500 to-orange-400 rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-emerald-500/40 animate-float">
                <Shield className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-4 h-4 sm:w-6 sm:h-6 bg-emerald-500 rounded-full flex items-center justify-center text-[8px] sm:text-[10px] font-bold text-white shadow-lg shadow-emerald-500/50 animate-pulse">
                <CheckCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              </div>
            </div>
            <div>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-orange-500 dark:from-emerald-400 dark:via-emerald-300 dark:to-orange-400">
                  Security Center
                </span>
              </h2>
              <p className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2 mt-0.5 sm:mt-1">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="truncate">Advanced security features to protect your application</span>
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700/50">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-[8px] sm:text-xs font-medium text-gray-600 dark:text-gray-400">System Secure</span>
          </div>
        </div>
      </div>

      {/* ====== STATS ====== */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-6 animate-slideUp">
        <StatCard 
          icon={<Shield className="w-4 h-4 sm:w-6 sm:h-6" />} 
          label="Security Features" 
          value={Object.keys(securitySettings).length} 
          color="emerald"
          trend="up"
          trendValue="+2"
        />
        <StatCard 
          icon={<Activity className="w-4 h-4 sm:w-6 sm:h-6" />} 
          label="Active Logs" 
          value={activityLogs.length} 
          color="orange"
          trend="up"
          trendValue="+5"
        />
        <StatCard 
          icon={<Globe className="w-4 h-4 sm:w-6 sm:h-6" />} 
          label="IP Rules" 
          value={ipList.length} 
          color="blue"
          trend="up"
          trendValue="+1"
        />
        <StatCard 
          icon={<Database className="w-4 h-4 sm:w-6 sm:h-6" />} 
          label="Backups" 
          value={backupHistory.length} 
          color="purple"
          trend="down"
          trendValue="-1"
        />
      </div>

      {/* ====== TABS ====== */}
      <div className="flex flex-wrap gap-1 sm:gap-2 p-1.5 sm:p-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700/50 animate-slideUp overflow-x-auto">
        <button onClick={() => setActiveTab('overview')} className={`px-2.5 sm:px-6 py-1.5 sm:py-3 text-[8px] sm:text-xs font-semibold rounded-2xl transition-all duration-500 flex items-center gap-1 sm:gap-2 hover:scale-105 whitespace-nowrap ${activeTab === 'overview' ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-xl shadow-emerald-500/30' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
          <Shield className="w-3 h-3 sm:w-4 sm:h-4" /> <span className="hidden xs:inline">Overview</span>
        </button>
        <button onClick={() => setActiveTab('logs')} className={`px-2.5 sm:px-6 py-1.5 sm:py-3 text-[8px] sm:text-xs font-semibold rounded-2xl transition-all duration-500 flex items-center gap-1 sm:gap-2 hover:scale-105 whitespace-nowrap ${activeTab === 'logs' ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-xl shadow-emerald-500/30' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
          <Activity className="w-3 h-3 sm:w-4 sm:h-4" /> <span className="hidden xs:inline">Activity Logs</span>
        </button>
        <button onClick={() => setActiveTab('ip')} className={`px-2.5 sm:px-6 py-1.5 sm:py-3 text-[8px] sm:text-xs font-semibold rounded-2xl transition-all duration-500 flex items-center gap-1 sm:gap-2 hover:scale-105 whitespace-nowrap ${activeTab === 'ip' ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-xl shadow-emerald-500/30' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
          <Globe className="w-3 h-3 sm:w-4 sm:h-4" /> <span className="hidden xs:inline">IP Access</span>
        </button>
        <button onClick={() => setActiveTab('backup')} className={`px-2.5 sm:px-6 py-1.5 sm:py-3 text-[8px] sm:text-xs font-semibold rounded-2xl transition-all duration-500 flex items-center gap-1 sm:gap-2 hover:scale-105 whitespace-nowrap ${activeTab === 'backup' ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-xl shadow-emerald-500/30' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
          <Database className="w-3 h-3 sm:w-4 sm:h-4" /> <span className="hidden xs:inline">Backup</span>
        </button>
        <button onClick={() => setActiveTab('session')} className={`px-2.5 sm:px-6 py-1.5 sm:py-3 text-[8px] sm:text-xs font-semibold rounded-2xl transition-all duration-500 flex items-center gap-1 sm:gap-2 hover:scale-105 whitespace-nowrap ${activeTab === 'session' ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-xl shadow-emerald-500/30' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
          <Clock className="w-3 h-3 sm:w-4 sm:h-4" /> <span className="hidden xs:inline">Session</span>
        </button>
      </div>

      {/* ====== CONTENT ====== */}
      {renderContent()}

      {/* ====== 2FA MODAL - Mobile Optimized ====== */}
      {show2FAModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-2 sm:p-4 animate-fadeIn">
          <div className="bg-white dark:bg-gray-800/95 rounded-3xl shadow-2xl max-w-md w-full border border-blue-200 dark:border-blue-800/50 animate-scaleIn overflow-hidden mx-2 sm:mx-0">
            <div className="p-4 sm:p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-b border-blue-200 dark:border-blue-800/50">
              <div className="flex items-center gap-2 sm:gap-4">
                <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-500/30 flex-shrink-0">
                  <Fingerprint className="w-5 h-5 sm:w-7 sm:h-7" />
                </div>
                <div>
                  <h3 className="text-base sm:text-2xl font-bold text-gray-900 dark:text-white">Two-Factor Authentication</h3>
                  <p className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">Add extra security to your account</p>
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="bg-blue-50 dark:bg-blue-950/20 rounded-2xl p-4 sm:p-5 border border-blue-200 dark:border-blue-800/30">
                <p className="text-xs sm:text-sm text-blue-700 dark:text-blue-300 flex items-center gap-2 sm:gap-3">
                  <Info className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" /> 
                  <span>Scan the QR code with your authenticator app</span>
                </p>
                <div className="mt-3 sm:mt-4 flex justify-center">
                  <div className="w-40 h-40 sm:w-52 sm:h-52 bg-white dark:bg-gray-700/50 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center">
                    <div className="text-center">
                      <QrCode className="w-16 h-16 sm:w-20 sm:h-20 text-gray-400 mx-auto" />
                      <p className="text-[8px] sm:text-xs text-gray-400 mt-2 sm:mt-3 font-medium">QR Code Placeholder</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
                <button onClick={() => setShow2FAModal(false)} className="flex-1 py-2.5 sm:py-3.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 text-xs sm:text-sm">Cancel</button>
                <button onClick={handleEnable2FA} className="flex-1 py-2.5 sm:py-3.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-300 text-xs sm:text-sm shadow-lg shadow-blue-500/30 hover:scale-105">Enable 2FA</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====== BACKUP MODAL - Mobile Optimized ====== */}
      {showBackupModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-2 sm:p-4 animate-fadeIn">
          <div className="bg-white dark:bg-gray-800/95 rounded-3xl shadow-2xl max-w-md w-full border border-emerald-200 dark:border-emerald-800/50 animate-scaleIn overflow-hidden mx-2 sm:mx-0">
            <div className="p-4 sm:p-6 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 border-b border-emerald-200 dark:border-emerald-800/50">
              <div className="flex items-center gap-2 sm:gap-4">
                <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-emerald-500/30 flex-shrink-0">
                  <Database className="w-5 h-5 sm:w-7 sm:h-7" />
                </div>
                <div>
                  <h3 className="text-base sm:text-2xl font-bold text-gray-900 dark:text-white">Create Backup</h3>
                  <p className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">Backup all data and files</p>
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="bg-amber-50 dark:bg-amber-950/20 rounded-2xl p-4 sm:p-5 border border-amber-200 dark:border-amber-800/30">
                <p className="text-xs sm:text-sm text-amber-700 dark:text-amber-300 flex items-center gap-2 sm:gap-3">
                  <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span>This will create a full backup of all data</span>
                </p>
              </div>
              <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
                <button onClick={() => setShowBackupModal(false)} className="flex-1 py-2.5 sm:py-3.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 text-xs sm:text-sm">Cancel</button>
                <button onClick={handleBackup} className="flex-1 py-2.5 sm:py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-medium hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 text-xs sm:text-sm shadow-lg shadow-emerald-500/30 hover:scale-105">Start Backup</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====== IP MODAL - Mobile Optimized ====== */}
      {showIPModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-2 sm:p-4 animate-fadeIn">
          <div className="bg-white dark:bg-gray-800/95 rounded-3xl shadow-2xl max-w-md w-full border border-orange-200 dark:border-orange-800/50 animate-scaleIn overflow-hidden mx-2 sm:mx-0">
            <div className="p-4 sm:p-6 bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20 border-b border-orange-200 dark:border-orange-800/50">
              <div className="flex items-center gap-2 sm:gap-4">
                <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-orange-400 to-amber-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-orange-500/30 flex-shrink-0">
                  <Globe className="w-5 h-5 sm:w-7 sm:h-7" />
                </div>
                <div>
                  <h3 className="text-base sm:text-2xl font-bold text-gray-900 dark:text-white">Add IP Address</h3>
                  <p className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">Add IP to access control list</p>
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-[10px] sm:text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2">IP Address <span className="text-rose-500">*</span></label>
                  <input type="text" value={ipForm.ip} onChange={(e) => setIpForm({ ...ipForm, ip: e.target.value })} placeholder="192.168.1.0/24" className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-400/20 dark:focus:ring-orange-400/10 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm transition-all duration-300" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2">Status</label>
                  <select value={ipForm.status} onChange={(e) => setIpForm({ ...ipForm, status: e.target.value })} className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-400/20 dark:focus:ring-orange-400/10 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm transition-all duration-300">
                    <option value="allowed">Allowed</option>
                    <option value="blocked">Blocked</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2">Description</label>
                  <input type="text" value={ipForm.description} onChange={(e) => setIpForm({ ...ipForm, description: e.target.value })} placeholder="e.g., Office Network" className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-400/20 dark:focus:ring-orange-400/10 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm transition-all duration-300" />
                </div>
              </div>
              <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
                <button onClick={() => { setShowIPModal(false); setIpForm({ ip: '', status: 'allowed', description: '' }); }} className="flex-1 py-2.5 sm:py-3.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 text-xs sm:text-sm">Cancel</button>
                <button onClick={handleAddIP} className="flex-1 py-2.5 sm:py-3.5 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-xl font-medium hover:from-orange-600 hover:to-amber-700 transition-all duration-300 text-xs sm:text-sm shadow-lg shadow-orange-500/30 hover:scale-105">Add IP</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====== SESSION MANAGEMENT MODAL ====== */}
      <SessionManagementModal
        isOpen={showSessionModal}
        onClose={() => setShowSessionModal(false)}
        sessionSettings={sessionSettings}
        onUpdate={handleUpdateSessionSettings}
      />

      {/* ====== SESSION SETTINGS MODAL ====== */}
      <SessionSettingsModal
        isOpen={showSessionSettingsModal}
        onClose={() => setShowSessionSettingsModal(false)}
        sessionSettings={sessionSettings}
        onUpdate={handleUpdateSessionSettings}
      />

      {/* ====== CONFIRM DELETE MODAL ====== */}
      <ConfirmDeleteModal
        isOpen={showDeleteModal}
        onClose={() => { setShowDeleteModal(false); setDeleteTarget(null); }}
        onConfirm={() => {
          if (deleteTarget?.type === 'ip') confirmDeleteIP();
          else if (deleteTarget?.type === 'backup') confirmDeleteBackup();
          else if (deleteTarget?.type === 'logs') confirmClearLogs();
        }}
        title={deleteTarget?.type === 'ip' ? 'Remove IP Address' : deleteTarget?.type === 'backup' ? 'Delete Backup' : 'Clear Activity Logs'}
        message={deleteTarget?.type === 'ip' ? 'Are you sure you want to remove this IP address from the access control list?' : deleteTarget?.type === 'backup' ? 'Are you sure you want to delete this backup record?' : 'Are you sure you want to clear all activity logs? This action cannot be undone.'}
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
      `}</style>
    </div>
  );
};

export default SecurityFeatures;