// src/Components/admin/inventory/UserRoleManagement.jsx

import React, { useState, useEffect } from 'react';
import {
  Plus, Search, Edit, Trash2, Grid, List,
  User, Users, Shield, UserCog, UserCheck, UserX,
  CheckCircle, X, ChevronDown, ChevronRight,
  ArrowUp, ArrowDown, TrendingUp, Loader,
  AlertCircle, Info, Eye, Filter, Download,
  Printer, RefreshCw, Settings, Copy, Save,
  Moon, Sun, Bell, Mail, Phone, MapPin,
  Package, Truck, ShoppingCart, Wallet, CreditCard,
  FileText, Clipboard, Layers, Award, Trophy,
  Star, Crown, Zap, Sparkles, Gift as GiftIcon,
  TrendingUp as TrendingUpIcon, Calendar as CalendarIcon,
  Key, Lock, Unlock, Fingerprint, ShieldCheck,
  Building, UserPlus, UserMinus, UserCog as UserCogIcon,
  ClipboardCheck, ClipboardList, Database, Server,
  Globe, Lock as LockIcon, Unlock as UnlockIcon,
  Activity, BarChart3, PieChart, LineChart,
  Settings as SettingsIcon, LogOut, Menu,
  Store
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

  const colors = {
    success: 'bg-emerald-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-orange-500'
  };

  return (
    <div className="fixed top-16 right-2 left-2 sm:left-auto sm:right-4 z-[100] max-w-sm mx-auto sm:mx-0 w-full mt-20">
      <div className={`${colors[type]} text-white rounded-2xl shadow-2xl p-4 flex items-center gap-3 backdrop-blur-sm bg-opacity-95`}>
        <div className="flex-shrink-0">{icons[type]}</div>
        <p className="text-sm font-medium flex-1 break-words">{message}</p>
        <button onClick={onClose} className="hover:bg-white/20 rounded-xl p-1 transition-all flex-shrink-0">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// ====== STATUS BADGE ======
const StatusBadge = ({ status }) => {
  const styles = {
    active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    inactive: 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400',
    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    suspended: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  };

  return (
    <span className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[8px] sm:text-[10px] font-medium ${styles[status] || styles.active}`}>
      <span className="hidden xs:inline">{status.charAt(0).toUpperCase() + status.slice(1)}</span>
      <span className="xs:hidden">{status.charAt(0).toUpperCase()}</span>
    </span>
  );
};

// ====== ROLE BADGE ======
const RoleBadge = ({ role }) => {
  const styles = {
    'Super Admin': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    'Admin': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    'Inventory Manager': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    'Store Manager': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    'Sales Executive': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
    'Warehouse Manager': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    'Delivery Manager': 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
    'Customer Support': 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400'
  };

  const icons = {
    'Super Admin': <Crown className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    'Admin': <Shield className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    'Inventory Manager': <Package className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    'Store Manager': <Store className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    'Sales Executive': <TrendingUp className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    'Warehouse Manager': <Building className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    'Delivery Manager': <Truck className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    'Customer Support': <Users className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
  };

  return (
    <span className={`px-1.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[7px] sm:text-[10px] font-medium flex items-center gap-0.5 sm:gap-1 ${styles[role] || styles['Admin']}`}>
      {icons[role]}
      <span className="hidden xs:inline">{role}</span>
      <span className="xs:hidden">{role.split(' ')[0]}</span>
    </span>
  );
};

// ====== PERMISSION CHECKBOX ======
const PermissionCheckbox = ({ checked, onChange, label, disabled }) => (
  <label className={`flex items-center gap-1.5 sm:gap-2 cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}>
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      disabled={disabled}
      className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 transition-all duration-200"
    />
    <span className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">{label}</span>
  </label>
);

// ====== MAIN COMPONENT ======
const UserRoleManagement = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [activeTab, setActiveTab] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [showPermissionsModal, setShowPermissionsModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeRoleTab, setActiveRoleTab] = useState('all');

  // Roles and Permissions
  const roles = [
    { id: 'super_admin', name: 'Super Admin', icon: <Crown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, color: 'purple' },
    { id: 'admin', name: 'Admin', icon: <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, color: 'blue' },
    { id: 'inventory_manager', name: 'Inventory Manager', icon: <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, color: 'emerald' },
    { id: 'store_manager', name: 'Store Manager', icon: <Store className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, color: 'orange' },
    { id: 'sales_executive', name: 'Sales Executive', icon: <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, color: 'cyan' },
    { id: 'warehouse_manager', name: 'Warehouse Manager', icon: <Building className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, color: 'indigo' },
    { id: 'delivery_manager', name: 'Delivery Manager', icon: <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, color: 'pink' },
    { id: 'customer_support', name: 'Customer Support', icon: <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, color: 'teal' }
  ];

  const permissionsList = [
    { id: 'create', label: 'Create', icon: <Plus className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> },
    { id: 'read', label: 'Read', icon: <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> },
    { id: 'update', label: 'Update', icon: <Edit className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> },
    { id: 'delete', label: 'Delete', icon: <Trash2 className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> },
    { id: 'approve', label: 'Approve', icon: <CheckCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> },
    { id: 'export_reports', label: 'Export Reports', icon: <Download className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> },
    { id: 'manage_users', label: 'Manage Users', icon: <Users className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> }
  ];

  const defaultPermissions = {
    'Super Admin': ['create', 'read', 'update', 'delete', 'approve', 'export_reports', 'manage_users'],
    'Admin': ['create', 'read', 'update', 'delete', 'approve', 'export_reports'],
    'Inventory Manager': ['read', 'update', 'create'],
    'Store Manager': ['read', 'update', 'create', 'approve'],
    'Sales Executive': ['read', 'create'],
    'Warehouse Manager': ['read', 'update'],
    'Delivery Manager': ['read', 'update'],
    'Customer Support': ['read']
  };

  // User Form
  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Admin',
    status: 'active',
    password: '',
    confirmPassword: '',
    permissions: [],
    department: '',
    hireDate: new Date().toISOString().split('T')[0],
    avatar: null,
    address: '',
    city: '',
    state: '',
    pincode: '',
    notes: ''
  });

  // ====== TOAST FUNCTIONS ======
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  // ====== GENERATE SAMPLE USERS ======
  const generateSampleUsers = () => {
    const sampleUsers = [
      {
        id: 1,
        name: 'Rajesh Kumar',
        email: 'rajesh@admin.com',
        phone: '+91 98765 43210',
        role: 'Super Admin',
        status: 'active',
        department: 'Management',
        hireDate: '2024-01-15',
        avatar: null,
        address: '123 Main Street',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pincode: '600001',
        notes: 'Founder & CEO',
        permissions: defaultPermissions['Super Admin'],
        lastLogin: '2026-07-20 10:30:00',
        createdAt: '2024-01-15',
        updatedAt: '2026-07-20'
      },
      {
        id: 2,
        name: 'Priya Sharma',
        email: 'priya@admin.com',
        phone: '+91 87654 32109',
        role: 'Admin',
        status: 'active',
        department: 'Administration',
        hireDate: '2024-02-01',
        avatar: null,
        address: '45 North Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        notes: 'Senior Administrator',
        permissions: defaultPermissions['Admin'],
        lastLogin: '2026-07-19 14:20:00',
        createdAt: '2024-02-01',
        updatedAt: '2026-07-19'
      },
      {
        id: 3,
        name: 'Suresh Singh',
        email: 'suresh@inventory.com',
        phone: '+91 76543 21098',
        role: 'Inventory Manager',
        status: 'active',
        department: 'Inventory',
        hireDate: '2024-03-10',
        avatar: null,
        address: '78 South Avenue',
        city: 'Coimbatore',
        state: 'Tamil Nadu',
        pincode: '641001',
        notes: 'Head of Inventory',
        permissions: defaultPermissions['Inventory Manager'],
        lastLogin: '2026-07-18 09:15:00',
        createdAt: '2024-03-10',
        updatedAt: '2026-07-18'
      },
      {
        id: 4,
        name: 'Anita Patel',
        email: 'anita@store.com',
        phone: '+91 65432 10987',
        role: 'Store Manager',
        status: 'active',
        department: 'Store Operations',
        hireDate: '2024-04-05',
        avatar: null,
        address: '90 East Lane',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560001',
        notes: 'Store Operations Lead',
        permissions: defaultPermissions['Store Manager'],
        lastLogin: '2026-07-17 16:45:00',
        createdAt: '2024-04-05',
        updatedAt: '2026-07-17'
      },
      {
        id: 5,
        name: 'Vikram Reddy',
        email: 'vikram@sales.com',
        phone: '+91 54321 09876',
        role: 'Sales Executive',
        status: 'active',
        department: 'Sales',
        hireDate: '2024-05-20',
        avatar: null,
        address: '56 West Boulevard',
        city: 'Delhi',
        state: 'Delhi',
        pincode: '110001',
        notes: 'Senior Sales Executive',
        permissions: defaultPermissions['Sales Executive'],
        lastLogin: '2026-07-16 11:30:00',
        createdAt: '2024-05-20',
        updatedAt: '2026-07-16'
      },
      {
        id: 6,
        name: 'Lakshmi Narayanan',
        email: 'lakshmi@warehouse.com',
        phone: '+91 43210 98765',
        role: 'Warehouse Manager',
        status: 'inactive',
        department: 'Warehouse',
        hireDate: '2024-06-15',
        avatar: null,
        address: '34 Central Road',
        city: 'Hyderabad',
        state: 'Telangana',
        pincode: '500001',
        notes: 'Warehouse Operations',
        permissions: defaultPermissions['Warehouse Manager'],
        lastLogin: '2026-07-15 08:00:00',
        createdAt: '2024-06-15',
        updatedAt: '2026-07-15'
      },
      {
        id: 7,
        name: 'Amit Kumar',
        email: 'amit@delivery.com',
        phone: '+91 98765 01234',
        role: 'Delivery Manager',
        status: 'active',
        department: 'Delivery',
        hireDate: '2024-07-01',
        avatar: null,
        address: '12 Park Street',
        city: 'Kolkata',
        state: 'West Bengal',
        pincode: '700001',
        notes: 'Delivery Operations Head',
        permissions: defaultPermissions['Delivery Manager'],
        lastLogin: '2026-07-14 13:20:00',
        createdAt: '2024-07-01',
        updatedAt: '2026-07-14'
      },
      {
        id: 8,
        name: 'Deepa Nair',
        email: 'deepa@support.com',
        phone: '+91 87654 56789',
        role: 'Customer Support',
        status: 'active',
        department: 'Customer Service',
        hireDate: '2024-08-10',
        avatar: null,
        address: '89 Lake Road',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pincode: '600002',
        notes: 'Customer Support Lead',
        permissions: defaultPermissions['Customer Support'],
        lastLogin: '2026-07-13 10:00:00',
        createdAt: '2024-08-10',
        updatedAt: '2026-07-13'
      }
    ];

    return sampleUsers;
  };

  const sampleUsers = generateSampleUsers();

  // ====== LOAD ======
  useEffect(() => {
    setTimeout(() => { loadUsers(); setIsLoading(false); }, 500);
  }, []);

  const loadUsers = () => {
    const saved = localStorage.getItem('usersData');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data?.length) {
          setUsers(data);
          setFilteredUsers(data);
          return;
        }
      } catch (e) {}
    }
    setUsers(sampleUsers);
    setFilteredUsers(sampleUsers);
    localStorage.setItem('usersData', JSON.stringify(sampleUsers));
  };

  useEffect(() => {
    let filtered = [...users];
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(u =>
        u.name.toLowerCase().includes(term) ||
        u.email.toLowerCase().includes(term) ||
        u.phone.includes(term) ||
        u.role.toLowerCase().includes(term) ||
        u.department.toLowerCase().includes(term)
      );
    }
    if (activeTab !== 'all') {
      filtered = filtered.filter(u => u.status === activeTab);
    }
    if (activeRoleTab !== 'all') {
      filtered = filtered.filter(u => u.role === activeRoleTab);
    }
    setFilteredUsers(filtered);
  }, [searchTerm, users, activeTab, activeRoleTab]);

  // ====== STATS ======
  const stats = {
    total: users.length,
    active: users.filter(u => u.status === 'active').length,
    inactive: users.filter(u => u.status === 'inactive').length,
    suspended: users.filter(u => u.status === 'suspended').length,
    roles: [...new Set(users.map(u => u.role))].length
  };

  // ====== ADD USER ======
  const handleAddUser = () => {
    if (!userForm.name || !userForm.email || !userForm.role) {
      showToast('Please fill all required fields', 'error');
      return;
    }

    if (userForm.password && userForm.password !== userForm.confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }

    setIsAnimating(true);

    const newUser = {
      id: Date.now(),
      ...userForm,
      permissions: defaultPermissions[userForm.role] || [],
      lastLogin: 'Never',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    const updated = [...users, newUser];
    setUsers(updated);
    setFilteredUsers(updated);
    localStorage.setItem('usersData', JSON.stringify(updated));
    setShowAddModal(false);
    resetForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ User added successfully!', 'success');
    }, 300);
  };

  // ====== EDIT USER ======
  const handleEditUser = (user) => {
    setSelectedUser(user);
    setUserForm(user);
    setShowEditModal(true);
  };

  const handleUpdateUser = () => {
    if (!selectedUser) return;
    
    setIsAnimating(true);

    const updated = users.map(u => {
      if (u.id === selectedUser.id) {
        return {
          ...u,
          ...userForm,
          permissions: userForm.permissions.length > 0 ? userForm.permissions : defaultPermissions[userForm.role] || [],
          updatedAt: new Date().toISOString().split('T')[0]
        };
      }
      return u;
    });

    setUsers(updated);
    setFilteredUsers(updated);
    localStorage.setItem('usersData', JSON.stringify(updated));
    setShowEditModal(false);
    resetForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ User updated successfully!', 'success');
    }, 300);
  };

  // ====== DELETE ======
  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    
    const updated = users.filter(u => u.id !== id);
    setUsers(updated);
    setFilteredUsers(updated);
    localStorage.setItem('usersData', JSON.stringify(updated));
    setShowDeleteModal(null);
    showToast('🗑️ User deleted!', 'info');
  };

  // ====== TOGGLE STATUS ======
  const handleToggleStatus = (id) => {
    const user = users.find(u => u.id === id);
    if (!user) return;
    
    const statuses = ['active', 'inactive', 'suspended'];
    const currentIndex = statuses.indexOf(user.status);
    const newStatus = statuses[(currentIndex + 1) % statuses.length];
    
    const updated = users.map(u => 
      u.id === id ? { ...u, status: newStatus, updatedAt: new Date().toISOString().split('T')[0] } : u
    );
    setUsers(updated);
    setFilteredUsers(updated);
    localStorage.setItem('usersData', JSON.stringify(updated));
    showToast(`✅ Status updated to ${newStatus}!`, 'success');
  };

  // ====== UPDATE PERMISSIONS ======
  const handleUpdatePermissions = () => {
    if (!selectedUser) return;
    
    setIsAnimating(true);

    const updated = users.map(u => {
      if (u.id === selectedUser.id) {
        return {
          ...u,
          permissions: userForm.permissions,
          updatedAt: new Date().toISOString().split('T')[0]
        };
      }
      return u;
    });

    setUsers(updated);
    setFilteredUsers(updated);
    localStorage.setItem('usersData', JSON.stringify(updated));
    setShowPermissionsModal(false);
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Permissions updated successfully!', 'success');
    }, 300);
  };

  // ====== BULK OPERATIONS ======
  const handleBulkDelete = () => {
    if (!selectedIds.length) return;
    if (window.confirm(`Delete ${selectedIds.length} users?`)) {
      const updated = users.filter(u => !selectedIds.includes(u.id));
      setUsers(updated);
      setFilteredUsers(updated);
      localStorage.setItem('usersData', JSON.stringify(updated));
      setSelectedIds([]);
      setIsBulkMode(false);
      showToast(`🗑️ ${selectedIds.length} users deleted!`, 'info');
    }
  };

  const handleBulkStatusUpdate = (status) => {
    if (!selectedIds.length) return;
    const updated = users.map(u => 
      selectedIds.includes(u.id) ? { ...u, status, updatedAt: new Date().toISOString().split('T')[0] } : u
    );
    setUsers(updated);
    setFilteredUsers(updated);
    localStorage.setItem('usersData', JSON.stringify(updated));
    setSelectedIds([]);
    showToast(`✅ ${selectedIds.length} users updated!`, 'success');
  };

  // ====== RESET FORMS ======
  const resetForm = () => {
    setUserForm({
      name: '',
      email: '',
      phone: '',
      role: 'Admin',
      status: 'active',
      password: '',
      confirmPassword: '',
      permissions: [],
      department: '',
      hireDate: new Date().toISOString().split('T')[0],
      avatar: null,
      address: '',
      city: '',
      state: '',
      pincode: '',
      notes: ''
    });
    setSelectedUser(null);
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredUsers.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredUsers.map(u => u.id));
    }
  };

  // Toggle permission
  const togglePermission = (permissionId) => {
    const currentPermissions = userForm.permissions || [];
    if (currentPermissions.includes(permissionId)) {
      setUserForm({
        ...userForm,
        permissions: currentPermissions.filter(p => p !== permissionId)
      });
    } else {
      setUserForm({
        ...userForm,
        permissions: [...currentPermissions, permissionId]
      });
    }
  };

  // Get role color
  const getRoleColor = (role) => {
    const colors = {
      'Super Admin': 'from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30',
      'Admin': 'from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30',
      'Inventory Manager': 'from-emerald-100 to-emerald-200 dark:from-emerald-900/30 dark:to-emerald-800/30',
      'Store Manager': 'from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30',
      'Sales Executive': 'from-cyan-100 to-cyan-200 dark:from-cyan-900/30 dark:to-cyan-800/30',
      'Warehouse Manager': 'from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30',
      'Delivery Manager': 'from-pink-100 to-pink-200 dark:from-pink-900/30 dark:to-pink-800/30',
      'Customer Support': 'from-teal-100 to-teal-200 dark:from-teal-900/30 dark:to-teal-800/30'
    };
    return colors[role] || 'from-gray-100 to-gray-200 dark:from-gray-700/30 dark:to-gray-600/30';
  };

  if (isLoading) {
    return (
      <div className="space-y-4 sm:space-y-6 mt-14 sm:mt-16 px-2 sm:px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div><div className="h-8 w-40 sm:w-56 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" /></div>
          <div className="h-10 w-full sm:w-40 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl p-3 sm:p-5 h-20 sm:h-28 animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-5 h-52 sm:h-64 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  // ====== RENDER USER GRID - Mobile Optimized ======
  const renderUserGrid = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
      {filteredUsers.length === 0 ? (
        <div className="col-span-full text-center py-8 sm:py-12">
          <div className="text-3xl sm:text-4xl mb-2">👤</div>
          <p className="text-gray-400 dark:text-gray-500 text-sm sm:text-base">No users found</p>
        </div>
      ) : (
        filteredUsers.map((user, index) => (
          <div 
            key={user.id} 
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
          >
            <div className={`p-2.5 sm:p-4 bg-gradient-to-r ${getRoleColor(user.role)} border-b border-gray-200 dark:border-gray-700`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  {isBulkMode && (
                    <input 
                      type="checkbox" 
                      checked={selectedIds.includes(user.id)} 
                      onChange={() => toggleSelect(user.id)} 
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 flex-shrink-0" 
                      onClick={(e) => e.stopPropagation()} 
                    />
                  )}
                  <div className="w-9 h-9 sm:w-12 sm:h-12 bg-white rounded-xl flex items-center justify-center text-gray-700 text-base sm:text-xl font-bold shadow-md flex-shrink-0">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-xs sm:text-sm text-gray-800 dark:text-white truncate">{user.name}</h3>
                    <p className="text-[7px] sm:text-[10px] text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-2.5 sm:p-4 space-y-1.5 sm:space-y-3 bg-white dark:bg-gray-800">
              <div className="flex items-center justify-between">
                <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Role</span>
                <RoleBadge role={user.role} />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Phone</span>
                <span className="text-[8px] sm:text-xs text-gray-800 dark:text-white truncate max-w-[50%]">{user.phone}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Department</span>
                <span className="text-[8px] sm:text-xs text-gray-800 dark:text-white truncate max-w-[50%]">{user.department || 'N/A'}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Status</span>
                <StatusBadge status={user.status} />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Last Login</span>
                <span className="text-[7px] sm:text-xs text-gray-600 dark:text-gray-300 truncate max-w-[50%]">{user.lastLogin || 'Never'}</span>
              </div>

              <div className="pt-1.5 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex flex-wrap gap-0.5 sm:gap-1">
                <button 
                  onClick={() => handleEditUser(user)} 
                  className="flex-1 py-0.5 sm:py-1.5 text-center text-[7px] sm:text-[10px] bg-orange-50 text-orange-600 hover:bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:hover:bg-orange-900/40 rounded-lg transition-all font-medium"
                >
                  <Edit className="w-2 h-2 sm:w-3 sm:h-3 inline mr-0.5" />Edit
                </button>
                <button 
                  onClick={() => { setSelectedUser(user); setUserForm(user); setShowPermissionsModal(true); }} 
                  className="flex-1 py-0.5 sm:py-1.5 text-center text-[7px] sm:text-[10px] bg-purple-50 text-purple-600 hover:bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400 dark:hover:bg-purple-900/40 rounded-lg transition-all font-medium"
                >
                  <Shield className="w-2 h-2 sm:w-3 sm:h-3 inline mr-0.5" />Permissions
                </button>
                <button 
                  onClick={() => handleToggleStatus(user.id)} 
                  className="flex-1 py-0.5 sm:py-1.5 text-center text-[7px] sm:text-[10px] bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:hover:bg-blue-900/40 rounded-lg transition-all font-medium"
                >
                  <RefreshCw className="w-2 h-2 sm:w-3 sm:h-3 inline mr-0.5" />Status
                </button>
                <button 
                  onClick={() => setShowDeleteModal(user.id)} 
                  className="py-0.5 sm:py-1.5 px-1.5 sm:px-2 text-center text-[7px] sm:text-[10px] bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 rounded-lg transition-all"
                >
                  <Trash2 className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </button>
              </div>

              {/* Permissions badges */}
              <div className="flex flex-wrap gap-0.5 sm:gap-1 pt-0.5 sm:pt-1">
                {user.permissions && user.permissions.slice(0, 3).map((perm, idx) => (
                  <span key={idx} className="px-1 sm:px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-[6px] sm:text-[8px] text-gray-500 dark:text-gray-400">
                    {perm}
                  </span>
                ))}
                {user.permissions && user.permissions.length > 3 && (
                  <span className="px-1 sm:px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-[6px] sm:text-[8px] text-gray-500 dark:text-gray-400">
                    +{user.permissions.length - 3}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );

  // ====== RENDER USER LIST - Mobile Optimized ======
  const renderUserList = () => (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-x-auto">
      <table className="w-full text-xs sm:text-sm">
        <thead className="bg-gray-50 dark:bg-gray-700/30 border-b border-gray-200 dark:border-gray-700">
          <tr>
            {isBulkMode && (
              <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left w-6 sm:w-8">
                <input type="checkbox" checked={selectedIds.length === filteredUsers.length && filteredUsers.length > 0} onChange={toggleSelectAll} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
              </th>
            )}
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden xs:table-cell">Role</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden sm:table-cell">Department</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Last Login</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden xl:table-cell">Permissions</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-right text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length === 0 ? (
            <tr><td colSpan={isBulkMode ? 8 : 7} className="px-2 sm:px-4 py-6 sm:py-8 text-center text-gray-400 dark:text-gray-500 text-sm">No users found</td></tr>
          ) : (
            filteredUsers.map((user) => (
              <tr key={user.id} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all duration-200">
                
                {isBulkMode && (
                  <td className="px-1 sm:px-2 py-1.5 sm:py-2">
                    <input type="checkbox" checked={selectedIds.includes(user.id)} onChange={() => toggleSelect(user.id)} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                  </td>
                )}
                
                <td className="px-1 sm:px-2 py-1.5 sm:py-2">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-400 to-orange-400 rounded-lg flex items-center justify-center text-white text-[8px] sm:text-xs font-bold flex-shrink-0">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-gray-800 dark:text-white text-[8px] sm:text-xs truncate max-w-[40px] sm:max-w-[80px]">{user.name}</p>
                      <p className="text-[6px] sm:text-[8px] text-gray-400 truncate max-w-[40px] sm:max-w-[80px]">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-1 sm:px-2 py-1.5 sm:py-2 hidden xs:table-cell">
                  <RoleBadge role={user.role} />
                </td>
                <td className="px-1 sm:px-2 py-1.5 sm:py-2 text-[7px] sm:text-[10px] text-gray-600 dark:text-gray-300 truncate max-w-[40px] sm:max-w-[80px] hidden sm:table-cell">{user.department || 'N/A'}</td>
                <td className="px-1 sm:px-2 py-1.5 sm:py-2">
                  <StatusBadge status={user.status} />
                </td>
                <td className="px-1 sm:px-2 py-1.5 sm:py-2 text-[7px] sm:text-[10px] text-gray-500 hidden lg:table-cell">{user.lastLogin || 'Never'}</td>
                <td className="px-1 sm:px-2 py-1.5 sm:py-2 hidden xl:table-cell">
                  <div className="flex flex-wrap gap-0.5">
                    {user.permissions && user.permissions.slice(0, 2).map((perm, idx) => (
                      <span key={idx} className="px-1 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-[6px] text-gray-500 dark:text-gray-400">
                        {perm}
                      </span>
                    ))}
                    {user.permissions && user.permissions.length > 2 && (
                      <span className="px-1 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-[6px] text-gray-500 dark:text-gray-400">
                        +{user.permissions.length - 2}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-1 sm:px-2 py-1.5 sm:py-2 text-right">
                  <div className="flex items-center justify-end gap-0.5 sm:gap-1">
                    <button onClick={() => handleEditUser(user)} className="p-0.5 sm:p-1 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg transition-all group" title="Edit">
                      <Edit className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-orange-600" />
                    </button>
                    <button onClick={() => { setSelectedUser(user); setUserForm(user); setShowPermissionsModal(true); }} className="p-0.5 sm:p-1 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-all group" title="Permissions">
                      <Shield className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-purple-600" />
                    </button>
                    <button onClick={() => handleToggleStatus(user.id)} className="p-0.5 sm:p-1 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all group" title="Toggle Status">
                      <RefreshCw className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-blue-600" />
                    </button>
                    <button onClick={() => setShowDeleteModal(user.id)} className="p-0.5 sm:p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all group" title="Delete">
                      <Trash2 className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-red-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );

  // ====== RENDER ROLES - Mobile Optimized ======
  const renderRoles = () => (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-3 sm:p-5 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30">
        <h3 className="font-semibold text-gray-800 dark:text-white text-sm sm:text-base">Available Roles</h3>
        <p className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-500">System roles and their permissions</p>
      </div>
      <div className="p-3 sm:p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {roles.map((role, index) => (
            <div 
              key={role.id} 
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-3 sm:p-4 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <div className={`w-8 h-8 sm:w-10 sm:h-10 bg-${role.color}-100 dark:bg-${role.color}-900/30 rounded-xl flex items-center justify-center text-${role.color}-600 dark:text-${role.color}-400`}>
                  {role.icon}
                </div>
                <div className="min-w-0">
                  <h4 className="font-semibold text-gray-800 dark:text-white text-[11px] sm:text-sm truncate">{role.name}</h4>
                  <p className="text-[8px] sm:text-[10px] text-gray-400">
                    {defaultPermissions[role.name]?.length || 0} permissions
                  </p>
                </div>
              </div>
              <div className="mt-2 sm:mt-3 flex flex-wrap gap-0.5 sm:gap-1">
                {(defaultPermissions[role.name] || []).slice(0, 4).map((perm, idx) => (
                  <span key={idx} className="px-1 sm:px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-[6px] sm:text-[7px] text-gray-500 dark:text-gray-400">
                    {perm}
                  </span>
                ))}
                {(defaultPermissions[role.name] || []).length > 4 && (
                  <span className="px-1 sm:px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-[6px] sm:text-[7px] text-gray-500 dark:text-gray-400">
                    +{(defaultPermissions[role.name] || []).length - 4}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ====== RENDER CONTENT ======
  const renderViewContent = () => {
    if (activeTab === 'roles') {
      return renderRoles();
    }
    return viewMode === 'grid' ? renderUserGrid() : renderUserList();
  };

  return (
    <div className="space-y-3 sm:space-y-6 mt-14 sm:mt-16 px-2 sm:px-4 pb-20 sm:pb-0">
      
      {/* Toasts */}
      <div>
        {toasts.map(toast => (
          <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} />
        ))}
      </div>

      {/* ====== HEADER ====== */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 -mt-15 ">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-9 h-9 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-400 to-orange-400 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/25 flex-shrink-0">
            <Users className="w-4.5 h-4.5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-orange-500">
                User & Role Management
              </span>
            </h2>
            <p className="text-[10px] sm:text-sm text-gray-400 dark:text-gray-500 flex items-center gap-2 mt-0.5 sm:mt-1">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-gray-400 truncate">Control access to the application</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto  pb-1 sm:pb-0">
          <button 
            onClick={() => setIsBulkMode(!isBulkMode)} 
            className="px-3 sm:px-4 py-1.5 sm:py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all text-[10px] sm:text-sm flex items-center gap-1.5 sm:gap-2 hover:scale-105 duration-300 whitespace-nowrap"
          >
            <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600" />
            <span className="hidden xs:inline">Bulk</span>
          </button>
          <button 
            onClick={() => setShowAddModal(true)} 
            className="px-3 sm:px-4 py-1.5 sm:py-2.5 bg-gradient-to-r from-emerald-500 to-orange-500 text-white rounded-xl hover:from-emerald-600 hover:to-orange-600 transition-all flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25 hover:scale-105 duration-300 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className=" xs:inline">Add User</span>
  
          </button>
        </div>
      </div>
    



      {/* ====== STATS ====== */}
      <div className="grid grid-cols-4 sm:grid-cols-4 gap-4">
        {[
          { icon: <Users className="w-6 h-6" />, label: 'Total Users', value: stats.total, color: 'emerald' },
          { icon: <CheckCircle className="w-6 h-6" />, label: 'Active', value: stats.active, color: 'green' },
          { icon: <UserX className="w-6 h-6" />, label: 'Inactive', value: stats.inactive, color: 'gray' },
          { icon: <Shield className="w-6 h-6" />, label: 'Roles', value: stats.roles, color: 'purple' }
        ].map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:scale-105 transition-all duration-300 group animate-slideUp" style={{ animationDelay: `${index * 100}ms` }}>
            <div className="flex items-center justify-between">
              <div className={`w-12 h-12 bg-${stat.color}-100 dark:bg-${stat.color}-900/30 rounded-2xl flex items-center justify-center text-${stat.color}-600 dark:text-${stat.color}-400 group-hover:scale-110 transition-all duration-300`}>
                {stat.icon}
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-bold text-gray-800 dark:text-white">{stat.value}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ====== BULK ACTIONS ====== */}
      {isBulkMode && selectedIds.length > 0 && (
        <div className="bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-2xl p-4 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between flex-wrap gap-3 animate-fadeIn">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            <span className="font-medium text-gray-700 dark:text-gray-300">{selectedIds.length} selected</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => handleBulkStatusUpdate('active')} className="px-4 py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-sm">✅ Activate</button>
            <button onClick={() => handleBulkStatusUpdate('inactive')} className="px-4 py-1.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 text-sm">⛔ Deactivate</button>
            <button onClick={() => handleBulkStatusUpdate('suspended')} className="px-4 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm">⛔ Suspend</button>
            <button onClick={handleBulkDelete} className="px-4 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm">🗑️ Delete</button>
            <button onClick={() => { setSelectedIds([]); setIsBulkMode(false); }} className="px-4 py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-sm">Cancel</button>
          </div>
        </div>
      )}

      {/* ====== TABS ====== */}
      <div className="flex flex-wrap gap-1 border-b border-gray-200 dark:border-gray-700 pb-2 bg-white dark:bg-gray-800 p-2 rounded-2xl shadow-lg animate-slideUp">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-5 py-2.5 text-xs font-medium rounded-xl transition-all flex items-center gap-2 hover:scale-105 duration-300 ${
            activeTab === 'all'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <Users className="w-4 h-4" />
          All Users
        </button>
        <button
          onClick={() => setActiveTab('active')}
          className={`px-5 py-2.5 text-xs font-medium rounded-xl transition-all flex items-center gap-2 hover:scale-105 duration-300 ${
            activeTab === 'active'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <CheckCircle className="w-4 h-4" />
          Active ({stats.active})
        </button>
        <button
          onClick={() => setActiveTab('inactive')}
          className={`px-5 py-2.5 text-xs font-medium rounded-xl transition-all flex items-center gap-2 hover:scale-105 duration-300 ${
            activeTab === 'inactive'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <UserX className="w-4 h-4" />
          Inactive ({stats.inactive})
        </button>
        <button
          onClick={() => setActiveTab('roles')}
          className={`px-5 py-2.5 text-xs font-medium rounded-xl transition-all flex items-center gap-2 hover:scale-105 duration-300 ${
            activeTab === 'roles'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <Shield className="w-4 h-4" />
          Roles ({stats.roles})
        </button>
      </div>

      {/* ====== ROLE FILTER (when not in roles tab) ====== */}
      {activeTab !== 'roles' && (
        <div className="flex flex-wrap gap-1 bg-white dark:bg-gray-800 p-2 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 animate-slideUp">
          <button
            onClick={() => setActiveRoleTab('all')}
            className={`px-3 py-1.5 text-[10px] font-medium rounded-lg transition-all hover:scale-105 duration-300 ${
              activeRoleTab === 'all'
                ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            All Roles
          </button>
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => setActiveRoleTab(role.name)}
              className={`px-3 py-1.5 text-[10px] font-medium rounded-lg transition-all hover:scale-105 duration-300 flex items-center gap-1 ${
                activeRoleTab === role.name
                  ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {role.icon}
              {role.name}
            </button>
          ))}
        </div>
      )}

      {/* ====== SEARCH ====== */}
      {activeTab !== 'roles' && (
        <div className="flex flex-col sm:flex-row gap-3 animate-slideUp">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search users by name, email, role, department..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300" 
            />
            {searchTerm && <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X className="w-4 h-4 text-gray-400" /></button>}
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setViewMode('grid')} 
              className={`p-2.5 border border-gray-200 dark:border-gray-700 rounded-xl transition-all hover:scale-105 duration-300 ${
                viewMode === 'grid' 
                  ? 'bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/30 dark:to-orange-900/30 border-orange-300 text-orange-600' 
                  : 'hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('list')} 
              className={`p-2.5 border border-gray-200 dark:border-gray-700 rounded-xl transition-all hover:scale-105 duration-300 ${
                viewMode === 'list' 
                  ? 'bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/30 dark:to-orange-900/30 border-orange-300 text-orange-600' 
                  : 'hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ====== CONTENT ====== */}
      {renderViewContent()}

      {/* ====== FOOTER ====== */}
      {activeTab !== 'roles' && filteredUsers.length > 0 && (
        <div className="flex justify-between items-center text-xs text-gray-400 dark:text-gray-500 border-t border-gray-100 dark:border-gray-700 pt-3">
          <span className="flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-emerald-500" />
            Showing <span className="text-emerald-600 font-semibold">{filteredUsers.length}</span> of <span className="text-orange-500 font-semibold">{users.length}</span>
          </span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />Active: {stats.active}</span>
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-gray-400 rounded-full" />Inactive: {stats.inactive}</span>
          </div>
        </div>
      )}

      {/* ====== MODALS ====== */}

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn mt-40">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-[90%] sm:max-w-2xl lg:max-w-3xl  max-h-[65vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800 animate-scaleIn">
            <div className="flex items-center justify-between p-6 pb-4 border-b border-gray-100 dark:border-gray-700 flex-shrink-0 bg-gradient-to-r from-emerald-50/50 to-orange-50/50 dark:from-emerald-900/20 dark:to-orange-900/20">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-orange-400 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/25">
                  <UserPlus className="w-5 h-5" />
                </div>
                Add New User
              </h3>
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all hover:rotate-90 duration-300">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name <span className="text-red-500">*</span></label>
                  <input type="text" value={userForm.name} onChange={(e) => setUserForm({ ...userForm, name: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Email <span className="text-red-500">*</span></label>
                  <input type="email" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label>
                  <input type="text" value={userForm.phone} onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Role <span className="text-red-500">*</span></label>
                  <select value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300">
                    {roles.map(role => (
                      <option key={role.id} value={role.name}>{role.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Department</label>
                  <input type="text" value={userForm.department} onChange={(e) => setUserForm({ ...userForm, department: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300" placeholder="Department" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                  <select value={userForm.status} onChange={(e) => setUserForm({ ...userForm, status: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Hire Date</label>
                  <input type="date" value={userForm.hireDate} onChange={(e) => setUserForm({ ...userForm, hireDate: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
                  <textarea value={userForm.notes} onChange={(e) => setUserForm({ ...userForm, notes: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300 resize-none" rows="2" placeholder="Additional notes..." />
                </div>
              </div>
            </div>
            <div className="flex gap-3 p-6 pt-4 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="flex-1 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-sm">Cancel</button>
              <button onClick={handleAddUser} className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-orange-500 text-white rounded-xl font-medium hover:from-emerald-600 hover:to-orange-600 transition-all text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 hover:scale-105 duration-300" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-5 h-5 animate-spin" /> : 'Add User'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn mt-40">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-[90%] sm:max-w-2xl lg:max-w-3xl  max-h-[65vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800 animate-scaleIn">
            <div className="flex items-center justify-between p-6 pb-4 border-b border-gray-100 dark:border-gray-700 flex-shrink-0 bg-gradient-to-r from-emerald-50/50 to-orange-50/50 dark:from-emerald-900/20 dark:to-orange-900/20">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-orange-400 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/25">
                  <Edit className="w-5 h-5" />
                </div>
                Edit User - {selectedUser.name}
              </h3>
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all hover:rotate-90 duration-300">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name <span className="text-red-500">*</span></label>
                  <input type="text" value={userForm.name} onChange={(e) => setUserForm({ ...userForm, name: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Email <span className="text-red-500">*</span></label>
                  <input type="email" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label>
                  <input type="text" value={userForm.phone} onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Role <span className="text-red-500">*</span></label>
                  <select value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300">
                    {roles.map(role => (
                      <option key={role.id} value={role.name}>{role.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Department</label>
                  <input type="text" value={userForm.department} onChange={(e) => setUserForm({ ...userForm, department: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                  <select value={userForm.status} onChange={(e) => setUserForm({ ...userForm, status: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Hire Date</label>
                  <input type="date" value={userForm.hireDate} onChange={(e) => setUserForm({ ...userForm, hireDate: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
                  <textarea value={userForm.notes} onChange={(e) => setUserForm({ ...userForm, notes: e.target.value })} className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300 resize-none" rows="2" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 p-6 pt-4 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="flex-1 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-sm">Cancel</button>
              <button onClick={handleUpdateUser} className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-orange-500 text-white rounded-xl font-medium hover:from-emerald-600 hover:to-orange-600 transition-all text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 hover:scale-105 duration-300" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-5 h-5 animate-spin" /> : 'Update User'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Permissions Modal */}
      {showPermissionsModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn mt-40">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-md max-h-[65vh] flex flex-col overflow-hidden border border-purple-200 dark:border-purple-800 animate-scaleIn">
            <div className="flex items-center justify-between p-6 pb-4 border-b border-gray-100 dark:border-gray-700 flex-shrink-0 bg-gradient-to-r from-purple-50/50 to-pink-50/50 dark:from-purple-900/20 dark:to-pink-900/20">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center text-white shadow-lg shadow-purple-500/25">
                  <Shield className="w-5 h-5" />
                </div>
                Permissions - {selectedUser.name}
              </h3>
              <button onClick={() => { setShowPermissionsModal(false); }} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all hover:rotate-90 duration-300">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto flex-1">
              <div className="space-y-4">
                <div className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-4">
                  <p className="text-xs text-gray-500 dark:text-gray-400">User</p>
                  <p className="font-semibold text-gray-800 dark:text-white">{selectedUser.name}</p>
                  <p className="text-xs text-gray-400">{selectedUser.role}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Assign Permissions</p>
                  <div className="space-y-2">
                    {permissionsList.map((perm) => (
                      <PermissionCheckbox
                        key={perm.id}
                        checked={userForm.permissions?.includes(perm.id) || false}
                        onChange={() => togglePermission(perm.id)}
                        label={
                          <span className="flex items-center gap-1">
                            {perm.icon}
                            {perm.label}
                          </span>
                        }
                      />
                    ))}
                  </div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-3 border border-blue-200 dark:border-blue-800">
                  <p className="text-xs text-blue-600 dark:text-blue-400 flex items-center gap-1">
                    <Info className="w-4 h-4" />
                    Permissions control what actions this user can perform
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-3 p-6 pt-4 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowPermissionsModal(false); }} className="flex-1 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-sm">Cancel</button>
              <button onClick={handleUpdatePermissions} className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium hover:from-purple-600 hover:to-pink-600 transition-all text-sm shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2 hover:scale-105 duration-300" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-5 h-5 animate-spin" /> : 'Save Permissions'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-sm w-full p-6 border border-red-200 dark:border-red-800 animate-scaleIn">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-2xl flex items-center justify-center"><AlertCircle className="w-6 h-6 text-red-600" /></div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">Delete User</h3>
                <p className="text-xs text-gray-400 dark:text-gray-500">This action cannot be undone</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300">Delete this user permanently?</p>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowDeleteModal(null)} className="flex-1 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-sm">Cancel</button>
              <button onClick={() => handleDelete(showDeleteModal)} className="flex-1 py-3 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-all text-sm">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* ====== GLOBAL ANIMATION STYLES ====== */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.5s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
        .animate-slideInRight {
          animation: slideInRight 0.4s ease-out;
        }
        .animate-bounce-subtle {
          animation: bounce-subtle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default UserRoleManagement;