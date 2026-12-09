// src/Components/admin/inventory/CustomerManagement.jsx

import React, { useState, useEffect } from 'react';
import {
  Plus, Search, Edit, Trash2, Grid, List,
  Users, User, UserPlus, UserCheck, UserX,
  Star, CheckCircle, X, ChevronDown, ChevronRight,
  ArrowUp, ArrowDown, Sparkles, Layers, RefreshCw,
  TrendingUp, Loader,
  AlertCircle, Info, Calendar, Clock,
  FileText, Eye, Filter,
  Mail, Phone, MapPin, Building, Tag,
  TrendingUp as TrendingUpIcon,
  Package as PackageIcon, ShoppingBag, Wallet,
  Gift, Award, Medal, Crown, BadgeCheck,
  MessageSquare, ThumbsUp, Heart, Coffee,
  CalendarDays, Clock as ClockIcon,
  CreditCard, DollarSign, Percent,
  Shield, Lock, Key, UserCog,
  Home, Map, Globe, Compass,
  PhoneCall, MailOpen, MessageCircle
} from 'lucide-react';

// Import product data
import { products as freshProducts } from '../../data/FreshProductsData';
import { products as kitchenProducts } from '../../data/KitchenEssentialsData';
import { products as spicesProducts } from '../../data/SpicesAndDryFruitsData';
import { products as dairyProducts } from '../../data/DairyProductsAndSnacksData';

// Sample customer data generator
const generateSampleCustomers = () => {
  const customers = [];
  const firstNames = ['Priya', 'Rajesh', 'Ananya', 'Vikram', 'Meena', 'Suresh', 'Deepika', 'Arjun', 'Kavya', 'Rahul', 'Sneha', 'Amit', 'Pooja', 'Ravi', 'Neha', 'Manoj', 'Swati', 'Vivek', 'Anjali', 'Rohit'];
  const lastNames = ['Sharma', 'Kumar', 'Reddy', 'Singh', 'Kumari', 'Patel', 'Nair', 'Mehta', 'Rao', 'Gupta', 'Menon', 'Joshi', 'Desai', 'Shankar', 'Kapoor', 'Yadav', 'Jain', 'Verma'];
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'];
  const statuses = ['active', 'inactive', 'blocked'];
  const tiers = ['Silver', 'Gold', 'Platinum', 'Diamond'];
  
  const allProducts = [...freshProducts, ...kitchenProducts, ...spicesProducts, ...dairyProducts];

  for (let i = 0; i < 25; i++) {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[i % lastNames.length];
    const fullName = `${firstName} ${lastName}`;
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`;
    const phone = `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`;
    
    const orderCount = Math.floor(Math.random() * 50) + 1;
    const totalSpent = Math.floor(Math.random() * 50000) + 1000;
    const loyaltyPoints = Math.floor(totalSpent / 10);
    const tier = tiers[Math.floor(Math.random() * tiers.length)];
    const status = statuses[Math.floor(Math.random() * 10) < 8 ? 0 : Math.floor(Math.random() * 2) + 1];
    
    const joinDate = new Date();
    joinDate.setMonth(joinDate.getMonth() - Math.floor(Math.random() * 24));
    
    const addresses = [
      { type: 'Home', address: `${Math.floor(Math.random() * 999) + 1}, ${['Main Street', 'Park Avenue', 'Lake View', 'Royal Enclave', 'Green Valley', 'Sunrise Apartments'][Math.floor(Math.random() * 6)]}`, city: cities[Math.floor(Math.random() * cities.length)], pincode: `${Math.floor(Math.random() * 900000) + 100000}`, isDefault: true },
      { type: 'Work', address: `${Math.floor(Math.random() * 999) + 1}, ${['Business Park', 'Tech Hub', 'Corporate Tower', 'Trade Center'][Math.floor(Math.random() * 4)]}`, city: cities[Math.floor(Math.random() * cities.length)], pincode: `${Math.floor(Math.random() * 900000) + 100000}`, isDefault: false }
    ];
    
    // Generate order history
    const orderHistory = [];
    for (let j = 0; j < Math.min(orderCount, 10); j++) {
      const numItems = Math.floor(Math.random() * 3) + 1;
      const items = [];
      const usedIndices = new Set();
      for (let k = 0; k < numItems && k < allProducts.length; k++) {
        let idx;
        do {
          idx = Math.floor(Math.random() * allProducts.length);
        } while (usedIndices.has(idx) && usedIndices.size < allProducts.length);
        if (!usedIndices.has(idx)) {
          usedIndices.add(idx);
          const product = allProducts[idx];
          const quantity = Math.floor(Math.random() * 5) + 1;
          items.push({
            product: product.name,
            quantity: quantity,
            price: product.price || Math.floor(Math.random() * 200) + 50,
            total: (product.price || Math.floor(Math.random() * 200) + 50) * quantity
          });
        }
      }
      const subtotal = items.reduce((sum, item) => sum + item.total, 0);
      const total = subtotal + Math.round(subtotal * 0.1) - (Math.random() > 0.7 ? Math.floor(Math.random() * 100) + 50 : 0);
      
      const orderDate = new Date();
      orderDate.setDate(orderDate.getDate() - Math.floor(Math.random() * 90));
      
      orderHistory.push({
        id: `ORD-${String(j + 1).padStart(4, '0')}`,
        date: orderDate.toISOString().split('T')[0],
        items: items,
        total: total,
        status: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'][Math.floor(Math.random() * 5)]
      });
    }
    
    // Generate reviews
    const reviews = [];
    const reviewCount = Math.floor(Math.random() * 5);
    for (let j = 0; j < reviewCount; j++) {
      const product = allProducts[Math.floor(Math.random() * allProducts.length)];
      reviews.push({
        product: product.name,
        rating: Math.floor(Math.random() * 5) + 1,
        comment: ['Great product!', 'Good quality', 'Satisfied', 'Excellent!', 'Could be better', 'Loved it', 'Will buy again'][Math.floor(Math.random() * 7)],
        date: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      });
    }
    
    const avgRating = reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
    
    customers.push({
      id: i + 1,
      name: fullName,
      email: email,
      phone: phone,
      joinDate: joinDate.toISOString().split('T')[0],
      status: status,
      tier: tier,
      loyaltyPoints: loyaltyPoints,
      totalOrders: orderCount,
      totalSpent: totalSpent,
      addresses: addresses,
      orderHistory: orderHistory,
      reviews: reviews,
      avgRating: Math.round(avgRating * 10) / 10,
      notes: Math.random() > 0.8 ? 'VIP customer' : Math.random() > 0.7 ? 'Regular customer' : '',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=10b981&color=fff&size=128`
    });
  }
  
  return customers;
};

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
    <div className="fixed top-20 right-2 sm:right-4 z-[100] max-w-[90%] sm:max-w-sm w-full mt-15">
      <div className={`${colors[type]} text-white rounded-xl shadow-2xl p-3 sm:p-4 flex items-center gap-2 sm:gap-3`}>
        <div className="flex-shrink-0">{icons[type]}</div>
        <p className="text-xs sm:text-sm font-medium flex-1">{message}</p>
        <button onClick={onClose} className="hover:bg-white/20 rounded-lg p-1">
          <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>
    </div>
  );
};

