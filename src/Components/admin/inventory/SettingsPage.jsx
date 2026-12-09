// src/Components/admin/inventory/Settings.jsx

import React, { useState, useEffect, useRef } from 'react';
import {
  Settings as SettingsIcon, Building, MapPin, Phone, Mail, Globe,
  DollarSign, Percent, Truck, Package, Clock,
  CreditCard, Wallet, Banknote, QrCode,
  Bell, BellRing, Mail as MailIcon, MessageSquare,
  Database, RefreshCw, Download, Upload,
  Save, X, CheckCircle, AlertCircle, Info,
  Eye, EyeOff, Plus, Minus, Edit, Trash2,
  Search, Filter, Grid, List, Printer,
  Loader, Sparkles, TrendingUp, ArrowUp, ArrowDown,
  Moon, Sun, Users, User, Shield, Lock,
  Key, Fingerprint, Server, Globe as GlobeIcon,
  FileText, Clipboard, Layers, Award, Trophy,
  Star, Crown, Zap, Gift, 
  Calendar, Activity, BarChart3, PieChart, LineChart,
  ChevronDown, ChevronRight, ChevronLeft,
  Maximize2, Minimize2, ExternalLink, Share2,
  Rocket, Flame, Target, Compass, Navigation,
  Home, Building2, Map, Locate, Crosshair,
  UserPlus, UserMinus, UserCog, ClipboardCheck,
  ClipboardList, Database as DatabaseIcon,
  Server as ServerIcon, Shield as ShieldIcon,
  ShieldCheck, ShieldAlert, Lock as LockIcon,
  Unlock, Fingerprint as FingerprintIcon,
  Key as KeyIcon, Activity as ActivityIcon,
  Clock as ClockIcon, Calendar as CalendarIcon,
  FileText as FileTextIcon, 
  LogOut, Menu, QrCode as QrCodeIcon,
  FileSpreadsheet, FileJson, FileImage,
  CheckSquare, Square, Layers as LayersIcon,
  Gauge, Radar, Scan, Wifi, Cpu, HardDrive,
  RefreshCcw, RotateCcw, Play, Pause, Square as SquareIcon,
  FolderOpen, File, FileArchive, FileCode,
  AlertTriangle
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
    warning: <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5" />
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
    <div className="fixed top-20 sm:top-24 right-2 sm:right-6 z-[100] max-w-[90%] sm:max-w-sm w-full animate-slideInRight mt-10">
      <div className={`bg-gradient-to-r ${gradients[type]} text-white rounded-xl sm:rounded-2xl shadow-2xl p-3 sm:p-5 flex items-center gap-2 sm:gap-4 backdrop-blur-sm ${shadowColors[type]}`}>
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

// ====== STATUS BADGE ======
const StatusBadge = ({ status }) => {
  const styles = {
    active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    inactive: 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400',
    enabled: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    disabled: 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400',
    warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    critical: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
    completed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    failed: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
  };

  return (
    <span className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[8px] sm:text-[10px] font-semibold ${styles[status] || styles.active}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

// ====== DELETE CONFIRMATION MODAL ======
const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, itemName, itemType }) => {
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
              <h3 className="text-base sm:text-xl font-bold text-gray-900 dark:text-white">Delete {itemType}</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1">Confirm deletion</p>
            </div>
          </div>
        </div>
        
        <div className="px-4 sm:px-8 pb-4 sm:pb-6">
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            Are you sure you want to delete <span className="font-semibold text-gray-900 dark:text-white">"{itemName}"</span>? 
            This action cannot be undone.
          </p>
          
          <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-rose-50 dark:bg-rose-950/20 rounded-xl sm:rounded-2xl border border-rose-200 dark:border-rose-800/30 flex items-start gap-2 sm:gap-3">
            <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500 flex-shrink-0 mt-0.5" />
            <p className="text-[10px] sm:text-xs text-rose-700 dark:text-rose-300">
              This will permanently remove this {itemType.toLowerCase()} from the system.
            </p>
          </div>
          
          <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
            <button 
              onClick={onClose}
              className="flex-1 py-2.5 sm:py-3.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg sm:rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 text-xs sm:text-sm hover:scale-105"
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

// ====== SETTINGS CARD ======
const SettingsCard = ({ icon, title, description, status, color, children, onToggle, isEnabled }) => {
  const gradients = {
    emerald: 'from-emerald-400 via-emerald-500 to-teal-500',
    orange: 'from-orange-400 via-orange-500 to-amber-500',
    blue: 'from-blue-400 via-blue-500 to-indigo-500',
    purple: 'from-purple-400 via-purple-500 to-violet-500',
    cyan: 'from-cyan-400 via-cyan-500 to-sky-500',
    indigo: 'from-indigo-400 via-indigo-500 to-purple-500',
    pink: 'from-pink-400 via-pink-500 to-rose-500'
  };

  const bgGradients = {
    emerald: 'bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30',
    orange: 'bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30',
    blue: 'bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30',
    purple: 'bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-950/30 dark:to-violet-950/30',
    cyan: 'bg-gradient-to-br from-cyan-50 to-sky-50 dark:from-cyan-950/30 dark:to-sky-950/30',
    indigo: 'bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30',
    pink: 'bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-950/30 dark:to-rose-950/30'
  };

  return (
    <div className="group relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden border border-gray-100 dark:border-gray-700/50">
      <div className={`h-1 sm:h-1.5 bg-gradient-to-r ${gradients[color]}`}></div>
      
      <div className="p-4 sm:p-6">
        <div className="flex items-start gap-3 sm:gap-5">
          <div className={`w-10 h-10 sm:w-14 sm:h-14 ${bgGradients[color]} rounded-xl sm:rounded-2xl flex items-center justify-center transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 flex-shrink-0`}>
            <div className={`text-${color === 'emerald' ? 'emerald' : color}-600 dark:text-${color === 'emerald' ? 'emerald' : color}-400`}>
              {icon}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-0">
              <div>
                <h4 className="font-bold text-gray-800 dark:text-white text-sm sm:text-base">{title}</h4>
                <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1">{description}</p>
              </div>
              {status && <StatusBadge status={status} />}
            </div>
            {children && <div className="mt-3 sm:mt-4">{children}</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

// ====== SETTINGS INPUT ======
const SettingsInput = ({ label, value, onChange, type = 'text', placeholder, icon, help, required }) => (
  <div className="space-y-1 sm:space-y-1.5">
    <label className="block text-[10px] sm:text-xs font-semibold text-gray-700 dark:text-gray-300">
      {label} {required && <span className="text-rose-500">*</span>}
    </label>
    <div className="relative">
      {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{icon}</div>}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full ${icon ? 'pl-9 sm:pl-10' : 'pl-3 sm:pl-4'} pr-3 sm:pr-4 py-2 sm:py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20 dark:focus:ring-emerald-400/10 bg-white dark:bg-gray-800/50 text-gray-800 dark:text-white text-xs sm:text-sm transition-all duration-300 hover:border-emerald-300 dark:hover:border-emerald-700`}
      />
    </div>
    {help && <p className="text-[8px] sm:text-[10px] text-gray-400">{help}</p>}
  </div>
);

// ====== SETTINGS SELECT ======
const SettingsSelect = ({ label, value, onChange, options, help }) => (
  <div className="space-y-1 sm:space-y-1.5">
    <label className="block text-[10px] sm:text-xs font-semibold text-gray-700 dark:text-gray-300">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/20 dark:focus:ring-emerald-400/10 bg-white dark:bg-gray-800/50 text-gray-800 dark:text-white text-xs sm:text-sm transition-all duration-300 hover:border-emerald-300 dark:hover:border-emerald-700 cursor-pointer"
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
    {help && <p className="text-[8px] sm:text-[10px] text-gray-400">{help}</p>}
  </div>
);

// ====== SETTINGS TOGGLE ======
const SettingsToggle = ({ label, enabled, onChange, description }) => (
  <div className="flex items-center justify-between py-2 sm:py-3 px-3 sm:px-4 bg-gray-50/50 dark:bg-gray-700/20 rounded-lg sm:rounded-xl hover:bg-gray-100/50 dark:hover:bg-gray-700/30 transition-all duration-300 cursor-pointer group" onClick={() => onChange(!enabled)}>
    <div className="flex-1 min-w-0">
      <p className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">{label}</p>
      {description && <p className="text-[8px] sm:text-xs text-gray-400 mt-0.5 truncate">{description}</p>}
    </div>
    <button
      onClick={(e) => { e.stopPropagation(); onChange(!enabled); }}
      className={`relative w-10 sm:w-14 h-5 sm:h-7 rounded-full transition-all duration-500 flex-shrink-0 ${
        enabled ? 'bg-gradient-to-r from-emerald-400 to-teal-500 shadow-lg shadow-emerald-500/30' : 'bg-gray-300 dark:bg-gray-600'
      }`}
    >
      <div className={`absolute top-0.5 sm:top-1 w-4 h-4 sm:w-5 sm:h-5 bg-white rounded-full shadow-md transition-all duration-500 ${
        enabled ? 'right-0.5 sm:right-1' : 'left-0.5 sm:left-1'
      }`} />
    </button>
  </div>
);

// ====== STAT CARD ======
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
    <div className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700/50">
      <div className="flex items-center justify-between">
        <div className={`w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br ${gradients[color]} rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-lg ${shadowColors[color]} transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center gap-0.5 sm:gap-1 text-[8px] sm:text-[10px] font-semibold ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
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

// ====== EDIT MODAL ======
const EditModal = ({ isOpen, onClose, onSave, title, fields, initialData }) => {
  const [formData, setFormData] = useState(initialData || {});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  if (!isOpen) return null;

  const handleChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-[200] animate-fadeIn p-2 sm:p-4">
      <div className="bg-white dark:bg-gray-800/95 rounded-2xl sm:rounded-3xl shadow-2xl max-w-[95%] sm:max-w-md w-full border border-orange-200 dark:border-orange-800/50 animate-scaleIn overflow-hidden">
        <div className="p-4 sm:p-6 bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20 border-b border-orange-200 dark:border-orange-800/50">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-xl shadow-orange-500/30">
              <Edit className="w-5 h-5 sm:w-7 sm:h-7" />
            </div>
            <div>
              <h3 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">Edit {title}</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Update the information below</p>
            </div>
          </div>
        </div>
        <div className="p-4 sm:p-6">
          <div className="space-y-3 sm:space-y-4">
            {fields.map((field) => (
              <div key={field.key}>
                <label className="block text-[10px] sm:text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1 sm:mb-1.5">{field.label}</label>
                {field.type === 'select' ? (
                  <select
                    value={formData[field.key] || ''}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-400/20 dark:focus:ring-orange-400/10 bg-white dark:bg-gray-800/50 text-gray-800 dark:text-white text-xs sm:text-sm transition-all duration-300"
                  >
                    {field.options.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type || 'text'}
                    value={formData[field.key] || ''}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-400/20 dark:focus:ring-orange-400/10 bg-white dark:bg-gray-800/50 text-gray-800 dark:text-white text-xs sm:text-sm transition-all duration-300"
                    placeholder={field.placeholder}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
            <button onClick={onClose} className="flex-1 py-2.5 sm:py-3.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg sm:rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 text-xs sm:text-sm">Cancel</button>
            <button onClick={handleSubmit} className="flex-1 py-2.5 sm:py-3.5 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-lg sm:rounded-xl font-medium hover:from-orange-600 hover:to-amber-700 transition-all duration-300 text-xs sm:text-sm shadow-lg shadow-orange-500/30 hover:scale-105">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ====== MAIN COMPONENT ======
const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('company');
  const [isLoading, setIsLoading] = useState(true);
  const [toasts, setToasts] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [showBackupModal, setShowBackupModal] = useState(false);
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  const [showAddAreaModal, setShowAddAreaModal] = useState(false);
  const [showAddTemplateModal, setShowAddTemplateModal] = useState(false);
  const [showAddGatewayModal, setShowAddGatewayModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [editType, setEditType] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteType, setDeleteType] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const [companySettings, setCompanySettings] = useState({
    name: 'FreshMart Grocery',
    email: 'info@freshmart.com',
    phone: '+91 98765 43210',
    address: '123 Main Road, Anna Nagar',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600001',
    country: 'India',
    logo: null,
    currency: 'INR',
    timezone: 'Asia/Kolkata',
    dateFormat: 'DD/MM/YYYY',
    taxId: 'GSTIN123456789'
  });

  const [taxSettings, setTaxSettings] = useState({
    gstEnabled: true,
    gstRate: 18,
    gstType: 'inclusive',
    cgstRate: 9,
    sgstRate: 9,
    igstRate: 18,
    applyTaxOnShipping: true,
    taxExemptThreshold: 0,
    taxExemptCategories: ['Food', 'Books', 'Medicine']
  });

  const [currencySettings, setCurrencySettings] = useState({
    defaultCurrency: 'INR',
    symbol: '₹',
    position: 'before',
    decimalPlaces: 2,
    thousandSeparator: ',',
    decimalSeparator: '.',
    currencies: [
      { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
      { code: 'USD', name: 'US Dollar', symbol: '$' },
      { code: 'EUR', name: 'Euro', symbol: '€' },
      { code: 'GBP', name: 'British Pound', symbol: '£' },
      { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ' }
    ]
  });

  const [shippingSettings, setShippingSettings] = useState({
    standardCharge: 50,
    expressCharge: 150,
    freeShippingThreshold: 500,
    internationalCharge: 300,
    domesticAreas: ['All India'],
    internationalAreas: ['UAE', 'USA', 'UK', 'Canada', 'Australia'],
    shippingZones: [
      { id: 1, zone: 'Metro Cities', charge: 40, deliveryTime: '1-2 days' },
      { id: 2, zone: 'Tier 2 Cities', charge: 60, deliveryTime: '2-3 days' },
      { id: 3, zone: 'Tier 3 Cities', charge: 80, deliveryTime: '3-5 days' },
      { id: 4, zone: 'International', charge: 300, deliveryTime: '5-10 days' }
    ]
  });

  const [deliveryAreas, setDeliveryAreas] = useState([
    { id: 1, name: 'Anna Nagar', city: 'Chennai', pincode: '600040', status: 'active' },
    { id: 2, name: 'T Nagar', city: 'Chennai', pincode: '600017', status: 'active' },
    { id: 3, name: 'Adyar', city: 'Chennai', pincode: '600020', status: 'active' },
    { id: 4, name: 'Andheri East', city: 'Mumbai', pincode: '400093', status: 'active' },
    { id: 5, name: 'Whitefield', city: 'Bangalore', pincode: '560066', status: 'pending' },
    { id: 6, name: 'Connaught Place', city: 'Delhi', pincode: '110001', status: 'inactive' }
  ]);

  const [emailTemplates, setEmailTemplates] = useState([
    { id: 1, name: 'Welcome Email', subject: 'Welcome to FreshMart!', status: 'active', lastUpdated: '2026-07-28' },
    { id: 2, name: 'Order Confirmation', subject: 'Order #{{order_id}} Confirmed', status: 'active', lastUpdated: '2026-07-27' },
    { id: 3, name: 'Order Shipping', subject: 'Your Order #{{order_id}} Has Been Shipped', status: 'active', lastUpdated: '2026-07-26' },
    { id: 4, name: 'Order Delivered', subject: 'Your Order #{{order_id}} Has Been Delivered', status: 'active', lastUpdated: '2026-07-25' },
    { id: 5, name: 'Password Reset', subject: 'Reset Your Password', status: 'inactive', lastUpdated: '2026-07-24' },
    { id: 6, name: 'Promotional Email', subject: 'Special Offer Just For You!', status: 'pending', lastUpdated: '2026-07-23' }
  ]);

  const [smsTemplates, setSmsTemplates] = useState([
    { id: 1, name: 'OTP Verification', template: 'Your OTP is {{otp}}', status: 'active', lastUpdated: '2026-07-28' },
    { id: 2, name: 'Order Confirmation', template: 'Order #{{order_id}} confirmed. Total: ₹{{amount}}', status: 'active', lastUpdated: '2026-07-27' },
    { id: 3, name: 'Order Shipping', template: 'Order #{{order_id}} shipped. Track: {{tracking}}', status: 'active', lastUpdated: '2026-07-26' },
    { id: 4, name: 'Delivery Alert', template: 'Your order #{{order_id}} is out for delivery', status: 'pending', lastUpdated: '2026-07-25' }
  ]);

  const [paymentGateways, setPaymentGateways] = useState([
    { id: 1, name: 'Razorpay', type: 'online', status: 'active', apiKey: 'rzp_live_****', lastUpdated: '2026-07-28' },
    { id: 2, name: 'PayPal', type: 'online', status: 'inactive', apiKey: 'paypal_live_****', lastUpdated: '2026-07-27' },
    { id: 3, name: 'Stripe', type: 'online', status: 'pending', apiKey: 'stripe_live_****', lastUpdated: '2026-07-26' },
    { id: 4, name: 'Cash on Delivery', type: 'offline', status: 'active', apiKey: 'N/A', lastUpdated: '2026-07-25' },
    { id: 5, name: 'Bank Transfer', type: 'offline', status: 'active', apiKey: 'N/A', lastUpdated: '2026-07-24' }
  ]);

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    orderUpdates: true,
    paymentUpdates: true,
    inventoryAlerts: true,
    promotionalEmails: false,
    dailyReports: true,
    weeklyReports: true,
    monthlyReports: false,
    systemAlerts: true,
    securityAlerts: true
  });

  const [backupHistory, setBackupHistory] = useState([
    { id: 1, date: '2026-07-28 10:30:00', size: '2.4 GB', type: 'Full', status: 'completed' },
    { id: 2, date: '2026-07-27 10:30:00', size: '1.8 GB', type: 'Incremental', status: 'completed' },
    { id: 3, date: '2026-07-26 10:30:00', size: '1.8 GB', type: 'Incremental', status: 'completed' },
    { id: 4, date: '2026-07-25 10:30:00', size: '2.1 GB', type: 'Full', status: 'failed' },
    { id: 5, date: '2026-07-24 10:30:00', size: '1.7 GB', type: 'Incremental', status: 'completed' }
  ]);

  const [newArea, setNewArea] = useState({ name: '', city: '', pincode: '' });
  const [newTemplate, setNewTemplate] = useState({ name: '', subject: '', content: '' });
  const [newSmsTemplate, setNewSmsTemplate] = useState({ name: '', template: '' });
  const [newGateway, setNewGateway] = useState({ name: '', type: 'online', apiKey: '' });
  const [templateType, setTemplateType] = useState('email');

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 500);
  }, []);

  const handleSaveSettings = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      showToast('✅ Settings saved successfully!', 'success');
    }, 1500);
  };

  const handleBackup = () => {
    const newBackup = {
      id: Date.now(),
      date: new Date().toISOString().replace('T', ' ').slice(0, 19),
      size: `${(Math.random() * 3 + 1).toFixed(1)} GB`,
      type: 'Full',
      status: 'completed'
    };
    setBackupHistory(prev => [newBackup, ...prev]);
    setShowBackupModal(false);
    showToast('✅ Backup created successfully!', 'success');
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      showToast(`📄 File selected: ${file.name}`, 'info');
    }
  };

  const handleRestore = () => {
    if (!selectedFile) {
      showToast('⚠️ Please select a backup file first!', 'warning');
      return;
    }
    
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setShowRestoreModal(false);
          setSelectedFile(null);
          setUploadProgress(0);
          showToast('✅ Data restored successfully from ' + selectedFile.name, 'success');
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files[0];
    if (file) {
      setSelectedFile(file);
      showToast(`📄 File selected: ${file.name}`, 'info');
    }
  };

  const toggleNotification = (key) => {
    setNotificationSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
    showToast(`✅ ${key.replace(/([A-Z])/g, ' $1').trim()} ${!notificationSettings[key] ? 'enabled' : 'disabled'}`, 'success');
  };

  const toggleGateway = (id) => {
    setPaymentGateways(prev => prev.map(g => 
      g.id === id ? { ...g, status: g.status === 'active' ? 'inactive' : 'active' } : g
    ));
    showToast('✅ Payment gateway status updated!', 'success');
  };

  const toggleDeliveryArea = (id) => {
    setDeliveryAreas(prev => prev.map(area => 
      area.id === id ? { ...area, status: area.status === 'active' ? 'inactive' : 'active' } : area
    ));
    showToast('✅ Delivery area status updated!', 'success');
  };

  const toggleTemplate = (id, type) => {
    if (type === 'email') {
      setEmailTemplates(prev => prev.map(t => 
        t.id === id ? { ...t, status: t.status === 'active' ? 'inactive' : 'active' } : t
      ));
    } else {
      setSmsTemplates(prev => prev.map(t => 
        t.id === id ? { ...t, status: t.status === 'active' ? 'inactive' : 'active' } : t
      ));
    }
    showToast('✅ Template status updated!', 'success');
  };

  const handleDeleteClick = (id, type, name) => {
    setDeleteTarget({ id, name });
    setDeleteType(type);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    
    const { id, name } = deleteTarget;
    
    switch(deleteType) {
      case 'area':
        setDeliveryAreas(prev => prev.filter(item => item.id !== id));
        showToast(`🗑️ Area "${name}" deleted successfully!`, 'info');
        break;
      case 'backup':
        setBackupHistory(prev => prev.filter(item => item.id !== id));
        showToast(`🗑️ Backup "${name}" deleted successfully!`, 'info');
        break;
      case 'email':
        setEmailTemplates(prev => prev.filter(item => item.id !== id));
        showToast(`🗑️ Email template "${name}" deleted successfully!`, 'info');
        break;
      case 'sms':
        setSmsTemplates(prev => prev.filter(item => item.id !== id));
        showToast(`🗑️ SMS template "${name}" deleted successfully!`, 'info');
        break;
      case 'gateway':
        setPaymentGateways(prev => prev.filter(item => item.id !== id));
        showToast(`🗑️ Gateway "${name}" deleted successfully!`, 'info');
        break;
      default:
        break;
    }
    
    setShowDeleteModal(false);
    setDeleteTarget(null);
    setDeleteType('');
  };

  const handleDownloadBackup = (backup) => {
    showToast(`📥 Downloading backup ${backup.id} (${backup.size})...`, 'info');
    
    const backupData = {
      id: backup.id,
      date: backup.date,
      size: backup.size,
      type: backup.type,
      data: {
        company: companySettings,
        tax: taxSettings,
        currency: currencySettings,
        shipping: shippingSettings,
        notifications: notificationSettings,
        timestamp: new Date().toISOString()
      }
    };
    
    const jsonString = JSON.stringify(backupData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `backup_${backup.id}_${backup.date.replace(/[: ]/g, '_')}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setTimeout(() => {
      showToast('✅ Backup downloaded successfully!', 'success');
    }, 1000);
  };

  const handleEditItem = (item, type) => {
    setEditingItem(item);
    setEditType(type);
    setShowEditModal(true);
  };

  const handleSaveEdit = (updatedData) => {
    const id = editingItem.id;
    
    switch(editType) {
      case 'area':
        setDeliveryAreas(prev => prev.map(item => 
          item.id === id ? { ...item, ...updatedData } : item
        ));
        showToast('✅ Delivery area updated successfully!', 'success');
        break;
      case 'email':
        setEmailTemplates(prev => prev.map(item => 
          item.id === id ? { ...item, ...updatedData, lastUpdated: new Date().toISOString().slice(0, 10) } : item
        ));
        showToast('✅ Email template updated successfully!', 'success');
        break;
      case 'sms':
        setSmsTemplates(prev => prev.map(item => 
          item.id === id ? { ...item, ...updatedData, lastUpdated: new Date().toISOString().slice(0, 10) } : item
        ));
        showToast('✅ SMS template updated successfully!', 'success');
        break;
      case 'gateway':
        setPaymentGateways(prev => prev.map(item => 
          item.id === id ? { ...item, ...updatedData, lastUpdated: new Date().toISOString().slice(0, 10) } : item
        ));
        showToast('✅ Payment gateway updated successfully!', 'success');
        break;
      default:
        break;
    }
    setShowEditModal(false);
    setEditingItem(null);
    setEditType('');
  };

  const handleAddArea = () => {
    if (!newArea.name || !newArea.city || !newArea.pincode) {
      showToast('⚠️ Please fill all fields!', 'warning');
      return;
    }
    const area = {
      id: Date.now(),
      ...newArea,
      status: 'pending'
    };
    setDeliveryAreas(prev => [...prev, area]);
    setNewArea({ name: '', city: '', pincode: '' });
    setShowAddAreaModal(false);
    showToast('✅ Delivery area added successfully!', 'success');
  };

  const handleAddTemplate = () => {
    if (templateType === 'email') {
      if (!newTemplate.name || !newTemplate.subject) {
        showToast('⚠️ Please fill all fields!', 'warning');
        return;
      }
      const template = {
        id: Date.now(),
        ...newTemplate,
        status: 'pending',
        lastUpdated: new Date().toISOString().slice(0, 10)
      };
      setEmailTemplates(prev => [...prev, template]);
      setNewTemplate({ name: '', subject: '', content: '' });
    } else {
      if (!newSmsTemplate.name || !newSmsTemplate.template) {
        showToast('⚠️ Please fill all fields!', 'warning');
        return;
      }
      const template = {
        id: Date.now(),
        ...newSmsTemplate,
        status: 'pending',
        lastUpdated: new Date().toISOString().slice(0, 10)
      };
      setSmsTemplates(prev => [...prev, template]);
      setNewSmsTemplate({ name: '', template: '' });
    }
    setShowAddTemplateModal(false);
    showToast('✅ Template added successfully!', 'success');
  };

  const handleAddGateway = () => {
    if (!newGateway.name || !newGateway.apiKey) {
      showToast('⚠️ Please fill all fields!', 'warning');
      return;
    }
    const gateway = {
      id: Date.now(),
      ...newGateway,
      status: 'pending',
      lastUpdated: new Date().toISOString().slice(0, 10)
    };
    setPaymentGateways(prev => [...prev, gateway]);
    setNewGateway({ name: '', type: 'online', apiKey: '' });
    setShowAddGatewayModal(false);
    showToast('✅ Payment gateway added successfully!', 'success');
  };

  const getEditFields = () => {
    switch(editType) {
      case 'area':
        return [
          { key: 'name', label: 'Area Name', type: 'text', placeholder: 'Enter area name' },
          { key: 'city', label: 'City', type: 'text', placeholder: 'Enter city' },
          { key: 'pincode', label: 'Pincode', type: 'text', placeholder: 'Enter pincode' }
        ];
      case 'email':
        return [
          { key: 'name', label: 'Template Name', type: 'text', placeholder: 'Enter template name' },
          { key: 'subject', label: 'Subject', type: 'text', placeholder: 'Enter subject' }
        ];
      case 'sms':
        return [
          { key: 'name', label: 'Template Name', type: 'text', placeholder: 'Enter template name' },
          { key: 'template', label: 'Template Content', type: 'text', placeholder: 'Enter template content' }
        ];
      case 'gateway':
        return [
          { key: 'name', label: 'Gateway Name', type: 'text', placeholder: 'Enter gateway name' },
          { key: 'type', label: 'Type', type: 'select', options: [
            { value: 'online', label: 'Online' },
            { value: 'offline', label: 'Offline' }
          ]},
          { key: 'apiKey', label: 'API Key', type: 'text', placeholder: 'Enter API key' }
        ];
      default:
        return [];
    }
  };

  const tabs = [
    { id: 'company', label: 'Company', icon: <Building className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
    { id: 'tax', label: 'Tax', icon: <Percent className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
    { id: 'currency', label: 'Currency', icon: <DollarSign className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
    { id: 'shipping', label: 'Shipping', icon: <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
    { id: 'delivery', label: 'Delivery', icon: <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
    { id: 'email', label: 'Email', icon: <MailIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
    { id: 'sms', label: 'SMS', icon: <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
    { id: 'payment', label: 'Payments', icon: <CreditCard className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
    { id: 'notifications', label: 'Alerts', icon: <Bell className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
    { id: 'backup', label: 'Backup', icon: <Database className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> }
  ];

  const renderCompanyInfo = () => (
    <div className="space-y-4 sm:space-y-6 animate-slideUp">
      <SettingsCard 
        icon={<Building className="w-4 h-4 sm:w-6 sm:h-6" />} 
        title="Company Information" 
        description="Manage your company details" 
        color="emerald"
        status={companySettings.name ? 'active' : 'inactive'}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
          <SettingsInput 
            label="Company Name" 
            value={companySettings.name} 
            onChange={(val) => setCompanySettings({ ...companySettings, name: val })} 
            placeholder="Enter company name"
            required
          />
          <SettingsInput 
            label="Email Address" 
            value={companySettings.email} 
            onChange={(val) => setCompanySettings({ ...companySettings, email: val })} 
            icon={<Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
            placeholder="Enter email address"
          />
          <SettingsInput 
            label="Phone Number" 
            value={companySettings.phone} 
            onChange={(val) => setCompanySettings({ ...companySettings, phone: val })} 
            icon={<Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
            placeholder="Enter phone number"
          />
          <SettingsInput 
            label="Tax ID" 
            value={companySettings.taxId} 
            onChange={(val) => setCompanySettings({ ...companySettings, taxId: val })} 
            placeholder="Enter tax ID"
          />
          <div className="sm:col-span-2">
            <SettingsInput 
              label="Address" 
              value={companySettings.address} 
              onChange={(val) => setCompanySettings({ ...companySettings, address: val })} 
              icon={<MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
              placeholder="Enter address"
            />
          </div>
          <SettingsInput 
            label="City" 
            value={companySettings.city} 
            onChange={(val) => setCompanySettings({ ...companySettings, city: val })} 
            placeholder="Enter city"
          />
          <SettingsInput 
            label="State" 
            value={companySettings.state} 
            onChange={(val) => setCompanySettings({ ...companySettings, state: val })} 
            placeholder="Enter state"
          />
          <SettingsInput 
            label="Pincode" 
            value={companySettings.pincode} 
            onChange={(val) => setCompanySettings({ ...companySettings, pincode: val })} 
            placeholder="Enter pincode"
          />
          <SettingsInput 
            label="Country" 
            value={companySettings.country} 
            onChange={(val) => setCompanySettings({ ...companySettings, country: val })} 
            placeholder="Enter country"
          />
          <SettingsSelect 
            label="Timezone" 
            value={companySettings.timezone} 
            onChange={(val) => setCompanySettings({ ...companySettings, timezone: val })} 
            options={[
              { value: 'Asia/Kolkata', label: 'Asia/Kolkata (UTC+5:30)' }, 
              { value: 'UTC', label: 'UTC' },
              { value: 'America/New_York', label: 'America/New_York (UTC-5:00)' },
              { value: 'Europe/London', label: 'Europe/London (UTC+0:00)' }
            ]}
          />
          <SettingsSelect 
            label="Date Format" 
            value={companySettings.dateFormat} 
            onChange={(val) => setCompanySettings({ ...companySettings, dateFormat: val })} 
            options={[
              { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' }, 
              { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' }, 
              { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' }
            ]}
          />
        </div>
      </SettingsCard>
    </div>
  );

  const renderTaxConfig = () => (
    <div className="space-y-4 sm:space-y-6 animate-slideUp">
      <SettingsCard 
        icon={<Percent className="w-4 h-4 sm:w-6 sm:h-6" />} 
        title="Tax Configuration" 
        description="Manage tax settings" 
        color="orange"
        status={taxSettings.gstEnabled ? 'active' : 'inactive'}
      >
        <div className="space-y-4 sm:space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
            <SettingsToggle 
              label="Enable GST" 
              enabled={taxSettings.gstEnabled} 
              onChange={(val) => setTaxSettings({ ...taxSettings, gstEnabled: val })} 
              description="Enable GST calculations for all orders"
            />
            <SettingsSelect 
              label="GST Type" 
              value={taxSettings.gstType} 
              onChange={(val) => setTaxSettings({ ...taxSettings, gstType: val })} 
              options={[
                { value: 'inclusive', label: 'Inclusive (Price includes tax)' }, 
                { value: 'exclusive', label: 'Exclusive (Tax added at checkout)' }
              ]}
            />
            <SettingsInput 
              label="GST Rate (%)" 
              value={taxSettings.gstRate} 
              onChange={(val) => setTaxSettings({ ...taxSettings, gstRate: parseFloat(val) || 0 })} 
              type="number" 
              placeholder="Enter GST rate"
              help="Default GST rate applied to all products"
            />
            <SettingsInput 
              label="CGST Rate (%)" 
              value={taxSettings.cgstRate} 
              onChange={(val) => setTaxSettings({ ...taxSettings, cgstRate: parseFloat(val) || 0 })} 
              type="number" 
              placeholder="Enter CGST rate"
            />
            <SettingsInput 
              label="SGST Rate (%)" 
              value={taxSettings.sgstRate} 
              onChange={(val) => setTaxSettings({ ...taxSettings, sgstRate: parseFloat(val) || 0 })} 
              type="number" 
              placeholder="Enter SGST rate"
            />
            <SettingsInput 
              label="IGST Rate (%)" 
              value={taxSettings.igstRate} 
              onChange={(val) => setTaxSettings({ ...taxSettings, igstRate: parseFloat(val) || 0 })} 
              type="number" 
              placeholder="Enter IGST rate"
            />
          </div>
          <SettingsToggle 
            label="Apply Tax on Shipping" 
            enabled={taxSettings.applyTaxOnShipping} 
            onChange={(val) => setTaxSettings({ ...taxSettings, applyTaxOnShipping: val })} 
            description="Apply tax on shipping charges"
          />
          <SettingsInput 
            label="Tax Exempt Threshold (₹)" 
            value={taxSettings.taxExemptThreshold} 
            onChange={(val) => setTaxSettings({ ...taxSettings, taxExemptThreshold: parseFloat(val) || 0 })} 
            type="number" 
            placeholder="Enter threshold amount"
            help="Orders below this amount are tax exempt"
          />
        </div>
      </SettingsCard>
    </div>
  );

  const renderCurrencySettings = () => (
    <div className="space-y-4 sm:space-y-6 animate-slideUp">
      <SettingsCard 
        icon={<DollarSign className="w-4 h-4 sm:w-6 sm:h-6" />} 
        title="Currency Settings" 
        description="Configure currency preferences" 
        color="blue"
        status="active"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
          <SettingsSelect 
            label="Default Currency" 
            value={currencySettings.defaultCurrency} 
            onChange={(val) => setCurrencySettings({ ...currencySettings, defaultCurrency: val })} 
            options={currencySettings.currencies.map(c => ({ value: c.code, label: `${c.code} - ${c.name}` }))}
          />
          <SettingsInput 
            label="Currency Symbol" 
            value={currencySettings.symbol} 
            onChange={(val) => setCurrencySettings({ ...currencySettings, symbol: val })} 
            placeholder="Enter currency symbol"
          />
          <SettingsSelect 
            label="Symbol Position" 
            value={currencySettings.position} 
            onChange={(val) => setCurrencySettings({ ...currencySettings, position: val })} 
            options={[
              { value: 'before', label: 'Before Amount (₹100)' }, 
              { value: 'after', label: 'After Amount (100₹)' }
            ]}
          />
          <SettingsInput 
            label="Decimal Places" 
            value={currencySettings.decimalPlaces} 
            onChange={(val) => setCurrencySettings({ ...currencySettings, decimalPlaces: parseInt(val) || 0 })} 
            type="number" 
            placeholder="Enter decimal places"
          />
          <SettingsInput 
            label="Thousand Separator" 
            value={currencySettings.thousandSeparator} 
            onChange={(val) => setCurrencySettings({ ...currencySettings, thousandSeparator: val })} 
            placeholder="Enter thousand separator"
          />
          <SettingsInput 
            label="Decimal Separator" 
            value={currencySettings.decimalSeparator} 
            onChange={(val) => setCurrencySettings({ ...currencySettings, decimalSeparator: val })} 
            placeholder="Enter decimal separator"
          />
        </div>
      </SettingsCard>
    </div>
  );

  const renderShippingCharges = () => (
    <div className="space-y-4 sm:space-y-6 animate-slideUp">
      <SettingsCard 
        icon={<Truck className="w-4 h-4 sm:w-6 sm:h-6" />} 
        title="Shipping Charges" 
        description="Configure shipping rates" 
        color="purple"
        status="active"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
          <SettingsInput 
            label="Standard Shipping (₹)" 
            value={shippingSettings.standardCharge} 
            onChange={(val) => setShippingSettings({ ...shippingSettings, standardCharge: parseFloat(val) || 0 })} 
            type="number" 
            placeholder="Enter standard shipping charge"
          />
          <SettingsInput 
            label="Express Shipping (₹)" 
            value={shippingSettings.expressCharge} 
            onChange={(val) => setShippingSettings({ ...shippingSettings, expressCharge: parseFloat(val) || 0 })} 
            type="number" 
            placeholder="Enter express shipping charge"
          />
          <SettingsInput 
            label="Free Shipping Threshold (₹)" 
            value={shippingSettings.freeShippingThreshold} 
            onChange={(val) => setShippingSettings({ ...shippingSettings, freeShippingThreshold: parseFloat(val) || 0 })} 
            type="number" 
            placeholder="Enter free shipping threshold"
            help="Orders above this amount get free shipping"
          />
          <SettingsInput 
            label="International Shipping (₹)" 
            value={shippingSettings.internationalCharge} 
            onChange={(val) => setShippingSettings({ ...shippingSettings, internationalCharge: parseFloat(val) || 0 })} 
            type="number" 
            placeholder="Enter international shipping charge"
          />
        </div>
        <div className="mt-4 sm:mt-5">
          <h5 className="text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 sm:mb-3 flex items-center gap-1.5 sm:gap-2">
            <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
            Shipping Zones
          </h5>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead className="bg-gray-50 dark:bg-gray-700/30 rounded-lg sm:rounded-xl">
                <tr>
                  <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Zone</th>
                  <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Charge (₹)</th>
                  <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Delivery Time</th>
                </tr>
              </thead>
              <tbody>
                {shippingSettings.shippingZones.map(zone => (
                  <tr key={zone.id} className="border-b border-gray-100 dark:border-gray-700/30 hover:bg-gray-50 dark:hover:bg-gray-700/20 transition-all duration-200">
                    <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-800 dark:text-white">{zone.zone}</td>
                    <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">₹{zone.charge}</td>
                    <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">{zone.deliveryTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SettingsCard>
    </div>
  );

  const renderDeliveryAreas = () => (
    <div className="space-y-4 sm:space-y-6 animate-slideUp">
      <SettingsCard 
        icon={<MapPin className="w-4 h-4 sm:w-6 sm:h-6" />} 
        title="Delivery Areas" 
        description="Manage delivery locations" 
        color="orange"
        status={deliveryAreas.some(a => a.status === 'active') ? 'active' : 'inactive'}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead className="bg-gray-50 dark:bg-gray-700/30 rounded-lg sm:rounded-xl">
              <tr>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Area</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">City</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Pincode</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-right text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {deliveryAreas.map(area => (
                <tr key={area.id} className="border-b border-gray-100 dark:border-gray-700/30 hover:bg-gray-50 dark:hover:bg-gray-700/20 transition-all duration-200">
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-800 dark:text-white">{area.name}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">{area.city}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">{area.pincode}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3"><StatusBadge status={area.status} /></td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-right">
                    <div className="flex items-center justify-end gap-0.5 sm:gap-1">
                      <button 
                        onClick={() => toggleDeliveryArea(area.id)} 
                        className="p-1.5 sm:p-2 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" 
                        title="Toggle Status"
                      >
                        <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                      </button>
                      <button 
                        onClick={() => handleEditItem(area, 'area')} 
                        className="p-1.5 sm:p-2 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" 
                        title="Edit"
                      >
                        <Edit className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-orange-600 dark:group-hover:text-orange-400" />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(area.id, 'area', area.name)} 
                        className="p-1.5 sm:p-2 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" 
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-rose-600 dark:group-hover:text-rose-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button 
          onClick={() => setShowAddAreaModal(true)} 
          className="mt-3 sm:mt-4 px-3 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-emerald-500 to-orange-500 text-white rounded-lg sm:rounded-xl text-[8px] sm:text-xs font-semibold hover:from-emerald-600 hover:to-orange-600 transition-all duration-300 flex items-center gap-1.5 sm:gap-2 shadow-xl shadow-emerald-500/30 hover:scale-105"
        >
          <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Add Area
        </button>
      </SettingsCard>
    </div>
  );

  const renderEmailTemplates = () => (
    <div className="space-y-4 sm:space-y-6 animate-slideUp">
      <SettingsCard 
        icon={<MailIcon className="w-4 h-4 sm:w-6 sm:h-6" />} 
        title="Email Templates" 
        description="Manage email notification templates" 
        color="blue"
        status={emailTemplates.some(t => t.status === 'active') ? 'active' : 'inactive'}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead className="bg-gray-50 dark:bg-gray-700/30 rounded-lg sm:rounded-xl">
              <tr>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Template Name</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Subject</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Last Updated</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-right text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {emailTemplates.map(template => (
                <tr key={template.id} className="border-b border-gray-100 dark:border-gray-700/30 hover:bg-gray-50 dark:hover:bg-gray-700/20 transition-all duration-200">
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-800 dark:text-white">{template.name}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">{template.subject}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3"><StatusBadge status={template.status} /></td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs text-gray-500">{template.lastUpdated}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-right">
                    <div className="flex items-center justify-end gap-0.5 sm:gap-1">
                      <button 
                        onClick={() => toggleTemplate(template.id, 'email')} 
                        className="p-1.5 sm:p-2 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" 
                        title="Toggle Status"
                      >
                        <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                      </button>
                      <button 
                        onClick={() => handleEditItem(template, 'email')} 
                        className="p-1.5 sm:p-2 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" 
                        title="Edit"
                      >
                        <Edit className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-orange-600 dark:group-hover:text-orange-400" />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(template.id, 'email', template.name)} 
                        className="p-1.5 sm:p-2 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" 
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-rose-600 dark:group-hover:text-rose-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button 
          onClick={() => { setTemplateType('email'); setShowAddTemplateModal(true); }} 
          className="mt-3 sm:mt-4 px-3 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-emerald-500 to-orange-500 text-white rounded-lg sm:rounded-xl text-[8px] sm:text-xs font-semibold hover:from-emerald-600 hover:to-orange-600 transition-all duration-300 flex items-center gap-1.5 sm:gap-2 shadow-xl shadow-emerald-500/30 hover:scale-105"
        >
          <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Add Template
        </button>
      </SettingsCard>
    </div>
  );

  const renderSmsTemplates = () => (
    <div className="space-y-4 sm:space-y-6 animate-slideUp">
      <SettingsCard 
        icon={<MessageSquare className="w-4 h-4 sm:w-6 sm:h-6" />} 
        title="SMS Templates" 
        description="Manage SMS notification templates" 
        color="purple"
        status={smsTemplates.some(t => t.status === 'active') ? 'active' : 'inactive'}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead className="bg-gray-50 dark:bg-gray-700/30 rounded-lg sm:rounded-xl">
              <tr>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Template Name</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Template</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Last Updated</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-right text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {smsTemplates.map(template => (
                <tr key={template.id} className="border-b border-gray-100 dark:border-gray-700/30 hover:bg-gray-50 dark:hover:bg-gray-700/20 transition-all duration-200">
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-800 dark:text-white">{template.name}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs text-gray-600 dark:text-gray-300 font-mono truncate max-w-[120px] sm:max-w-none">{template.template}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3"><StatusBadge status={template.status} /></td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs text-gray-500">{template.lastUpdated}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-right">
                    <div className="flex items-center justify-end gap-0.5 sm:gap-1">
                      <button 
                        onClick={() => toggleTemplate(template.id, 'sms')} 
                        className="p-1.5 sm:p-2 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" 
                        title="Toggle Status"
                      >
                        <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                      </button>
                      <button 
                        onClick={() => handleEditItem(template, 'sms')} 
                        className="p-1.5 sm:p-2 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" 
                        title="Edit"
                      >
                        <Edit className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-orange-600 dark:group-hover:text-orange-400" />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(template.id, 'sms', template.name)} 
                        className="p-1.5 sm:p-2 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" 
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-rose-600 dark:group-hover:text-rose-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button 
          onClick={() => { setTemplateType('sms'); setShowAddTemplateModal(true); }} 
          className="mt-3 sm:mt-4 px-3 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-emerald-500 to-orange-500 text-white rounded-lg sm:rounded-xl text-[8px] sm:text-xs font-semibold hover:from-emerald-600 hover:to-orange-600 transition-all duration-300 flex items-center gap-1.5 sm:gap-2 shadow-xl shadow-emerald-500/30 hover:scale-105"
        >
          <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Add Template
        </button>
      </SettingsCard>
    </div>
  );

  const renderPaymentGateways = () => (
    <div className="space-y-4 sm:space-y-6 animate-slideUp">
      <SettingsCard 
        icon={<CreditCard className="w-4 h-4 sm:w-6 sm:h-6" />} 
        title="Payment Gateways" 
        description="Configure payment gateways" 
        color="emerald"
        status={paymentGateways.some(g => g.status === 'active') ? 'active' : 'inactive'}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead className="bg-gray-50 dark:bg-gray-700/30 rounded-lg sm:rounded-xl">
              <tr>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Gateway</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">API Key</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Last Updated</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-right text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paymentGateways.map(gateway => (
                <tr key={gateway.id} className="border-b border-gray-100 dark:border-gray-700/30 hover:bg-gray-50 dark:hover:bg-gray-700/20 transition-all duration-200">
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs font-medium text-gray-800 dark:text-white">{gateway.name}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs text-gray-600 dark:text-gray-300 capitalize">{gateway.type}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3"><StatusBadge status={gateway.status} /></td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs font-mono text-gray-500">{gateway.apiKey}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs text-gray-500">{gateway.lastUpdated}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-right">
                    <div className="flex items-center justify-end gap-0.5 sm:gap-1">
                      <button 
                        onClick={() => toggleGateway(gateway.id)} 
                        className="p-1.5 sm:p-2 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" 
                        title="Toggle Status"
                      >
                        <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                      </button>
                      <button 
                        onClick={() => handleEditItem(gateway, 'gateway')} 
                        className="p-1.5 sm:p-2 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" 
                        title="Edit"
                      >
                        <Edit className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-orange-600 dark:group-hover:text-orange-400" />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(gateway.id, 'gateway', gateway.name)} 
                        className="p-1.5 sm:p-2 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" 
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-rose-600 dark:group-hover:text-rose-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button 
          onClick={() => setShowAddGatewayModal(true)} 
          className="mt-3 sm:mt-4 px-3 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-emerald-500 to-orange-500 text-white rounded-lg sm:rounded-xl text-[8px] sm:text-xs font-semibold hover:from-emerald-600 hover:to-orange-600 transition-all duration-300 flex items-center gap-1.5 sm:gap-2 shadow-xl shadow-emerald-500/30 hover:scale-105"
        >
          <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Add Gateway
        </button>
      </SettingsCard>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-4 sm:space-y-6 animate-slideUp">
      <SettingsCard 
        icon={<Bell className="w-4 h-4 sm:w-6 sm:h-6" />} 
        title="Notification Settings" 
        description="Configure notification preferences" 
        color="cyan"
        status={Object.values(notificationSettings).some(v => v === true) ? 'active' : 'inactive'}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
          <div className="bg-gray-50/50 dark:bg-gray-700/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-gray-200 dark:border-gray-700/50">
            <h5 className="text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 sm:mb-4 flex items-center gap-1.5 sm:gap-2">
              <Bell className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
              Channels
            </h5>
            <div className="space-y-1.5 sm:space-y-2">
              <SettingsToggle 
                label="Email Notifications" 
                enabled={notificationSettings.emailNotifications} 
                onChange={(val) => toggleNotification('emailNotifications')}
                description="Receive notifications via email"
              />
              <SettingsToggle 
                label="SMS Notifications" 
                enabled={notificationSettings.smsNotifications} 
                onChange={(val) => toggleNotification('smsNotifications')}
                description="Receive notifications via SMS"
              />
              <SettingsToggle 
                label="Push Notifications" 
                enabled={notificationSettings.pushNotifications} 
                onChange={(val) => toggleNotification('pushNotifications')}
                description="Receive push notifications"
              />
            </div>
          </div>
          <div className="bg-gray-50/50 dark:bg-gray-700/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-gray-200 dark:border-gray-700/50">
            <h5 className="text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 sm:mb-4 flex items-center gap-1.5 sm:gap-2">
              <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
              Events
            </h5>
            <div className="space-y-1.5 sm:space-y-2">
              <SettingsToggle 
                label="Order Updates" 
                enabled={notificationSettings.orderUpdates} 
                onChange={(val) => toggleNotification('orderUpdates')}
                description="Get order status updates"
              />
              <SettingsToggle 
                label="Payment Updates" 
                enabled={notificationSettings.paymentUpdates} 
                onChange={(val) => toggleNotification('paymentUpdates')}
                description="Get payment status updates"
              />
              <SettingsToggle 
                label="Inventory Alerts" 
                enabled={notificationSettings.inventoryAlerts} 
                onChange={(val) => toggleNotification('inventoryAlerts')}
                description="Get low stock alerts"
              />
              <SettingsToggle 
                label="Promotional Emails" 
                enabled={notificationSettings.promotionalEmails} 
                onChange={(val) => toggleNotification('promotionalEmails')}
                description="Receive promotional offers"
              />
            </div>
          </div>
        </div>
        <div className="bg-gray-50/50 dark:bg-gray-700/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-gray-200 dark:border-gray-700/50 mt-4 sm:mt-5">
          <h5 className="text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 sm:mb-4 flex items-center gap-1.5 sm:gap-2">
            <BarChart3 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
            Reports
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <SettingsToggle 
              label="Daily Reports" 
              enabled={notificationSettings.dailyReports} 
              onChange={(val) => toggleNotification('dailyReports')}
              description="Daily summary reports"
            />
            <SettingsToggle 
              label="Weekly Reports" 
              enabled={notificationSettings.weeklyReports} 
              onChange={(val) => toggleNotification('weeklyReports')}
              description="Weekly summary reports"
            />
            <SettingsToggle 
              label="Monthly Reports" 
              enabled={notificationSettings.monthlyReports} 
              onChange={(val) => toggleNotification('monthlyReports')}
              description="Monthly summary reports"
            />
          </div>
        </div>
        <div className="bg-gray-50/50 dark:bg-gray-700/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-gray-200 dark:border-gray-700/50 mt-4 sm:mt-5">
          <h5 className="text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 sm:mb-4 flex items-center gap-1.5 sm:gap-2">
            <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
            Security
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <SettingsToggle 
              label="System Alerts" 
              enabled={notificationSettings.systemAlerts} 
              onChange={(val) => toggleNotification('systemAlerts')}
              description="Get system maintenance alerts"
            />
            <SettingsToggle 
              label="Security Alerts" 
              enabled={notificationSettings.securityAlerts} 
              onChange={(val) => toggleNotification('securityAlerts')}
              description="Get security incident alerts"
            />
          </div>
        </div>
      </SettingsCard>
    </div>
  );

  const renderBackupRestore = () => (
    <div className="space-y-4 sm:space-y-6 animate-slideUp">
      <SettingsCard 
        icon={<Database className="w-4 h-4 sm:w-6 sm:h-6" />} 
        title="Backup & Restore" 
        description="Manage data backup and restore" 
        color="indigo"
        status={backupHistory.some(b => b.status === 'completed') ? 'active' : 'inactive'}
      >
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-4 sm:mb-6">
          <button 
            onClick={() => setShowBackupModal(true)} 
            className="px-3 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg sm:rounded-xl text-[10px] sm:text-sm font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 shadow-xl shadow-emerald-500/30 flex items-center gap-1.5 sm:gap-2 hover:scale-105 flex-1 sm:flex-none justify-center"
          >
            <Database className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> <span className="hidden sm:inline">Create Backup</span>
          </button>
          <button 
            onClick={() => setShowRestoreModal(true)} 
            className="px-3 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg sm:rounded-xl text-[10px] sm:text-sm font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-xl shadow-orange-500/30 flex items-center gap-1.5 sm:gap-2 hover:scale-105 flex-1 sm:flex-none justify-center"
          >
            <Upload className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> <span className="hidden sm:inline">Restore Backup</span>
          </button>
          <button 
            onClick={() => showToast('🔄 Backups refreshed!', 'info')} 
            className="px-3 sm:px-6 py-2 sm:py-3 bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 rounded-lg sm:rounded-xl text-[10px] sm:text-sm font-semibold transition-all duration-300 flex items-center gap-1.5 sm:gap-2 hover:scale-105 flex-1 sm:flex-none justify-center"
          >
            <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead className="bg-gray-50 dark:bg-gray-700/30 rounded-lg sm:rounded-xl">
              <tr>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Size</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-right text-[8px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {backupHistory.map(backup => (
                <tr key={backup.id} className="border-b border-gray-100 dark:border-gray-700/30 hover:bg-gray-50 dark:hover:bg-gray-700/20 transition-all duration-200">
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs text-gray-800 dark:text-white">{backup.date}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">{backup.size}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">{backup.type}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3"><StatusBadge status={backup.status} /></td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 text-right">
                    <div className="flex items-center justify-end gap-0.5 sm:gap-1">
                      <button 
                        onClick={() => handleDownloadBackup(backup)} 
                        className="p-1.5 sm:p-2 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" 
                        title="Download"
                      >
                        <Download className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(backup.id, 'backup', `Backup ${backup.id}`)} 
                        className="p-1.5 sm:p-2 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg sm:rounded-xl transition-all duration-300 group hover:scale-110" 
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-rose-600 dark:group-hover:text-rose-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SettingsCard>
    </div>
  );

  const renderContent = () => {
    switch(activeTab) {
      case 'company': return renderCompanyInfo();
      case 'tax': return renderTaxConfig();
      case 'currency': return renderCurrencySettings();
      case 'shipping': return renderShippingCharges();
      case 'delivery': return renderDeliveryAreas();
      case 'email': return renderEmailTemplates();
      case 'sms': return renderSmsTemplates();
      case 'payment': return renderPaymentGateways();
      case 'notifications': return renderNotificationSettings();
      case 'backup': return renderBackupRestore();
      default: return renderCompanyInfo();
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4 sm:space-y-8 mt-12 sm:mt-16 p-3 sm:p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
          <div><div className="h-8 sm:h-12 w-40 sm:w-64 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-2xl sm:rounded-3xl animate-pulse" /></div>
          <div className="h-10 sm:h-14 w-36 sm:w-48 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-2xl sm:rounded-3xl animate-pulse" />
        </div>
        <div className="flex flex-wrap gap-1.5 sm:gap-2 p-1.5 sm:p-2 bg-white/80 dark:bg-gray-800/80 rounded-2xl sm:rounded-3xl">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-8 sm:h-12 w-16 sm:w-24 bg-gray-200 dark:bg-gray-700 rounded-lg sm:rounded-2xl animate-pulse" />
          ))}
        </div>
        <div className="bg-white/80 dark:bg-gray-800/80 rounded-2xl sm:rounded-3xl p-4 sm:p-6 h-64 sm:h-96 animate-pulse" />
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
                <SettingsIcon className="w-5 h-5 sm:w-8 sm:h-8" />
              </div>
              <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-4 h-4 sm:w-6 sm:h-6 bg-emerald-500 rounded-full flex items-center justify-center text-[8px] sm:text-[10px] font-bold text-white shadow-lg shadow-emerald-500/50 animate-pulse">
                <CheckCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              </div>
            </div>
            <div>
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-orange-500 dark:from-emerald-400 dark:via-emerald-300 dark:to-orange-400">
                  System Settings
                </span>
              </h2>
              <p className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="hidden xs:inline">Configure application-wide settings</span>
              </p>
            </div>
          </div>
        </div>
        <button 
          onClick={handleSaveSettings}
          className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-xl sm:rounded-2xl hover:from-emerald-700 hover:to-orange-600 transition-all duration-500 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold shadow-xl shadow-emerald-500/30 hover:scale-105 w-full sm:w-auto justify-center"
          disabled={isSaving}
        >
          {isSaving ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" /> : <Save className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          {isSaving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      {/* ====== STATS ====== */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 animate-slideUp">
        <StatCard 
          icon={<Building className="w-4 h-4 sm:w-6 sm:h-6" />} 
          label="Sections" 
          value={tabs.length} 
          color="emerald"
          trend="up"
          trendValue="+0"
        />
        <StatCard 
          icon={<Bell className="w-4 h-4 sm:w-6 sm:h-6" />} 
          label="Notifications" 
          value={Object.values(notificationSettings).filter(v => v).length} 
          color="orange"
          trend="up"
          trendValue="+2"
        />
        <StatCard 
          icon={<Database className="w-4 h-4 sm:w-6 sm:h-6" />} 
          label="Backups" 
          value={backupHistory.length} 
          color="blue"
          trend="up"
          trendValue="+1"
        />
        <StatCard 
          icon={<CreditCard className="w-4 h-4 sm:w-6 sm:h-6" />} 
          label="Payment Gateways" 
          value={paymentGateways.filter(g => g.status === 'active').length} 
          color="purple"
          trend="up"
          trendValue="+0"
        />
      </div>

      {/* ====== TABS ====== */}
      <div className="flex flex-wrap gap-1.5 sm:gap-2 p-1.5 sm:p-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700/50 animate-slideUp">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 sm:px-6 py-2 sm:py-3 text-[8px] sm:text-xs font-semibold rounded-xl sm:rounded-2xl transition-all duration-500 flex items-center gap-1.5 sm:gap-2 hover:scale-105 ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-xl shadow-emerald-500/30'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {tab.icon}
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* ====== CONTENT ====== */}
      {renderContent()}

      {/* ====== DELETE CONFIRMATION MODAL ====== */}
      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => { setShowDeleteModal(false); setDeleteTarget(null); setDeleteType(''); }}
        onConfirm={handleConfirmDelete}
        itemName={deleteTarget?.name || ''}
        itemType={deleteType.charAt(0).toUpperCase() + deleteType.slice(1)}
      />

      {/* ====== ADD AREA MODAL ====== */}
      {showAddAreaModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-2 sm:p-4 animate-fadeIn">
          <div className="bg-white dark:bg-gray-800/95 rounded-2xl sm:rounded-3xl shadow-2xl max-w-[95%] sm:max-w-md w-full border border-emerald-200 dark:border-emerald-800/50 animate-scaleIn overflow-hidden">
            <div className="p-4 sm:p-6 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 border-b border-emerald-200 dark:border-emerald-800/50">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-xl shadow-emerald-500/30">
                  <MapPin className="w-5 h-5 sm:w-7 sm:h-7" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">Add Delivery Area</h3>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Add a new delivery location</p>
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="space-y-3 sm:space-y-4">
                <SettingsInput 
                  label="Area Name" 
                  value={newArea.name} 
                  onChange={(val) => setNewArea({ ...newArea, name: val })} 
                  placeholder="Enter area name"
                  required
                />
                <SettingsInput 
                  label="City" 
                  value={newArea.city} 
                  onChange={(val) => setNewArea({ ...newArea, city: val })} 
                  placeholder="Enter city"
                />
                <SettingsInput 
                  label="Pincode" 
                  value={newArea.pincode} 
                  onChange={(val) => setNewArea({ ...newArea, pincode: val })} 
                  placeholder="Enter pincode"
                />
              </div>
              <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
                <button onClick={() => { setShowAddAreaModal(false); setNewArea({ name: '', city: '', pincode: '' }); }} className="flex-1 py-2.5 sm:py-3.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg sm:rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 text-xs sm:text-sm">Cancel</button>
                <button onClick={handleAddArea} className="flex-1 py-2.5 sm:py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg sm:rounded-xl font-medium hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 text-xs sm:text-sm shadow-lg shadow-emerald-500/30 hover:scale-105">Add Area</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====== ADD TEMPLATE MODAL ====== */}
      {showAddTemplateModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-2 sm:p-4 animate-fadeIn">
          <div className="bg-white dark:bg-gray-800/95 rounded-2xl sm:rounded-3xl shadow-2xl max-w-[95%] sm:max-w-md w-full border border-blue-200 dark:border-blue-800/50 animate-scaleIn overflow-hidden">
            <div className="p-4 sm:p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-b border-blue-200 dark:border-blue-800/50">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-500/30">
                  {templateType === 'email' ? <MailIcon className="w-5 h-5 sm:w-7 sm:h-7" /> : <MessageSquare className="w-5 h-5 sm:w-7 sm:h-7" />}
                </div>
                <div>
                  <h3 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">Add {templateType === 'email' ? 'Email' : 'SMS'} Template</h3>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Add a new template</p>
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="space-y-3 sm:space-y-4">
                <SettingsInput 
                  label="Template Name" 
                  value={templateType === 'email' ? newTemplate.name : newSmsTemplate.name} 
                  onChange={(val) => templateType === 'email' ? setNewTemplate({ ...newTemplate, name: val }) : setNewSmsTemplate({ ...newSmsTemplate, name: val })} 
                  placeholder="Enter template name"
                  required
                />
                {templateType === 'email' ? (
                  <>
                    <SettingsInput 
                      label="Subject" 
                      value={newTemplate.subject} 
                      onChange={(val) => setNewTemplate({ ...newTemplate, subject: val })} 
                      placeholder="Enter subject"
                    />
                    <SettingsInput 
                      label="Content" 
                      value={newTemplate.content} 
                      onChange={(val) => setNewTemplate({ ...newTemplate, content: val })} 
                      placeholder="Enter template content"
                    />
                  </>
                ) : (
                  <SettingsInput 
                    label="Template Content" 
                    value={newSmsTemplate.template} 
                    onChange={(val) => setNewSmsTemplate({ ...newSmsTemplate, template: val })} 
                    placeholder="Enter template content"
                  />
                )}
              </div>
              <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
                <button onClick={() => { setShowAddTemplateModal(false); setNewTemplate({ name: '', subject: '', content: '' }); setNewSmsTemplate({ name: '', template: '' }); }} className="flex-1 py-2.5 sm:py-3.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg sm:rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 text-xs sm:text-sm">Cancel</button>
                <button onClick={handleAddTemplate} className="flex-1 py-2.5 sm:py-3.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg sm:rounded-xl font-medium hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 text-xs sm:text-sm shadow-lg shadow-blue-500/30 hover:scale-105">Add Template</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====== ADD GATEWAY MODAL ====== */}
      {showAddGatewayModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-2 sm:p-4 animate-fadeIn">
          <div className="bg-white dark:bg-gray-800/95 rounded-2xl sm:rounded-3xl shadow-2xl max-w-[95%] sm:max-w-md w-full border border-purple-200 dark:border-purple-800/50 animate-scaleIn overflow-hidden">
            <div className="p-4 sm:p-6 bg-gradient-to-r from-purple-50 to-violet-50 dark:from-purple-950/20 dark:to-violet-950/20 border-b border-purple-200 dark:border-purple-800/50">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-purple-400 to-violet-500 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-xl shadow-purple-500/30">
                  <CreditCard className="w-5 h-5 sm:w-7 sm:h-7" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">Add Payment Gateway</h3>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Add a new payment gateway</p>
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="space-y-3 sm:space-y-4">
                <SettingsInput 
                  label="Gateway Name" 
                  value={newGateway.name} 
                  onChange={(val) => setNewGateway({ ...newGateway, name: val })} 
                  placeholder="Enter gateway name"
                  required
                />
                <SettingsSelect 
                  label="Type" 
                  value={newGateway.type} 
                  onChange={(val) => setNewGateway({ ...newGateway, type: val })} 
                  options={[
                    { value: 'online', label: 'Online' },
                    { value: 'offline', label: 'Offline' }
                  ]}
                />
                <SettingsInput 
                  label="API Key" 
                  value={newGateway.apiKey} 
                  onChange={(val) => setNewGateway({ ...newGateway, apiKey: val })} 
                  placeholder="Enter API key"
                />
              </div>
              <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
                <button onClick={() => { setShowAddGatewayModal(false); setNewGateway({ name: '', type: 'online', apiKey: '' }); }} className="flex-1 py-2.5 sm:py-3.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg sm:rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 text-xs sm:text-sm">Cancel</button>
                <button onClick={handleAddGateway} className="flex-1 py-2.5 sm:py-3.5 bg-gradient-to-r from-purple-500 to-violet-600 text-white rounded-lg sm:rounded-xl font-medium hover:from-purple-600 hover:to-violet-700 transition-all duration-300 text-xs sm:text-sm shadow-lg shadow-purple-500/30 hover:scale-105">Add Gateway</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====== BACKUP MODAL ====== */}
      {showBackupModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-2 sm:p-4 animate-fadeIn">
          <div className="bg-white dark:bg-gray-800/95 rounded-2xl sm:rounded-3xl shadow-2xl max-w-[95%] sm:max-w-md w-full border border-emerald-200 dark:border-emerald-800/50 animate-scaleIn overflow-hidden">
            <div className="p-4 sm:p-6 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 border-b border-emerald-200 dark:border-emerald-800/50">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-xl shadow-emerald-500/30">
                  <Database className="w-5 h-5 sm:w-7 sm:h-7" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">Create Backup</h3>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Backup all data and settings</p>
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="bg-amber-50 dark:bg-amber-950/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-amber-200 dark:border-amber-800/30">
                <p className="text-xs sm:text-sm text-amber-700 dark:text-amber-300 flex items-center gap-2 sm:gap-3">
                  <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span>This will create a full backup of all data and settings</span>
                </p>
              </div>
              <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
                <button onClick={() => setShowBackupModal(false)} className="flex-1 py-2.5 sm:py-3.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg sm:rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 text-xs sm:text-sm">Cancel</button>
                <button onClick={handleBackup} className="flex-1 py-2.5 sm:py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg sm:rounded-xl font-medium hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 text-xs sm:text-sm shadow-lg shadow-emerald-500/30 hover:scale-105">Start Backup</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====== RESTORE MODAL ====== */}
      {showRestoreModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-2 sm:p-4 animate-fadeIn">
          <div className="bg-white dark:bg-gray-800/95 rounded-2xl sm:rounded-3xl shadow-2xl max-w-[95%] sm:max-w-md w-full border border-orange-200 dark:border-orange-800/50 animate-scaleIn overflow-hidden">
            <div className="p-4 sm:p-6 bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20 border-b border-orange-200 dark:border-orange-800/50">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-xl shadow-orange-500/30">
                  <Upload className="w-5 h-5 sm:w-7 sm:h-7" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">Restore Backup</h3>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Restore data from backup</p>
                </div>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="bg-rose-50 dark:bg-rose-950/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 border border-rose-200 dark:border-rose-800/30">
                <p className="text-xs sm:text-sm text-rose-700 dark:text-rose-300 flex items-center gap-2 sm:gap-3">
                  <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span>This will overwrite all current data. This action cannot be undone!</span>
                </p>
              </div>
              
              <div className="mt-4 sm:mt-5">
                <label className="block text-[10px] sm:text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2">Select Backup File</label>
                <div 
                  className={`border-2 border-dashed rounded-xl sm:rounded-2xl p-4 sm:p-8 text-center transition-all duration-300 cursor-pointer group ${
                    selectedFile 
                      ? 'border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20' 
                      : 'border-gray-300 dark:border-gray-600 hover:border-orange-400 hover:bg-orange-50/50 dark:hover:bg-orange-950/20'
                  }`}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileSelect} 
                    className="hidden" 
                    accept=".zip,.sql,.json"
                  />
                  {selectedFile ? (
                    <div className="flex items-center justify-center gap-2 sm:gap-3">
                      <FileArchive className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-500" />
                      <div className="text-left min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 truncate max-w-[120px] sm:max-w-none">{selectedFile.name}</p>
                        <p className="text-[8px] sm:text-xs text-gray-400">{(selectedFile.size / 1024).toFixed(1)} KB</p>
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }} 
                        className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-all"
                      >
                        <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400 mx-auto mb-2 sm:mb-3 group-hover:text-orange-500 transition-colors" />
                      <p className="text-[10px] sm:text-xs text-gray-400 font-medium">Click or drag to upload backup file</p>
                      <p className="text-[7px] sm:text-[8px] text-gray-400 mt-0.5 sm:mt-1">Supports .zip, .sql, .json</p>
                    </>
                  )}
                </div>
                
                {uploadProgress > 0 && uploadProgress < 100 && (
                  <div className="mt-2 sm:mt-3">
                    <div className="flex justify-between text-[10px] sm:text-xs text-gray-500 mb-1">
                      <span>Uploading...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 sm:h-2 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-orange-500 to-amber-500 h-1.5 sm:h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
                <button onClick={() => { setShowRestoreModal(false); setSelectedFile(null); setUploadProgress(0); }} className="flex-1 py-2.5 sm:py-3.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg sm:rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 text-xs sm:text-sm">Cancel</button>
                <button onClick={handleRestore} className="flex-1 py-2.5 sm:py-3.5 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-lg sm:rounded-xl font-medium hover:from-orange-600 hover:to-amber-700 transition-all duration-300 text-xs sm:text-sm shadow-lg shadow-orange-500/30 hover:scale-105 flex items-center justify-center gap-1.5 sm:gap-2">
                  {uploadProgress > 0 && uploadProgress < 100 ? (
                    <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  )}
                  {uploadProgress > 0 && uploadProgress < 100 ? 'Restoring...' : 'Restore'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====== EDIT MODAL ====== */}
      <EditModal
        isOpen={showEditModal}
        onClose={() => { setShowEditModal(false); setEditingItem(null); setEditType(''); }}
        onSave={handleSaveEdit}
        title={editType.charAt(0).toUpperCase() + editType.slice(1)}
        fields={getEditFields()}
        initialData={editingItem}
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

export default SettingsPage;