// ====== STATUS BADGE ======
const CustomerStatusBadge = ({ status }) => {
  const styles = {
    active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    inactive: 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400',
    blocked: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  };

  const icons = {
    active: <UserCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    inactive: <UserX className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    blocked: <Shield className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
  };

  return (
    <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] font-medium flex items-center gap-0.5 sm:gap-1 ${styles[status] || styles.active}`}>
      {icons[status]}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

// ====== TIER BADGE ======
const TierBadge = ({ tier }) => {
  const styles = {
    Silver: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300',
    Gold: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    Platinum: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    Diamond: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
  };

  const icons = {
    Silver: <Medal className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    Gold: <Award className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    Platinum: <Crown className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    Diamond: <BadgeCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
  };

  return (
    <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] font-medium flex items-center gap-0.5 sm:gap-1 ${styles[tier] || styles.Silver}`}>
      {icons[tier]}
      {tier}
    </span>
  );
};

// ====== RATING STARS ======
const RatingStars = ({ rating, size = 'sm' }) => {
  const sizes = { sm: 'w-2.5 h-2.5 sm:w-3 sm:h-3', md: 'w-3.5 h-3.5 sm:w-4 sm:h-4', lg: 'w-4 h-4 sm:w-5 sm:h-5' };
  const sizeClass = sizes[size] || sizes.sm;
  
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} className={`${sizeClass} ${
          star <= Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'
        }`} />
      ))}
    </div>
  );
};

// ====== MAIN COMPONENT ======
const CustomerManagement = () => {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [statusFilter, setStatusFilter] = useState('all');
  const [tierFilter, setTierFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [showAddressModal, setShowAddressModal] = useState(null);
  const [showRewardModal, setShowRewardModal] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeTab, setActiveTab] = useState('details');

  // Form states
  const [customerForm, setCustomerForm] = useState({
    name: '',
    email: '',
    phone: '',
    status: 'active',
    tier: 'Silver',
    notes: '',
    addresses: [{ type: 'Home', address: '', city: '', pincode: '', isDefault: true }]
  });

  const [addressForm, setAddressForm] = useState({
    type: 'Home',
    address: '',
    city: '',
    pincode: '',
    isDefault: false
  });

  const [rewardForm, setRewardForm] = useState({
    points: '',
    reason: '',
    type: 'add'
  });

  // ====== TOAST FUNCTIONS ======
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  // ====== LOAD ======
  useEffect(() => {
    setTimeout(() => { loadCustomers(); setIsLoading(false); }, 500);
  }, []);

  const loadCustomers = () => {
    const saved = localStorage.getItem('customersData');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data?.length) {
          setCustomers(data);
          setFilteredCustomers(data);
          return;
        }
      } catch (e) {}
    }
    const generatedCustomers = generateSampleCustomers();
    setCustomers(generatedCustomers);
    setFilteredCustomers(generatedCustomers);
    localStorage.setItem('customersData', JSON.stringify(generatedCustomers));
  };

  useEffect(() => {
    let filtered = [...customers];
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(c =>
        c.name.toLowerCase().includes(term) ||
        c.email.toLowerCase().includes(term) ||
        c.phone.includes(term)
      );
    }
    if (statusFilter !== 'all') {
      filtered = filtered.filter(c => c.status === statusFilter);
    }
    if (tierFilter !== 'all') {
      filtered = filtered.filter(c => c.tier === tierFilter);
    }
    setFilteredCustomers(filtered);
  }, [searchTerm, customers, statusFilter, tierFilter]);

  // ====== STATS ======
  const stats = {
    total: customers.length,
    active: customers.filter(c => c.status === 'active').length,
    inactive: customers.filter(c => c.status === 'inactive').length,
    blocked: customers.filter(c => c.status === 'blocked').length,
    totalOrders: customers.reduce((sum, c) => sum + c.totalOrders, 0),
    totalSpent: customers.reduce((sum, c) => sum + c.totalSpent, 0),
    loyaltyPoints: customers.reduce((sum, c) => sum + c.loyaltyPoints, 0)
  };

  // ====== ADD CUSTOMER ======
  const handleAddCustomer = () => {
    if (!customerForm.name || !customerForm.email) {
      showToast('Please fill required fields', 'error');
      return;
    }

    setIsAnimating(true);

    const newCustomer = {
      id: Date.now(),
      name: customerForm.name,
      email: customerForm.email,
      phone: customerForm.phone || '',
      joinDate: new Date().toISOString().split('T')[0],
      status: customerForm.status || 'active',
      tier: customerForm.tier || 'Silver',
      loyaltyPoints: 0,
      totalOrders: 0,
      totalSpent: 0,
      addresses: customerForm.addresses || [],
      orderHistory: [],
      reviews: [],
      avgRating: 0,
      notes: customerForm.notes || '',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(customerForm.name)}&background=10b981&color=fff&size=128`
    };

    const updated = [...customers, newCustomer];
    setCustomers(updated);
    setFilteredCustomers(updated);
    localStorage.setItem('customersData', JSON.stringify(updated));
    setShowAddModal(false);
    resetForm();
    setTimeout(() => {
      setIsAnimating(false);
      showToast(`✅ Customer ${newCustomer.name} added!`, 'success');
    }, 300);
  };

  // ====== EDIT CUSTOMER ======
  const handleEditCustomer = (customer) => {
    setSelectedCustomer(customer);
    setCustomerForm({
      name: customer.name || '',
      email: customer.email || '',
      phone: customer.phone || '',
      status: customer.status || 'active',
      tier: customer.tier || 'Silver',
      notes: customer.notes || '',
      addresses: customer.addresses || [{ type: 'Home', address: '', city: '', pincode: '', isDefault: true }]
    });
    setShowEditModal(true);
  };

  const handleUpdateCustomer = () => {
    if (!selectedCustomer || !customerForm.name) {
      showToast('Please fill required fields', 'error');
      return;
    }

    setIsAnimating(true);

    const updated = customers.map(c => {
      if (c.id === selectedCustomer.id) {
        return {
          ...c,
          ...customerForm,
          updatedAt: new Date().toISOString()
        };
      }
      return c;
    });

    setCustomers(updated);
    setFilteredCustomers(updated);
    localStorage.setItem('customersData', JSON.stringify(updated));
    setShowEditModal(false);
    resetForm();
    setSelectedCustomer(null);
    setTimeout(() => {
      setIsAnimating(false);
      showToast(`✅ Customer updated successfully!`, 'success');
    }, 300);
  };

  // ====== DELETE ======
  const handleDeleteCustomer = (id) => {
    if (!window.confirm('Are you sure you want to delete this customer?')) return;
    const updated = customers.filter(c => c.id !== id);
    setCustomers(updated);
    setFilteredCustomers(updated);
    localStorage.setItem('customersData', JSON.stringify(updated));
    setShowDeleteModal(null);
    showToast('🗑️ Customer deleted!', 'info');
  };

  // ====== TOGGLE STATUS ======
  const handleToggleStatus = (id) => {
    const customer = customers.find(c => c.id === id);
    if (!customer) return;
    const statuses = ['active', 'inactive', 'blocked'];
    const currentIndex = statuses.indexOf(customer.status);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];
    const updated = customers.map(c => c.id === id ? { ...c, status: nextStatus } : c);
    setCustomers(updated);
    setFilteredCustomers(updated);
    localStorage.setItem('customersData', JSON.stringify(updated));
    showToast(`✅ Status updated to ${nextStatus}!`, 'success');
  };

  // ====== ADD ADDRESS ======
  const handleAddAddress = () => {
    if (!addressForm.address || !addressForm.city) {
      showToast('Please fill address fields', 'error');
      return;
    }

    const updated = customers.map(c => {
      if (c.id === showAddressModal) {
        const addresses = [...(c.addresses || [])];
        if (addressForm.isDefault) {
          addresses.forEach(a => a.isDefault = false);
        }
        addresses.push({
          ...addressForm,
          id: Date.now()
        });
        return { ...c, addresses };
      }
      return c;
    });

    setCustomers(updated);
    setFilteredCustomers(updated);
    localStorage.setItem('customersData', JSON.stringify(updated));
    setShowAddressModal(null);
    setAddressForm({ type: 'Home', address: '', city: '', pincode: '', isDefault: false });
    showToast('✅ Address added successfully!', 'success');
  };

  // ====== DELETE ADDRESS ======
  const handleDeleteAddress = (customerId, addressId) => {
    if (!window.confirm('Delete this address?')) return;
    const updated = customers.map(c => {
      if (c.id === customerId) {
        const addresses = c.addresses.filter(a => a.id !== addressId);
        if (addresses.length > 0 && !addresses.some(a => a.isDefault)) {
          addresses[0].isDefault = true;
        }
        return { ...c, addresses };
      }
      return c;
    });
    setCustomers(updated);
    setFilteredCustomers(updated);
    localStorage.setItem('customersData', JSON.stringify(updated));
    showToast('🗑️ Address deleted!', 'info');
  };

  // ====== SET DEFAULT ADDRESS ======
  const handleSetDefaultAddress = (customerId, addressId) => {
    const updated = customers.map(c => {
      if (c.id === customerId) {
        const addresses = c.addresses.map(a => ({
          ...a,
          isDefault: a.id === addressId
        }));
        return { ...c, addresses };
      }
      return c;
    });
    setCustomers(updated);
    setFilteredCustomers(updated);
    localStorage.setItem('customersData', JSON.stringify(updated));
    showToast('✅ Default address updated!', 'success');
  };

  // ====== ADD REWARD POINTS ======
  const handleAddRewardPoints = () => {
    if (!rewardForm.points || !rewardForm.reason) {
      showToast('Please fill all fields', 'error');
      return;
    }

    const points = Number(rewardForm.points);
    const updated = customers.map(c => {
      if (c.id === showRewardModal) {
        const newPoints = rewardForm.type === 'add' ? c.loyaltyPoints + points : Math.max(0, c.loyaltyPoints - points);
        return { ...c, loyaltyPoints: newPoints };
      }
      return c;
    });

    setCustomers(updated);
    setFilteredCustomers(updated);
    localStorage.setItem('customersData', JSON.stringify(updated));
    setShowRewardModal(null);
    setRewardForm({ points: '', reason: '', type: 'add' });
    showToast(`✅ ${rewardForm.type === 'add' ? 'Added' : 'Deducted'} ${points} points!`, 'success');
  };

  // ====== BULK ======
  const handleBulkDelete = () => {
    if (!selectedIds.length) return;
    if (window.confirm(`Delete ${selectedIds.length} customers?`)) {
      const updated = customers.filter(c => !selectedIds.includes(c.id));
      setCustomers(updated);
      setFilteredCustomers(updated);
      localStorage.setItem('customersData', JSON.stringify(updated));
      setSelectedIds([]);
      setIsBulkMode(false);
      showToast(`🗑️ ${selectedIds.length} customers deleted!`, 'info');
    }
  };

  const handleBulkStatusUpdate = (status) => {
    if (!selectedIds.length) return;
    const updated = customers.map(c => selectedIds.includes(c.id) ? { ...c, status } : c);
    setCustomers(updated);
    setFilteredCustomers(updated);
    localStorage.setItem('customersData', JSON.stringify(updated));
    setSelectedIds([]);
    showToast(`✅ ${selectedIds.length} customers updated!`, 'success');
  };

  // ====== RESET ======
  const resetForm = () => {
    setCustomerForm({
      name: '',
      email: '',
      phone: '',
      status: 'active',
      tier: 'Silver',
      notes: '',
      addresses: [{ type: 'Home', address: '', city: '', pincode: '', isDefault: true }]
    });
    setSelectedCustomer(null);
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredCustomers.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredCustomers.map(c => c.id));
    }
  };

  const addAddressField = () => {
    setCustomerForm({
      ...customerForm,
      addresses: [...customerForm.addresses, { type: 'Home', address: '', city: '', pincode: '', isDefault: false }]
    });
  };

  const removeAddressField = (index) => {
    const addresses = customerForm.addresses.filter((_, i) => i !== index);
    setCustomerForm({ ...customerForm, addresses });
  };

  const updateAddressField = (index, field, value) => {
    const addresses = [...customerForm.addresses];
    addresses[index][field] = value;
    setCustomerForm({ ...customerForm, addresses });
  };

  if (isLoading) {
    return (
      <div className="space-y-4 sm:space-y-6 mt-12 sm:mt-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div><div className="h-6 sm:h-8 w-32 sm:w-48 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" /></div>
          <div className="h-8 sm:h-10 w-24 sm:w-32 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-4 h-14 sm:h-20 animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-3 sm:p-5 h-52 sm:h-64 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 sm:space-y-6 mt-10 sm:mt-16">
      
      {/* Toasts */}
      <div>
        {toasts.map(toast => (
          <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} />
        ))}
      </div>

      {/* ====== HEADER ====== */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 -mt-10 sm:-mt-15">
        <div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-orange-500">
              Customer Management
            </span>
          </h2>
          <p className="text-[10px] sm:text-sm text-gray-400 flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-gray-400">Manage customer accounts, orders, loyalty & rewards</span>
          </p>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap w-full sm:w-auto">
          <button 
            onClick={() => setIsBulkMode(!isBulkMode)} 
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2"
          >
            <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600" />
            <span className="hidden sm:inline">Bulk</span>
          </button>
          <button 
            onClick={() => setShowAddModal(true)} 
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg hover:from-emerald-700 hover:to-orange-600 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25"
          >
            <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className=" sm:inline">Add Customer</span>
          </button>
        </div>
      </div>

      {/* ====== STATS ====== */}
      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
        {[
          { icon: <Users className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Total', value: stats.total, color: 'emerald' },
          { icon: <UserCheck className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Active', value: stats.active, color: 'emerald' },
          { icon: <UserX className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Inactive', value: stats.inactive, color: 'gray' },
          { icon: <ShoppingBag className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Orders', value: stats.totalOrders, color: 'blue' },
          { icon: <DollarSign className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Spent', value: `₹${(stats.totalSpent / 1000).toFixed(1)}K`, color: 'orange' },
          { icon: <Gift className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Points', value: stats.loyaltyPoints, color: 'purple' }
        ].map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className={`w-6 h-6 sm:w-8 sm:h-8 bg-${stat.color}-100 dark:bg-${stat.color}-900/30 rounded-lg flex items-center justify-center text-${stat.color}-600 dark:text-${stat.color}-400`}>
                {stat.icon}
              </div>
              <span className={`text-[8px] sm:text-xs font-medium text-${stat.color}-500`}>
                <TrendingUpIcon className="w-2 h-2 sm:w-3 sm:h-3 inline" />
              </span>
            </div>
            <div className="mt-1 sm:mt-2">
              <p className="text-sm sm:text-xl font-bold text-gray-800 dark:text-white">{stat.value}</p>
              <p className="text-[8px] sm:text-xs text-gray-400">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ====== BULK ACTIONS ====== */}
      {isBulkMode && selectedIds.length > 0 && (
        <div className="bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-xl p-3 sm:p-4 border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
            <span className="font-medium text-xs sm:text-sm text-gray-700 dark:text-gray-300">{selectedIds.length} selected</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap w-full sm:w-auto">
            <button onClick={() => handleBulkStatusUpdate('active')} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-[10px] sm:text-sm">Activate</button>
            <button onClick={() => handleBulkStatusUpdate('inactive')} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-gray-600 text-white rounded-lg hover:bg-gray-700 text-[10px] sm:text-sm">Deactivate</button>
            <button onClick={() => handleBulkStatusUpdate('blocked')} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-[10px] sm:text-sm">Block</button>
            <button onClick={handleBulkDelete} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-[10px] sm:text-sm">Delete</button>
            <button onClick={() => { setSelectedIds([]); setIsBulkMode(false); }} className="px-2.5 sm:px-4 py-1 sm:py-1.5 border border-gray-200 rounded-lg hover:bg-gray-100 text-[10px] sm:text-sm">Cancel</button>
          </div>
        </div>
      )}

      {/* ====== SEARCH & VIEW ====== */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search customers..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
            className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" 
          />
          {searchTerm && <button onClick={() => setSearchTerm('')} className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 p-0.5 sm:p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"><X className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" /></button>}
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
          >
            <option value="all">Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="blocked">Blocked</option>
          </select>
          <select 
            value={tierFilter} 
            onChange={(e) => setTierFilter(e.target.value)}
            className="px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
          >
            <option value="all">Tiers</option>
            <option value="Silver">Silver</option>
            <option value="Gold">Gold</option>
            <option value="Platinum">Platinum</option>
            <option value="Diamond">Diamond</option>
          </select>
          <button 
            onClick={() => setViewMode('grid')} 
            className={`p-1.5 sm:p-2.5 border border-gray-200 dark:border-gray-700 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/30 dark:to-orange-900/30 border-orange-300 text-orange-600' : 'hover:bg-gray-50 dark:hover:bg-gray-700'}`}
          >
            <Grid className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
          <button 
            onClick={() => setViewMode('list')} 
            className={`p-1.5 sm:p-2.5 border border-gray-200 dark:border-gray-700 rounded-lg transition-all ${viewMode === 'list' ? 'bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/30 dark:to-orange-900/30 border-orange-300 text-orange-600' : 'hover:bg-gray-50 dark:hover:bg-gray-700'}`}
          >
            <List className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {/* ====== GRID VIEW ====== */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {filteredCustomers.length === 0 ? (
            <div className="col-span-full text-center py-8 sm:py-12"><div className="text-3xl sm:text-4xl mb-2">👤</div><p className="text-sm sm:text-base text-gray-400">No customers found</p></div>
          ) : (
            filteredCustomers.map((customer) => (
              <div key={customer.id} className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-300">
                
                {/* Header */}
                <div className="p-3 sm:p-4 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-r from-emerald-50/50 to-orange-50/50 dark:from-emerald-900/10 dark:to-orange-900/10">
                  <div className="flex items-center gap-2 sm:gap-3">
                    {isBulkMode && <input type="checkbox" checked={selectedIds.includes(customer.id)} onChange={() => toggleSelect(customer.id)} className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 flex-shrink-0" onClick={(e) => e.stopPropagation()} />}
                    <img src={customer.avatar} alt={customer.name} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-white shadow-md flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-xs sm:text-sm text-gray-800 dark:text-white truncate">{customer.name}</p>
                      <div className="flex items-center gap-1 mt-0.5 flex-wrap">
                        <CustomerStatusBadge status={customer.status} />
                        <TierBadge tier={customer.tier} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-2 sm:p-3 space-y-1.5 sm:space-y-2 text-xs">
                  <div className="flex items-center gap-1.5 sm:gap-2 text-gray-600 dark:text-gray-400 truncate">
                    <Mail className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500 flex-shrink-0" />
                    <span className="truncate text-[10px] sm:text-xs">{customer.email}</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 text-gray-600 dark:text-gray-400">
                    <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500 flex-shrink-0" />
                    <span className="text-[10px] sm:text-xs truncate">{customer.phone}</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 text-gray-600 dark:text-gray-400">
                    <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500 flex-shrink-0" />
                    <span className="text-[10px] sm:text-xs">Joined: {customer.joinDate}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 sm:gap-3 text-gray-500 flex-wrap">
                    <span className="flex items-center gap-0.5 sm:gap-1 text-[9px] sm:text-xs"><ShoppingBag className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-500" />{customer.totalOrders}</span>
                    <span className="flex items-center gap-0.5 sm:gap-1 text-[9px] sm:text-xs"><DollarSign className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-orange-500" />₹{customer.totalSpent.toLocaleString()}</span>
                    <span className="flex items-center gap-0.5 sm:gap-1 text-[9px] sm:text-xs"><Gift className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-purple-500" />{customer.loyaltyPoints}</span>
                    <span><RatingStars rating={customer.avgRating || 0} size="sm" /></span>
                  </div>

                  {/* Actions */}
                  <div className="pt-1.5 sm:pt-2 border-t border-gray-100 dark:border-gray-700 flex items-center gap-0.5 sm:gap-1">
                    <button 
                      onClick={() => { setSelectedCustomer(customer); setShowViewModal(true); }} 
                      className="flex-1 py-1 text-center text-[8px] sm:text-[10px] bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:hover:bg-emerald-900/40 rounded transition-all font-medium"
                    >
                      <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />View
                    </button>
                    <button 
                      onClick={() => handleEditCustomer(customer)} 
                      className="flex-1 py-1 text-center text-[8px] sm:text-[10px] bg-orange-50 text-orange-600 hover:bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:hover:bg-orange-900/40 rounded transition-all font-medium"
                    >
                      <Edit className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Edit
                    </button>
                    <button 
                      onClick={() => { setShowAddressModal(customer.id); setSelectedCustomer(customer); }} 
                      className="flex-1 py-1 text-center text-[8px] sm:text-[10px] bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:hover:bg-blue-900/40 rounded transition-all font-medium"
                    >
                      <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Address
                    </button>
                    <button 
                      onClick={() => { setShowRewardModal(customer.id); setSelectedCustomer(customer); }} 
                      className="flex-1 py-1 text-center text-[8px] sm:text-[10px] bg-purple-50 text-purple-600 hover:bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400 dark:hover:bg-purple-900/40 rounded transition-all font-medium"
                    >
                      <Gift className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Reward
                    </button>
                    <button 
                      onClick={() => setShowDeleteModal(customer.id)} 
                      className="py-1 px-1.5 sm:px-2 text-center text-[8px] sm:text-[10px] bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 rounded transition-all"
                    >
                      <Trash2 className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* ====== LIST VIEW ====== */
        <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead className="bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 border-b border-gray-200 dark:border-gray-700">
                <tr>
                  {isBulkMode && (
                    <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left w-6 sm:w-8">
                      <input type="checkbox" checked={selectedIds.length === filteredCustomers.length && filteredCustomers.length > 0} onChange={toggleSelectAll} className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                    </th>
                  )}
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Contact</th>
                  <th className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Tier</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Orders</th>
                  <th className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Spent</th>
                  <th className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Points</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Rating</th>
                  <th className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-center text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Quick</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-right text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.length === 0 ? (
                  <tr><td colSpan={isBulkMode ? 11 : 10} className="px-3 sm:px-4 py-6 sm:py-8 text-center text-gray-400 text-xs sm:text-sm">No customers found</td></tr>
                ) : (
                  filteredCustomers.map((customer) => (
                    <tr key={customer.id} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gradient-to-r hover:from-emerald-50/30 hover:to-orange-50/30 dark:hover:from-emerald-900/10 dark:hover:to-orange-900/10 transition-all duration-200">
                      
                      {isBulkMode && (
                        <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                          <input type="checkbox" checked={selectedIds.includes(customer.id)} onChange={() => toggleSelect(customer.id)} className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                        </td>
                      )}
                      
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <img src={customer.avatar} alt={customer.name} className="w-5 h-5 sm:w-6 sm:h-6 rounded-full flex-shrink-0" />
                          <span className="text-[9px] sm:text-[10px] font-medium text-gray-800 dark:text-white truncate max-w-[60px] sm:max-w-[100px]">{customer.name}</span>
                        </div>
                      </td>
                      
                      <td className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2">
                        <p className="text-[8px] sm:text-[10px] text-gray-800 dark:text-white truncate max-w-[80px] sm:max-w-[100px]">{customer.email}</p>
                        <p className="text-[7px] sm:text-[9px] text-gray-400 truncate max-w-[70px] sm:max-w-[80px]">{customer.phone}</p>
                      </td>
                      
                      <td className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2">
                        <TierBadge tier={customer.tier} />
                      </td>
                      
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 text-center font-semibold">{customer.totalOrders}</td>
                      
                      <td className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[10px] font-medium text-emerald-600 dark:text-emerald-400 whitespace-nowrap">₹{customer.totalSpent.toLocaleString()}</td>
                      
                      <td className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 text-center font-semibold">{customer.loyaltyPoints}</td>
                      
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                        <RatingStars rating={customer.avgRating || 0} size="sm" />
                      </td>
                      
                      <td className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2">
                        <CustomerStatusBadge status={customer.status} />
                      </td>
                      
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                        <div className="flex items-center justify-center gap-0.5 sm:gap-1">
                          <button 
                            onClick={() => { setShowAddressModal(customer.id); setSelectedCustomer(customer); }} 
                            className="p-0.5 sm:p-1 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-all group" 
                            title="Manage Addresses"
                          >
                            <MapPin className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-blue-400 group-hover:text-blue-600" />
                          </button>
                          <button 
                            onClick={() => { setShowRewardModal(customer.id); setSelectedCustomer(customer); }} 
                            className="p-0.5 sm:p-1 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded transition-all group" 
                            title="Manage Rewards"
                          >
                            <Gift className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-purple-400 group-hover:text-purple-600" />
                          </button>
                          <button 
                            onClick={() => handleToggleStatus(customer.id)} 
                            className="p-0.5 sm:p-1 hover:bg-gray-50 dark:hover:bg-gray-700 rounded transition-all group" 
                            title="Toggle Status"
                          >
                            <RefreshCw className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-emerald-600" />
                          </button>
                        </div>
                      </td>
                      
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right">
                        <div className="flex items-center justify-end gap-0.5">
                          <button 
                            onClick={() => { setSelectedCustomer(customer); setShowViewModal(true); }} 
                            className="p-0.5 sm:p-1 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded transition-all group" 
                            title="View Details"
                          >
                            <Eye className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-emerald-400 group-hover:text-emerald-600" />
                          </button>
                          <button 
                            onClick={() => handleEditCustomer(customer)} 
                            className="p-0.5 sm:p-1 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded transition-all group" 
                            title="Edit"
                          >
                            <Edit className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-orange-400 group-hover:text-orange-600" />
                          </button>
                          <button 
                            onClick={() => setShowDeleteModal(customer.id)} 
                            className="p-0.5 sm:p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-all group" 
                            title="Delete"
                          >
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
        </div>
      )}

      {/* ====== FOOTER ====== */}
      {filteredCustomers.length > 0 && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-[10px] sm:text-xs text-gray-400 border-t border-gray-100 dark:border-gray-700 pt-3">
          <span className="flex items-center gap-1 sm:gap-2">
            <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-500" />
            Showing <span className="text-emerald-600 font-semibold">{filteredCustomers.length}</span> of <span className="text-orange-500 font-semibold">{customers.length}</span>
          </span>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-0.5 sm:gap-1"><span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-emerald-500 rounded-full animate-pulse" />Active: {customers.filter(c => c.status === 'active').length}</span>
            <span className="flex items-center gap-0.5 sm:gap-1"><span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-purple-500 rounded-full" />Points: {stats.loyaltyPoints}</span>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* ====== MODALS ====== */}
      {/* ============================================================ */}

      {/* ADD CUSTOMER MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-10 sm:mt-30">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[95%] sm:max-w-2xl max-h-[85vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><Plus className="w-3 h-3 sm:w-4 sm:h-4" /></div>
                Add Customer
              </h3>
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Full Name <span className="text-red-500">*</span></label>
                  <input type="text" value={customerForm.name} onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Customer name" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Email <span className="text-red-500">*</span></label>
                  <input type="email" value={customerForm.email} onChange={(e) => setCustomerForm({ ...customerForm, email: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="customer@email.com" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Phone</label>
                  <input type="text" value={customerForm.phone} onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Tier</label>
                  <select value={customerForm.tier} onChange={(e) => setCustomerForm({ ...customerForm, tier: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="Silver">Silver</option>
                    <option value="Gold">Gold</option>
                    <option value="Platinum">Platinum</option>
                    <option value="Diamond">Diamond</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Status</label>
                  <select value={customerForm.status} onChange={(e) => setCustomerForm({ ...customerForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="blocked">Blocked</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={customerForm.notes} onChange={(e) => setCustomerForm({ ...customerForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="1 sm:rows-2" placeholder="Additional notes..." />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-[10px] sm:text-sm">Cancel</button>
              <button onClick={handleAddCustomer} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Add Customer'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT CUSTOMER MODAL */}
      {showEditModal && selectedCustomer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-10 sm:mt-30">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[95%] sm:max-w-2xl max-h-[85vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><Edit className="w-3 h-3 sm:w-4 sm:h-4" /></div>
                <span className="truncate">Edit - {selectedCustomer.name}</span>
              </h3>
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Full Name <span className="text-red-500">*</span></label>
                  <input type="text" value={customerForm.name} onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Email</label>
                  <input type="email" value={customerForm.email} onChange={(e) => setCustomerForm({ ...customerForm, email: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Phone</label>
                  <input type="text" value={customerForm.phone} onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Tier</label>
                  <select value={customerForm.tier} onChange={(e) => setCustomerForm({ ...customerForm, tier: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="Silver">Silver</option>
                    <option value="Gold">Gold</option>
                    <option value="Platinum">Platinum</option>
                    <option value="Diamond">Diamond</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Status</label>
                  <select value={customerForm.status} onChange={(e) => setCustomerForm({ ...customerForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="blocked">Blocked</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={customerForm.notes} onChange={(e) => setCustomerForm({ ...customerForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="1 sm:rows-2" />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-[10px] sm:text-sm">Cancel</button>
              <button onClick={handleUpdateCustomer} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Update'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW CUSTOMER MODAL */}
      {showViewModal && selectedCustomer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-10 sm:mt-30">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[95%] sm:max-w-2xl max-h-[80vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><User className="w-3 h-3 sm:w-4 sm:h-4" /></div>
                <span className="truncate">Profile - {selectedCustomer.name}</span>
              </h3>
              <button onClick={() => setShowViewModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" /></button>
            </div>

            <div className="flex border-b border-gray-100 dark:border-gray-700 px-3 sm:px-4 gap-0.5 sm:gap-1 overflow-x-auto">
              {['details', 'orders', 'addresses', 'reviews'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium transition-all border-b-2 whitespace-nowrap ${activeTab === tab ? 'border-orange-500 text-orange-600 dark:text-orange-400' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              {activeTab === 'details' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-xs sm:text-sm">
                  <div className="space-y-1 sm:space-y-1.5">
                    <div className="flex items-center gap-1.5 sm:gap-2"><User className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" /><span className="text-gray-600 dark:text-gray-300">Name:</span><span className="text-gray-800 dark:text-white font-medium text-xs sm:text-sm truncate">{selectedCustomer.name}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><Mail className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300">Email:</span><span className="text-gray-800 dark:text-white text-[10px] sm:text-xs truncate">{selectedCustomer.email}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" /><span className="text-gray-600 dark:text-gray-300">Phone:</span><span className="text-gray-800 dark:text-white text-xs sm:text-sm">{selectedCustomer.phone}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300">Joined:</span><span className="text-gray-800 dark:text-white text-xs sm:text-sm">{selectedCustomer.joinDate}</span></div>
                  </div>
                  <div className="space-y-1 sm:space-y-1.5">
                    <div className="flex items-center gap-1.5 sm:gap-2"><ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" /><span className="text-gray-600 dark:text-gray-300">Orders:</span><span className="text-gray-800 dark:text-white font-medium text-xs sm:text-sm">{selectedCustomer.totalOrders}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><DollarSign className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300">Spent:</span><span className="text-gray-800 dark:text-white font-medium text-xs sm:text-sm">₹{selectedCustomer.totalSpent.toLocaleString()}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><Gift className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-purple-500" /><span className="text-gray-600 dark:text-gray-300">Points:</span><span className="text-gray-800 dark:text-white font-medium text-xs sm:text-sm">{selectedCustomer.loyaltyPoints}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><Award className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-yellow-500" /><span className="text-gray-600 dark:text-gray-300">Tier:</span><TierBadge tier={selectedCustomer.tier} /></div>
                  </div>
                  <div className="sm:col-span-2 flex flex-wrap items-center gap-1.5 sm:gap-2 mt-1">
                    <p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">Status:</p>
                    <CustomerStatusBadge status={selectedCustomer.status} />
                  </div>
                  {selectedCustomer.notes && (
                    <div className="sm:col-span-2"><p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">Notes:</p><p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/30 p-1.5 sm:p-2 rounded-lg border border-gray-200 dark:border-gray-700">{selectedCustomer.notes}</p></div>
                  )}
                </div>
              )}
              {activeTab === 'orders' && (
                <div>
                  <div className="flex justify-between items-center mb-2 sm:mb-3">
                    <p className="text-[10px] sm:text-xs text-gray-500">Total Orders: {selectedCustomer.totalOrders}</p>
                  </div>
                  {selectedCustomer.orderHistory && selectedCustomer.orderHistory.length > 0 ? (
                    <div className="space-y-1.5 sm:space-y-2">
                      {selectedCustomer.orderHistory.map((order, index) => (
                        <div key={index} className="flex items-center justify-between p-1.5 sm:p-2 bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-lg border border-orange-100 dark:border-orange-800">
                          <div>
                            <p className="text-xs sm:text-sm font-medium text-gray-800 dark:text-white">{order.id}</p>
                            <p className="text-[8px] sm:text-[10px] text-gray-400">{order.date}</p>
                            <p className="text-[8px] sm:text-[10px] text-gray-400">{order.items.length} items</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs sm:text-sm font-semibold text-emerald-600">₹{order.total.toLocaleString()}</p>
                            <span className={`px-1 sm:px-1.5 py-0.5 rounded-full text-[7px] sm:text-[8px] font-medium ${
                              order.status === 'delivered' ? 'bg-emerald-100 text-emerald-700' :
                              order.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                              order.status === 'shipped' ? 'bg-purple-100 text-purple-700' :
                              order.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-gray-400 text-xs sm:text-sm py-3 sm:py-4">No orders yet</p>
                  )}
                </div>
              )}
              {activeTab === 'addresses' && (
                <div>
                  <div className="flex justify-between items-center mb-2 sm:mb-3">
                    <p className="text-[10px] sm:text-xs text-gray-500">Saved Addresses: {selectedCustomer.addresses?.length || 0}</p>
                    <button 
                      onClick={() => { setShowAddressModal(selectedCustomer.id); setShowViewModal(false); }} 
                      className="px-2 sm:px-3 py-1 text-[10px] sm:text-xs bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg hover:from-emerald-700 hover:to-orange-600"
                    >
                      + Add Address
                    </button>
                  </div>
                  {selectedCustomer.addresses && selectedCustomer.addresses.length > 0 ? (
                    <div className="space-y-1.5 sm:space-y-2">
                      {selectedCustomer.addresses.map((address, index) => (
                        <div key={index} className="p-1.5 sm:p-2 bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-lg border border-orange-100 dark:border-orange-800">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 sm:gap-2">
                              <span className="text-xs sm:text-sm font-medium text-gray-800 dark:text-white">{address.type}</span>
                              {address.isDefault && (
                                <span className="text-[7px] sm:text-[8px] bg-emerald-100 text-emerald-700 px-1 sm:px-1.5 py-0.5 rounded-full">Default</span>
                              )}
                            </div>
                            <button 
                              onClick={() => handleDeleteAddress(selectedCustomer.id, address.id)}
                              className="p-0.5 sm:p-1 text-red-400 hover:text-red-600 rounded transition-all"
                            >
                              <X className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            </button>
                          </div>
                          <p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300 truncate">{address.address}</p>
                          <p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">{address.city} - {address.pincode}</p>
                          {!address.isDefault && (
                            <button 
                              onClick={() => handleSetDefaultAddress(selectedCustomer.id, address.id)}
                              className="text-[8px] sm:text-[10px] text-emerald-600 hover:underline mt-0.5 sm:mt-1"
                            >
                              Set as Default
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-gray-400 text-xs sm:text-sm py-3 sm:py-4">No addresses saved</p>
                  )}
                </div>
              )}
              {activeTab === 'reviews' && (
                <div>
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                    <RatingStars rating={selectedCustomer.avgRating || 0} size="md" />
                    <span className="text-xs sm:text-sm font-medium text-gray-800 dark:text-white">{selectedCustomer.avgRating || 0}</span>
                    <span className="text-[10px] sm:text-xs text-gray-400">({selectedCustomer.reviews?.length || 0} reviews)</span>
                  </div>
                  {selectedCustomer.reviews && selectedCustomer.reviews.length > 0 ? (
                    <div className="space-y-1.5 sm:space-y-2">
                      {selectedCustomer.reviews.map((review, index) => (
                        <div key={index} className="p-1.5 sm:p-2 bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-lg border border-orange-100 dark:border-orange-800">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 sm:gap-2">
                              <RatingStars rating={review.rating} size="sm" />
                              <span className="text-xs sm:text-sm font-medium text-gray-800 dark:text-white truncate max-w-[80px] sm:max-w-none">{review.product}</span>
                            </div>
                            <span className="text-[8px] sm:text-[10px] text-gray-400">{review.date}</span>
                          </div>
                          <p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300 mt-0.5">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-gray-400 text-xs sm:text-sm py-3 sm:py-4">No reviews yet</p>
                  )}
                </div>
              )}
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => setShowViewModal(false)} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-[10px] sm:text-sm">Close</button>
              <button onClick={() => { setShowViewModal(false); handleEditCustomer(selectedCustomer); }} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25"><Edit className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 inline mr-0.5 sm:mr-1" />Edit</button>
            </div>
          </div>
        </div>
      )}

      {/* ====== ADDRESS MODAL ====== */}
      {showAddressModal && selectedCustomer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-10 sm:mt-20">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center"><MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Add Address</h3><p className="text-[10px] sm:text-xs text-gray-400">{selectedCustomer.name}</p></div>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Address Type</label>
                <select value={addressForm.type} onChange={(e) => setAddressForm({ ...addressForm, type: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                  <option value="Home">Home</option>
                  <option value="Work">Work</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Address <span className="text-red-500">*</span></label>
                <input type="text" value={addressForm.address} onChange={(e) => setAddressForm({ ...addressForm, address: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Street address" />
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">City <span className="text-red-500">*</span></label>
                <input type="text" value={addressForm.city} onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="City" />
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Pincode</label>
                <input type="text" value={addressForm.pincode} onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Pincode" />
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <input type="checkbox" checked={addressForm.isDefault} onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                <label className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">Set as default address</label>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
              <button onClick={() => { setShowAddressModal(null); setAddressForm({ type: 'Home', address: '', city: '', pincode: '', isDefault: false }); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-[10px] sm:text-sm">Cancel</button>
              <button onClick={handleAddAddress} className="flex-1 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 text-[10px] sm:text-sm">Add Address</button>
            </div>
          </div>
        </div>
      )}

      {/* ====== REWARD POINTS MODAL ====== */}
      {showRewardModal && selectedCustomer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-10 sm:mt-20">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-purple-200 dark:border-purple-800">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center"><Gift className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Manage Rewards</h3><p className="text-[10px] sm:text-xs text-gray-400">{selectedCustomer.name} • {selectedCustomer.loyaltyPoints} points</p></div>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Action</label>
                <select value={rewardForm.type} onChange={(e) => setRewardForm({ ...rewardForm, type: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-purple-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                  <option value="add">Add Points</option>
                  <option value="deduct">Deduct Points</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Points <span className="text-red-500">*</span></label>
                <input type="number" value={rewardForm.points} onChange={(e) => setRewardForm({ ...rewardForm, points: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-purple-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Enter points" min="1" />
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Reason <span className="text-red-500">*</span></label>
                <input type="text" value={rewardForm.reason} onChange={(e) => setRewardForm({ ...rewardForm, reason: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-purple-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Reason for points adjustment" />
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
              <button onClick={() => { setShowRewardModal(null); setRewardForm({ points: '', reason: '', type: 'add' }); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-[10px] sm:text-sm">Cancel</button>
              <button onClick={handleAddRewardPoints} className="flex-1 py-1.5 sm:py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 text-[10px] sm:text-sm">{rewardForm.type === 'add' ? 'Add Points' : 'Deduct Points'}</button>
            </div>
          </div>
        </div>
      )}

      {/* ====== DELETE MODAL ====== */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-red-200 dark:border-red-800">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3"><div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center"><AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Delete Customer</h3><p className="text-[10px] sm:text-xs text-gray-400">This cannot be undone</p></div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Delete customer?</p>
            <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4"><button onClick={() => setShowDeleteModal(null)} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-[10px] sm:text-sm">Cancel</button>
              <button onClick={() => handleDeleteCustomer(showDeleteModal)} className="flex-1 py-1.5 sm:py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 text-[10px] sm:text-sm">Delete</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default CustomerManagement;