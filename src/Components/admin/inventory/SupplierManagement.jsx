// src/Components/admin/inventory/SupplierManagement.jsx

import React, { useState, useEffect } from 'react';
import {
  Plus, Search, Edit, Trash2, Grid, List,
  Truck, Package, DollarSign, Phone, Mail, MapPin,
  Star, CheckCircle, X, ChevronDown, ChevronRight,
  ArrowUp, ArrowDown, Sparkles, Layers, RefreshCw,
  TrendingUp, Loader,
  AlertCircle, Info, User, Building, FileText,
  Package as PackageIcon, ShoppingBag, Wallet,
  Building2, Tag, Eye, TrendingUp as TrendingUpIcon
} from 'lucide-react';

// Import product data from your files
import { products as freshProducts } from '../../data/FreshProductsData';
import { products as kitchenProducts } from '../../data/KitchenEssentialsData';
import { products as spicesProducts } from '../../data/SpicesAndDryFruitsData';
import { products as dairyProducts } from '../../data/DairyProductsAndSnacksData';

// Combine all products for lookup
const allProducts = [...freshProducts, ...kitchenProducts, ...spicesProducts, ...dairyProducts];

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

// ====== STATUS TOGGLE ======
const StatusToggle = ({ status, onToggle }) => {
  const isActive = status === 'active';
  return (
    <button
      onClick={onToggle}
      className={`relative w-7 sm:w-8 h-3.5 sm:h-4 rounded-full transition-all duration-300 flex-shrink-0 ${
        isActive ? 'bg-emerald-500' : 'bg-gray-300 dark:bg-gray-600'
      }`}
    >
      <div className={`absolute top-0.5 w-2.5 sm:w-3 h-2.5 sm:h-3 bg-white rounded-full shadow-md transition-all duration-300 ${
        isActive ? 'left-4 sm:left-5' : 'left-0.5'
      }`} />
    </button>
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

// ====== GENERATE SUPPLIERS FROM PRODUCT DATA ======
const generateSuppliersFromProducts = () => {
  const categoryMap = {};
  allProducts.forEach(product => {
    if (!categoryMap[product.category]) {
      categoryMap[product.category] = [];
    }
    categoryMap[product.category].push(product);
  });

  const suppliers = [];
  const categoryNames = Object.keys(categoryMap);
  const cities = ['Shimla', 'Ludhiana', 'Coimbatore', 'Mumbai', 'Bangalore', 'Chennai', 'Delhi', 'Kolkata'];
  const states = ['Himachal Pradesh', 'Punjab', 'Tamil Nadu', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Delhi', 'West Bengal'];
  
  const supplierNames = {
    'Fruits': ['Fresh Farms', 'Premium Fruits', 'Green Valley Farms', 'Sunrise Orchards'],
    'Vegetables': ['Fresh Harvest', 'Organic Greens', 'Farm Fresh Veggies', 'Green Farms'],
    'Grains': ['Organic Grains', 'Punjab Mills', 'Golden Grain Co.', 'Pure Grains'],
    'Pulses': ['Protein Pulse Co.', 'Healthy Legumes', 'Organic Dal Suppliers'],
    'Spices': ['Spice House', 'Aroma Spices', 'Pure Masala Co.', 'Tamil Spices'],
    'Dairy': ['Dairy Fresh', 'Milk Products Co.', 'Pure Dairy', 'Organic Dairy'],
    'Snacks': ['Healthy Snacks', 'Organic Munchies', 'Pure Snacks Co.'],
    'Dry Fruits': ['Dry Fruits House', 'Premium Nuts', 'Healthy Dry Fruits'],
    'Beverages': ['Fresh Drinks', 'Organic Beverages', 'Pure Juice Co.'],
    'Bakery': ['Fresh Bake', 'Organic Bakery', 'Pure Bread Co.']
  };

  const getSupplierNames = (category) => {
    const cat = category.toLowerCase();
    for (const [key, names] of Object.entries(supplierNames)) {
      if (cat.includes(key.toLowerCase()) || key.toLowerCase().includes(cat)) {
        return names;
      }
    }
    return [`${category} Supplier`, `Premium ${category} Co.`, `Organic ${category}`];
  };

  let supplierId = 1;
  let orderId = 1;
  let paymentId = 1;

  categoryNames.forEach((category, index) => {
    const products = categoryMap[category];
    const city = cities[index % cities.length];
    const state = states[index % states.length];
    const names = getSupplierNames(category);
    
    const numSuppliers = Math.min(names.length, 2);
    for (let s = 0; s < numSuppliers && s < names.length; s++) {
      const name = names[s];
      const totalOrders = Math.floor(Math.random() * 150) + 10;
      const totalAmount = totalOrders * (Math.floor(Math.random() * 3000) + 1000);
      const paidAmount = totalAmount * (Math.random() * 0.8 + 0.1);
      const paymentStatus = paidAmount >= totalAmount ? 'paid' : paidAmount > totalAmount * 0.3 ? 'partial' : 'pending';
      
      const recentOrders = [];
      const numOrders = Math.min(totalOrders, 5);
      for (let o = 0; o < numOrders; o++) {
        const orderDate = new Date();
        orderDate.setDate(orderDate.getDate() - Math.floor(Math.random() * 30));
        const orderAmount = Math.floor(Math.random() * 50000) + 5000;
        const statuses = ['delivered', 'processing', 'shipped', 'pending'];
        recentOrders.push({
          id: `PO-${String(orderId++).padStart(3, '0')}`,
          date: orderDate.toISOString().split('T')[0],
          amount: orderAmount,
          status: statuses[Math.floor(Math.random() * statuses.length)]
        });
      }

      const payments = [];
      const numPayments = Math.min(Math.floor(totalOrders / 3) + 1, 5);
      for (let p = 0; p < numPayments; p++) {
        const paymentDate = new Date();
        paymentDate.setDate(paymentDate.getDate() - Math.floor(Math.random() * 60));
        const methods = ['Bank Transfer', 'Cheque', 'UPI', 'Cash', 'Online'];
        payments.push({
          id: `PAY-${String(paymentId++).padStart(3, '0')}`,
          date: paymentDate.toISOString().split('T')[0],
          amount: Math.floor(Math.random() * 40000) + 5000,
          method: methods[Math.floor(Math.random() * methods.length)],
          status: Math.random() > 0.3 ? 'completed' : 'pending'
        });
      }

      const ratings = [];
      const numRatings = Math.floor(Math.random() * 8) + 1;
      for (let r = 0; r < numRatings; r++) {
        const ratingDate = new Date();
        ratingDate.setDate(ratingDate.getDate() - Math.floor(Math.random() * 90));
        const comments = ['Excellent quality', 'Great products', 'Good service', 'On-time delivery', 'Quality products', 'Reliable supplier'];
        ratings.push({
          user: ['Admin', 'Manager', 'Buyer', 'Inventory'][Math.floor(Math.random() * 4)],
          rating: Math.floor(Math.random() * 2) + 4,
          comment: comments[Math.floor(Math.random() * comments.length)],
          date: ratingDate.toISOString().split('T')[0]
        });
      }

      const avgRating = ratings.length > 0 
        ? Math.round((ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length) * 10) / 10 
        : 0;

      suppliers.push({
        id: supplierId++,
        name: name,
        email: `${name.toLowerCase().replace(/\s/g, '')}@${name.toLowerCase().replace(/\s/g, '')}.com`,
        phone: `+91 ${Math.floor(Math.random() * 90000 + 10000)} ${Math.floor(Math.random() * 90000 + 10000)}`,
        address: `${Math.floor(Math.random() * 1000) + 1}, ${name} Street, ${city}`,
        city: city,
        state: state,
        pincode: `${Math.floor(Math.random() * 900000 + 100000)}`,
        category: category,
        rating: avgRating,
        totalOrders: totalOrders,
        totalAmount: totalAmount,
        paymentStatus: paymentStatus,
        status: Math.random() > 0.15 ? 'active' : 'inactive',
        contactPerson: `Mr. ${['Rajesh', 'Suresh', 'Amit', 'Vikram', 'Kumar', 'Singh'][Math.floor(Math.random() * 6)]} ${name.split(' ')[0]}`,
        contactPhone: `+91 ${Math.floor(Math.random() * 90000 + 10000)} ${Math.floor(Math.random() * 90000 + 10000)}`,
        gst: `${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${Math.floor(Math.random() * 90000 + 10000)}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${Math.floor(Math.random() * 9 + 1)}Z${Math.floor(Math.random() * 9 + 1)}`,
        pan: `${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${Math.floor(Math.random() * 9000 + 1000)}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`,
        notes: `${category} products supplier - ${Math.random() > 0.5 ? 'Premium quality' : 'Bulk supplier'}`,
        recentOrders: recentOrders,
        payments: payments,
        ratings: ratings,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      });
    }
  });

  if (suppliers.length === 0) {
    const fallbackCategories = ['Fruits', 'Vegetables', 'Grains', 'Spices', 'Dairy'];
    fallbackCategories.forEach((cat, idx) => {
      suppliers.push({
        id: supplierId++,
        name: `${cat} Supplier ${idx + 1}`,
        email: `supplier${idx + 1}@example.com`,
        phone: `+91 98765 ${String(43210 + idx).padStart(5, '0')}`,
        address: `Address ${idx + 1}, City`,
        city: ['Shimla', 'Ludhiana', 'Coimbatore', 'Mumbai', 'Delhi'][idx],
        state: ['Himachal Pradesh', 'Punjab', 'Tamil Nadu', 'Maharashtra', 'Delhi'][idx],
        pincode: '171001',
        category: cat,
        rating: 4.5,
        totalOrders: 50,
        totalAmount: 500000,
        paymentStatus: 'paid',
        status: 'active',
        contactPerson: `Contact Person ${idx + 1}`,
        contactPhone: '+91 98765 43210',
        gst: '22ABCDE1234F1Z5',
        pan: 'ABCDE1234F',
        notes: `${cat} supplier`,
        recentOrders: [{ id: 'PO-001', date: '2026-07-18', amount: 45000, status: 'delivered' }],
        payments: [{ id: 'PAY-001', date: '2026-07-16', amount: 45000, method: 'Bank Transfer', status: 'completed' }],
        ratings: [{ user: 'Admin', rating: 5, comment: 'Good quality', date: '2026-07-10' }],
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      });
    });
  }

  return suppliers;
};

const sampleSuppliers = generateSuppliersFromProducts();

// ====== MAIN COMPONENT ======
const SupplierManagement = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [filteredSuppliers, setFilteredSuppliers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeTab, setActiveTab] = useState('details');

  const [supplierForm, setSupplierForm] = useState({
    name: '', email: '', phone: '', address: '', city: '', state: '', pincode: '',
    category: '', contactPerson: '', contactPhone: '', gst: '', pan: '', notes: '', status: 'active'
  });

  const [paymentForm, setPaymentForm] = useState({
    amount: '', method: 'Bank Transfer', date: new Date().toISOString().split('T')[0],
    status: 'pending', description: ''
  });

  const [orderForm, setOrderForm] = useState({
    items: [{ product: '', quantity: 1, price: 0 }],
    date: new Date().toISOString().split('T')[0],
    status: 'pending', notes: ''
  });

  const [ratingForm, setRatingForm] = useState({
    rating: 5, comment: '', date: new Date().toISOString().split('T')[0]
  });

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  useEffect(() => {
    setTimeout(() => { loadSuppliers(); setIsLoading(false); }, 500);
  }, []);

  const loadSuppliers = () => {
    const saved = localStorage.getItem('suppliersData');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data?.length) {
          setSuppliers(data);
          setFilteredSuppliers(data);
          return;
        }
      } catch (e) {}
    }
    setSuppliers(sampleSuppliers);
    setFilteredSuppliers(sampleSuppliers);
    localStorage.setItem('suppliersData', JSON.stringify(sampleSuppliers));
  };

  useEffect(() => {
    let filtered = [...suppliers];
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(term) ||
        s.email.toLowerCase().includes(term) ||
        s.phone.includes(term) ||
        s.category.toLowerCase().includes(term) ||
        s.contactPerson?.toLowerCase().includes(term)
      );
    }
    setFilteredSuppliers(filtered);
  }, [searchTerm, suppliers]);

  const handleAddSupplier = () => {
    if (!supplierForm.name || !supplierForm.email || !supplierForm.phone) {
      showToast('Please fill required fields', 'error');
      return;
    }
    setIsAnimating(true);
    const newSupplier = {
      id: Date.now(),
      ...supplierForm,
      rating: 0, totalOrders: 0, totalAmount: 0, paymentStatus: 'pending',
      recentOrders: [], payments: [], ratings: [],
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };
    const updated = [...suppliers, newSupplier];
    setSuppliers(updated);
    setFilteredSuppliers(updated);
    localStorage.setItem('suppliersData', JSON.stringify(updated));
    setShowAddModal(false);
    resetForm();
    setTimeout(() => {
      setIsAnimating(false);
      showToast(`✅ Supplier added successfully!`, 'success');
    }, 300);
  };

  const handleEditSupplier = (supplier) => {
    setSelectedSupplier(supplier);
    setSupplierForm({
      name: supplier.name || '', email: supplier.email || '', phone: supplier.phone || '',
      address: supplier.address || '', city: supplier.city || '', state: supplier.state || '',
      pincode: supplier.pincode || '', category: supplier.category || '',
      contactPerson: supplier.contactPerson || '', contactPhone: supplier.contactPhone || '',
      gst: supplier.gst || '', pan: supplier.pan || '', notes: supplier.notes || '',
      status: supplier.status || 'active'
    });
    setShowEditModal(true);
  };

  const handleUpdateSupplier = () => {
    if (!selectedSupplier || !supplierForm.name) {
      showToast('Please fill required fields', 'error');
      return;
    }
    setIsAnimating(true);
    const updated = suppliers.map(s =>
      s.id === selectedSupplier.id ? { ...s, ...supplierForm, updatedAt: new Date().toISOString().split('T')[0] } : s
    );
    setSuppliers(updated);
    setFilteredSuppliers(updated);
    localStorage.setItem('suppliersData', JSON.stringify(updated));
    setShowEditModal(false);
    resetForm();
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Supplier updated successfully!', 'success');
    }, 300);
  };

  const handleDeleteSupplier = (id) => {
    const supplier = suppliers.find(s => s.id === id);
    if (!supplier) return;
    if (supplier.totalOrders > 0 && !window.confirm(`⚠️ This supplier has ${supplier.totalOrders} orders. Delete?`)) return;
    if (!window.confirm(`Delete "${supplier.name}"?`)) return;
    const updated = suppliers.filter(s => s.id !== id);
    setSuppliers(updated);
    setFilteredSuppliers(updated);
    localStorage.setItem('suppliersData', JSON.stringify(updated));
    setShowDeleteModal(null);
    showToast('🗑️ Supplier deleted!', 'info');
  };

  const handleToggleStatus = (id) => {
    const supplier = suppliers.find(s => s.id === id);
    if (!supplier) return;
    const newStatus = supplier.status === 'active' ? 'inactive' : 'active';
    const updated = suppliers.map(s => s.id === id ? { ...s, status: newStatus } : s);
    setSuppliers(updated);
    setFilteredSuppliers(updated);
    localStorage.setItem('suppliersData', JSON.stringify(updated));
    showToast(`✅ Status updated to ${newStatus}!`, 'success');
  };

  const handleAddPayment = () => {
    if (!paymentForm.amount) {
      showToast('Please enter amount', 'error');
      return;
    }
    const newPayment = {
      id: `PAY-${Date.now().toString().slice(-6)}`,
      date: paymentForm.date,
      amount: Number(paymentForm.amount),
      method: paymentForm.method,
      status: paymentForm.status,
      description: paymentForm.description || ''
    };
    const updated = suppliers.map(s => {
      if (s.id === selectedSupplier.id) {
        const payments = [...(s.payments || []), newPayment];
        const totalPaid = payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0);
        const paymentStatus = totalPaid >= s.totalAmount ? 'paid' : totalPaid > 0 ? 'partial' : 'pending';
        return { ...s, payments, paymentStatus };
      }
      return s;
    });
    setSuppliers(updated);
    setFilteredSuppliers(updated);
    localStorage.setItem('suppliersData', JSON.stringify(updated));
    setShowPaymentModal(false);
    resetPaymentForm();
    showToast('✅ Payment added!', 'success');
  };

  const handleAddOrder = () => {
    if (!orderForm.items[0].product) {
      showToast('Please add product', 'error');
      return;
    }
    const totalAmount = orderForm.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    const newOrder = {
      id: `PO-${Date.now().toString().slice(-6)}`,
      date: orderForm.date,
      amount: totalAmount,
      status: orderForm.status,
      items: orderForm.items,
      notes: orderForm.notes || ''
    };
    const updated = suppliers.map(s => {
      if (s.id === selectedSupplier.id) {
        const recentOrders = [...(s.recentOrders || []), newOrder];
        const totalOrders = (s.totalOrders || 0) + 1;
        const totalAmountSum = (s.totalAmount || 0) + totalAmount;
        return { ...s, recentOrders, totalOrders, totalAmount: totalAmountSum };
      }
      return s;
    });
    setSuppliers(updated);
    setFilteredSuppliers(updated);
    localStorage.setItem('suppliersData', JSON.stringify(updated));
    setShowOrderModal(false);
    resetOrderForm();
    showToast('✅ Order added!', 'success');
  };

  const handleAddRating = () => {
    if (!ratingForm.rating) {
      showToast('Please select rating', 'error');
      return;
    }
    const newRating = {
      id: Date.now(),
      user: 'Admin',
      rating: ratingForm.rating,
      comment: ratingForm.comment || '',
      date: ratingForm.date
    };
    const updated = suppliers.map(s => {
      if (s.id === selectedSupplier.id) {
        const ratings = [...(s.ratings || []), newRating];
        const avg = ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length;
        return { ...s, ratings, rating: Math.round(avg * 10) / 10 };
      }
      return s;
    });
    setSuppliers(updated);
    setFilteredSuppliers(updated);
    localStorage.setItem('suppliersData', JSON.stringify(updated));
    setShowRatingModal(false);
    resetRatingForm();
    showToast('✅ Rating added!', 'success');
  };

  const handleBulkDelete = () => {
    if (!selectedIds.length) return;
    if (window.confirm(`Delete ${selectedIds.length} suppliers?`)) {
      const updated = suppliers.filter(s => !selectedIds.includes(s.id));
      setSuppliers(updated);
      setFilteredSuppliers(updated);
      localStorage.setItem('suppliersData', JSON.stringify(updated));
      setSelectedIds([]);
      setIsBulkMode(false);
      showToast(`🗑️ ${selectedIds.length} suppliers deleted!`, 'info');
    }
  };

  const handleBulkStatusUpdate = (status) => {
    if (!selectedIds.length) return;
    const updated = suppliers.map(s => selectedIds.includes(s.id) ? { ...s, status } : s);
    setSuppliers(updated);
    setFilteredSuppliers(updated);
    localStorage.setItem('suppliersData', JSON.stringify(updated));
    setSelectedIds([]);
    showToast(`✅ ${selectedIds.length} suppliers updated!`, 'success');
  };

  const resetForm = () => {
    setSupplierForm({
      name: '', email: '', phone: '', address: '', city: '', state: '', pincode: '',
      category: '', contactPerson: '', contactPhone: '', gst: '', pan: '', notes: '', status: 'active'
    });
    setSelectedSupplier(null);
  };

  const resetPaymentForm = () => {
    setPaymentForm({
      amount: '', method: 'Bank Transfer', date: new Date().toISOString().split('T')[0],
      status: 'pending', description: ''
    });
  };

  const resetOrderForm = () => {
    setOrderForm({
      items: [{ product: '', quantity: 1, price: 0 }],
      date: new Date().toISOString().split('T')[0],
      status: 'pending', notes: ''
    });
  };

  const resetRatingForm = () => {
    setRatingForm({ rating: 5, comment: '', date: new Date().toISOString().split('T')[0] });
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredSuppliers.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredSuppliers.map(s => s.id));
    }
  };

  const addOrderItem = () => {
    setOrderForm({ ...orderForm, items: [...orderForm.items, { product: '', quantity: 1, price: 0 }] });
  };

  const removeOrderItem = (index) => {
    setOrderForm({ ...orderForm, items: orderForm.items.filter((_, i) => i !== index) });
  };

  const updateOrderItem = (index, field, value) => {
    const items = [...orderForm.items];
    items[index][field] = value;
    setOrderForm({ ...orderForm, items });
  };

  const stats = {
    total: suppliers.length,
    active: suppliers.filter(s => s.status === 'active').length,
    inactive: suppliers.filter(s => s.status === 'inactive').length,
    totalOrders: suppliers.reduce((sum, s) => sum + (s.totalOrders || 0), 0),
    totalAmount: suppliers.reduce((sum, s) => sum + (s.totalAmount || 0), 0)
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
            <div key={i} className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-3 sm:p-5 h-44 sm:h-56 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 mt-10 sm:mt-16">
      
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
              Supplier Management
            </span>
          </h2>
          <p className="text-[10px] sm:text-sm text-gray-400 flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-gray-400">Manage suppliers, orders, payments & ratings</span>
          </p>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap w-full sm:w-auto">
          <button onClick={() => setIsBulkMode(!isBulkMode)} className="px-2.5 sm:px-4 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2">
            <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600" />
            <span className="hidden sm:inline">Bulk</span>
          </button>
          <button onClick={() => setShowAddModal(true)} className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg hover:from-emerald-700 hover:to-orange-600 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25">
            <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className=" sm:inline">Add Supplier</span>
          </button>
        </div>
      </div>

      {/* ====== STATS ====== */}
      <div className="grid grid-cols-4 sm:grid-cols-4 gap-2 sm:gap-3">
        {[
          { icon: <Truck className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Total', value: stats.total, color: 'emerald' },
          { icon: <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Active', value: stats.active, color: 'emerald' },
          { icon: <PackageIcon className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Orders', value: stats.totalOrders, color: 'orange' },
          { icon: <DollarSign className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Amount', value: `₹${(stats.totalAmount / 1000).toFixed(1)}K`, color: 'orange' }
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
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <button onClick={() => handleBulkStatusUpdate('active')} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-[10px] sm:text-sm">Activate</button>
            <button onClick={() => handleBulkStatusUpdate('inactive')} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 text-[10px] sm:text-sm">Deactivate</button>
            <button onClick={handleBulkDelete} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-[10px] sm:text-sm">Delete</button>
            <button onClick={() => { setSelectedIds([]); setIsBulkMode(false); }} className="px-2.5 sm:px-4 py-1 sm:py-1.5 border border-gray-200 rounded-lg hover:bg-gray-100 text-[10px] sm:text-sm">Cancel</button>
          </div>
        </div>
      )}

      {/* ====== SEARCH & VIEW ====== */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
          <input type="text" placeholder="Search suppliers..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
          {searchTerm && <button onClick={() => setSearchTerm('')} className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 p-0.5 sm:p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"><X className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" /></button>}
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button onClick={() => setViewMode('grid')} className={`p-1.5 sm:p-2.5 border border-gray-200 dark:border-gray-700 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/30 dark:to-orange-900/30 border-orange-300 text-orange-600' : 'hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
            <Grid className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
          <button onClick={() => setViewMode('list')} className={`p-1.5 sm:p-2.5 border border-gray-200 dark:border-gray-700 rounded-lg transition-all ${viewMode === 'list' ? 'bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/30 dark:to-orange-900/30 border-orange-300 text-orange-600' : 'hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
            <List className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {/* ====== GRID VIEW ====== */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {filteredSuppliers.length === 0 ? (
            <div className="col-span-full text-center py-8 sm:py-12"><div className="text-3xl sm:text-4xl mb-2">🔍</div><p className="text-sm sm:text-base text-gray-400">No suppliers found</p></div>
          ) : (
            filteredSuppliers.map((supplier) => {
              const isActive = supplier.status === 'active';
              const totalPaid = (supplier.payments || []).filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0);
              const totalDue = (supplier.totalAmount || 0) - totalPaid;

              return (
                <div key={supplier.id} className={`bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border ${isActive ? 'border-gray-200 dark:border-gray-700' : 'border-gray-200 dark:border-gray-700 opacity-70'} overflow-hidden hover:shadow-md hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-300`}>
                  
                  {/* Header */}
                  <div className="p-2 sm:p-3 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-gradient-to-r from-emerald-50/50 to-orange-50/50 dark:from-emerald-900/10 dark:to-orange-900/10">
                    <div className="flex items-center gap-1.5 sm:gap-2 flex-1 min-w-0">
                      {isBulkMode && <input type="checkbox" checked={selectedIds.includes(supplier.id)} onChange={() => toggleSelect(supplier.id)} className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 flex-shrink-0" onClick={(e) => e.stopPropagation()} />}
                      <div className="w-7 h-7 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-100 to-orange-100 dark:from-emerald-900/30 dark:to-orange-900/30 rounded-lg flex items-center justify-center text-sm sm:text-lg font-bold text-emerald-600 flex-shrink-0">
                        {supplier.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <h3 className={`font-semibold text-xs sm:text-sm text-gray-800 dark:text-white truncate ${!isActive ? 'line-through' : ''}`}>
                          {supplier.name}
                        </h3>
                        <p className="text-[8px] sm:text-[10px] text-orange-500 dark:text-orange-400 truncate">{supplier.category}</p>
                      </div>
                    </div>
                    <StatusToggle status={supplier.status} onToggle={() => handleToggleStatus(supplier.id)} />
                  </div>

                  {/* Body */}
                  <div className="p-2 sm:p-3 space-y-1.5 sm:space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <RatingStars rating={supplier.rating || 0} size="sm" />
                        <span className="text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300">{supplier.rating || 0}</span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2 text-[8px] sm:text-[10px] text-gray-500">
                        <span className="flex items-center gap-0.5"><PackageIcon className="w-2 h-2 sm:w-3 sm:h-3 text-emerald-500" />{supplier.totalOrders || 0}</span>
                        <span className="flex items-center gap-0.5"><DollarSign className="w-2 h-2 sm:w-3 sm:h-3 text-orange-500" />₹{(supplier.totalAmount || 0).toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-[8px] sm:text-[10px] text-gray-400">
                      <Phone className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-500 flex-shrink-0" />
                      <span className="truncate">{supplier.phone}</span>
                    </div>

                    <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                      <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[7px] sm:text-[8px] font-medium ${
                        supplier.paymentStatus === 'paid' ? 'bg-emerald-100 text-emerald-700' :
                        supplier.paymentStatus === 'partial' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {supplier.paymentStatus === 'paid' ? '✅ Paid' : supplier.paymentStatus === 'partial' ? '⚠️ Partial' : '⛔ Pending'}
                      </span>
                      {totalDue > 0 && <span className="text-[8px] sm:text-[10px] font-semibold text-orange-500">Due: ₹{totalDue.toLocaleString()}</span>}
                    </div>

                    {/* Actions */}
                    <div className="pt-1.5 sm:pt-2 border-t border-gray-100 dark:border-gray-700 flex items-center gap-0.5 sm:gap-1">
                      <button onClick={() => { setSelectedSupplier(supplier); setShowViewModal(true); }} className="flex-1 py-1 text-center text-[8px] sm:text-[10px] bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:hover:bg-emerald-900/40 rounded transition-all font-medium">
                        <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />View
                      </button>
                      <button onClick={() => handleEditSupplier(supplier)} className="flex-1 py-1 text-center text-[8px] sm:text-[10px] bg-orange-50 text-orange-600 hover:bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:hover:bg-orange-900/40 rounded transition-all font-medium">
                        <Edit className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Edit
                      </button>
                      <button onClick={() => setShowDeleteModal(supplier)} className="py-1 px-1.5 sm:px-2 text-center text-[8px] sm:text-[10px] bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 rounded transition-all">
                        <Trash2 className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                      </button>
                    </div>

                    {/* Quick Actions */}
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      <button onClick={() => { setSelectedSupplier(supplier); setShowPaymentModal(true); }} className="flex-1 py-0.5 text-center text-[8px] sm:text-[9px] bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:hover:bg-emerald-900/40 rounded transition-all font-medium">
                        <Wallet className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Payment
                      </button>
                      <button onClick={() => { setSelectedSupplier(supplier); setShowOrderModal(true); }} className="flex-1 py-0.5 text-center text-[8px] sm:text-[9px] bg-orange-50 text-orange-600 hover:bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:hover:bg-orange-900/40 rounded transition-all font-medium">
                        <ShoppingBag className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Order
                      </button>
                      <button onClick={() => { setSelectedSupplier(supplier); setShowRatingModal(true); }} className="flex-1 py-0.5 text-center text-[8px] sm:text-[9px] bg-yellow-50 text-yellow-600 hover:bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400 dark:hover:bg-yellow-900/40 rounded transition-all font-medium">
                        <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Rate
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
        /* ====== LIST VIEW ====== */
        <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full stext-xs sm:text-sm">
              <thead className="bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 border-b border-gray-200 dark:border-gray-700">
                <tr>
                  {isBulkMode && (
                    <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left w-6 sm:w-8">
                      <input type="checkbox" checked={selectedIds.length === filteredSuppliers.length && filteredSuppliers.length > 0} onChange={toggleSelectAll} className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                    </th>
                  )}
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Supplier</th>
                  <th className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Contact</th>
                  <th className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Orders</th>
                  <th className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="hidden lg:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Payment</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Rating</th>
                  <th className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-center text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Quick</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-right text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSuppliers.length === 0 ? (
                  <tr><td colSpan={isBulkMode ? 11 : 10} className="px-3 sm:px-4 py-6 sm:py-8 text-center text-gray-400 text-xs sm:text-sm">No suppliers found</td></tr>
                ) : (
                  filteredSuppliers.map((supplier) => (
                    <tr key={supplier.id} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gradient-to-r hover:from-emerald-50/30 hover:to-orange-50/30 dark:hover:from-emerald-900/10 dark:hover:to-orange-900/10 transition-all duration-200">
                      
                      {isBulkMode && (
                        <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                          <input type="checkbox" checked={selectedIds.includes(supplier.id)} onChange={() => toggleSelect(supplier.id)} className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                        </td>
                      )}
                      
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <div className="w-5 h-5 sm:w-7 sm:h-7 bg-gradient-to-br from-emerald-100 to-orange-100 dark:from-emerald-900/30 dark:to-orange-900/30 rounded-lg flex items-center justify-center text-[8px] sm:text-xs font-bold text-emerald-600 flex-shrink-0">
                            {supplier.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-gray-800 dark:text-white text-[10px] sm:text-xs truncate max-w-[60px] sm:max-w-[100px]">{supplier.name}</p>
                            <p className="text-[7px] sm:text-[9px] text-gray-400 truncate max-w-[50px] sm:max-w-[80px]">{supplier.city}</p>
                          </div>
                        </div>
                      </td>
                      
                      <td className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2">
                        <p className="text-[8px] sm:text-[10px] text-gray-800 dark:text-white truncate max-w-[80px] sm:max-w-[100px]">{supplier.phone}</p>
                        <p className="text-[7px] sm:text-[9px] text-gray-400 truncate max-w-[80px] sm:max-w-[100px]">{supplier.email}</p>
                      </td>
                      
                      <td className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-orange-600 dark:text-orange-400 truncate max-w-[60px] sm:max-w-[80px]">{supplier.category}</td>
                      
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 text-center font-semibold">{supplier.totalOrders || 0}</td>
                      
                      <td className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">₹{(supplier.totalAmount || 0).toLocaleString()}</td>
                      
                      <td className="hidden lg:table-cell px-2 sm:px-3 py-1.5 sm:py-2">
                        <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[6px] sm:text-[7px] font-medium whitespace-nowrap ${
                          supplier.paymentStatus === 'paid' ? 'bg-emerald-100 text-emerald-700' :
                          supplier.paymentStatus === 'partial' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {supplier.paymentStatus === 'paid' ? 'Paid' : supplier.paymentStatus === 'partial' ? 'Partial' : 'Pending'}
                        </span>
                      </td>
                      
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                        <RatingStars rating={supplier.rating || 0} size="sm" />
                      </td>
                      
                      <td className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2">
                        <div className="flex items-center gap-1 sm:gap-1.5">
                          <span className={`px-1 sm:px-1.5 py-0.5 rounded-full text-[6px] sm:text-[7px] font-medium ${
                            supplier.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
                          }`}>
                            {supplier.status}
                          </span>
                          <StatusToggle status={supplier.status} onToggle={() => handleToggleStatus(supplier.id)} />
                        </div>
                      </td>
                      
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                        <div className="flex items-center justify-center gap-0.5 sm:gap-1">
                          <button 
                            onClick={() => { setSelectedSupplier(supplier); setShowPaymentModal(true); }}
                            className="p-0.5 sm:p-1 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 rounded transition-all group"
                            title="Add Payment"
                          >
                            <Wallet className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-emerald-500 group-hover:text-emerald-700" />
                          </button>
                          <button 
                            onClick={() => { setSelectedSupplier(supplier); setShowOrderModal(true); }}
                            className="p-0.5 sm:p-1 hover:bg-orange-100 dark:hover:bg-orange-900/30 rounded transition-all group"
                            title="Add Order"
                          >
                            <ShoppingBag className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-orange-500 group-hover:text-orange-700" />
                          </button>
                          <button 
                            onClick={() => { setSelectedSupplier(supplier); setShowRatingModal(true); }}
                            className="p-0.5 sm:p-1 hover:bg-yellow-100 dark:hover:bg-yellow-900/30 rounded transition-all group"
                            title="Add Rating"
                          >
                            <Star className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-yellow-500 group-hover:text-yellow-600" />
                          </button>
                        </div>
                      </td>
                      
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right">
                        <div className="flex items-center justify-end gap-0.5">
                          <button 
                            onClick={() => { setSelectedSupplier(supplier); setShowViewModal(true); }} 
                            className="p-0.5 sm:p-1 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded transition-all group" 
                            title="View Details"
                          >
                            <Eye className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-emerald-400 group-hover:text-emerald-600" />
                          </button>
                          <button 
                            onClick={() => handleEditSupplier(supplier)} 
                            className="p-0.5 sm:p-1 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded transition-all group" 
                            title="Edit"
                          >
                            <Edit className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-orange-400 group-hover:text-orange-600" />
                          </button>
                          <button 
                            onClick={() => setShowDeleteModal(supplier)} 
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
      {filteredSuppliers.length > 0 && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-[10px] sm:text-xs text-gray-400 border-t border-gray-100 dark:border-gray-700 pt-3">
          <span className="flex items-center gap-1 sm:gap-2">
            <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-500" />
            Showing <span className="text-emerald-600 font-semibold">{filteredSuppliers.length}</span> of <span className="text-orange-500 font-semibold">{suppliers.length}</span>
          </span>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-0.5 sm:gap-1"><span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-emerald-500 rounded-full animate-pulse" />Active: {suppliers.filter(s => s.status === 'active').length}</span>
            <span className="flex items-center gap-0.5 sm:gap-1"><span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-orange-500 rounded-full" />Inactive: {suppliers.filter(s => s.status === 'inactive').length}</span>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* ====== MODALS ====== */}
      {/* ============================================================ */}

      {/* ADD/EDIT SUPPLIER MODAL */}
      {(showAddModal || showEditModal) && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-30 sm:mt-30 lg:mt-20">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[90%] sm:max-w-2xl lgLmax-w-3xl  max-h-[70vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm">
                  {showAddModal ? <Plus className="w-3 h-3 sm:w-4 sm:h-4" /> : <Edit className="w-3 h-3 sm:w-4 sm:h-4" />}
                </div>
                {showAddModal ? 'Add Supplier' : 'Edit Supplier'}
              </h3>
              <button onClick={() => { showAddModal ? setShowAddModal(false) : setShowEditModal(false); resetForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Name <span className="text-red-500">*</span></label>
                  <input type="text" value={supplierForm.name} onChange={(e) => setSupplierForm({ ...supplierForm, name: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Supplier name" /></div>
                <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Category</label>
                  <input type="text" value={supplierForm.category} onChange={(e) => setSupplierForm({ ...supplierForm, category: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Category" /></div>
                <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Email <span className="text-red-500">*</span></label>
                  <input type="email" value={supplierForm.email} onChange={(e) => setSupplierForm({ ...supplierForm, email: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="email@domain.com" /></div>
                <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Phone <span className="text-red-500">*</span></label>
                  <input type="text" value={supplierForm.phone} onChange={(e) => setSupplierForm({ ...supplierForm, phone: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="+91 98765 43210" /></div>
                <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Contact Person</label>
                  <input type="text" value={supplierForm.contactPerson} onChange={(e) => setSupplierForm({ ...supplierForm, contactPerson: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Contact person" /></div>
                <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Contact Phone</label>
                  <input type="text" value={supplierForm.contactPhone} onChange={(e) => setSupplierForm({ ...supplierForm, contactPhone: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Contact phone" /></div>
                <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">GST</label>
                  <input type="text" value={supplierForm.gst} onChange={(e) => setSupplierForm({ ...supplierForm, gst: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="GST Number" /></div>
                <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">PAN</label>
                  <input type="text" value={supplierForm.pan} onChange={(e) => setSupplierForm({ ...supplierForm, pan: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="PAN Number" /></div>
                <div className="sm:col-span-2"><label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Address</label>
                  <textarea value={supplierForm.address} onChange={(e) => setSupplierForm({ ...supplierForm, address: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="1 sm:rows-2" placeholder="Address" /></div>
                <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">City</label>
                  <input type="text" value={supplierForm.city} onChange={(e) => setSupplierForm({ ...supplierForm, city: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="City" /></div>
                <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">State</label>
                  <input type="text" value={supplierForm.state} onChange={(e) => setSupplierForm({ ...supplierForm, state: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="State" /></div>
                <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Pincode</label>
                  <input type="text" value={supplierForm.pincode} onChange={(e) => setSupplierForm({ ...supplierForm, pincode: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Pincode" /></div>
                <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Status</label>
                  <select value={supplierForm.status} onChange={(e) => setSupplierForm({ ...supplierForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="active">Active</option><option value="inactive">Inactive</option>
                  </select></div>
                <div className="sm:col-span-2"><label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={supplierForm.notes} onChange={(e) => setSupplierForm({ ...supplierForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="1 sm:rows-2" placeholder="Notes..." /></div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { showAddModal ? setShowAddModal(false) : setShowEditModal(false); resetForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 transition-all text-[10px] sm:text-sm">Cancel</button>
              <button onClick={showAddModal ? handleAddSupplier : handleUpdateSupplier} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : (showAddModal ? 'Add' : 'Update')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW SUPPLIER MODAL */}
      {showViewModal && selectedSupplier && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-10 sm:mt-20">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[95%] sm:max-w-2xl max-h-[85vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><Truck className="w-3 h-3 sm:w-4 sm:h-4" /></div>
                <span className="truncate">Details - {selectedSupplier.name}</span>
              </h3>
              <button onClick={() => setShowViewModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" /></button>
            </div>

            <div className="flex border-b border-gray-100 dark:border-gray-700 px-3 sm:px-4 gap-0.5 sm:gap-1 overflow-x-auto">
              {['details', 'orders', 'payments', 'ratings'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium transition-all border-b-2 whitespace-nowrap ${activeTab === tab ? 'border-orange-500 text-orange-600 dark:text-orange-400' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              {activeTab === 'details' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-xs sm:text-sm">
                  <div className="space-y-1 sm:space-y-1.5">
                    <div className="flex items-center gap-1.5 sm:gap-2"><Building2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" /><span className="text-gray-600 dark:text-gray-300">Name:</span><span className="text-gray-800 dark:text-white font-medium text-xs sm:text-sm truncate">{selectedSupplier.name}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><Tag className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300">Category:</span><span className="text-gray-800 dark:text-white text-xs sm:text-sm">{selectedSupplier.category}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><Mail className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" /><span className="text-gray-600 dark:text-gray-300">Email:</span><span className="text-gray-800 dark:text-white text-[10px] sm:text-xs truncate">{selectedSupplier.email}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300">Phone:</span><span className="text-gray-800 dark:text-white text-xs sm:text-sm">{selectedSupplier.phone}</span></div>
                  </div>
                  <div className="space-y-1 sm:space-y-1.5">
                    <div className="flex items-center gap-1.5 sm:gap-2"><User className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" /><span className="text-gray-600 dark:text-gray-300">Contact:</span><span className="text-gray-800 dark:text-white text-xs sm:text-sm">{selectedSupplier.contactPerson || 'N/A'}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300">City:</span><span className="text-gray-800 dark:text-white text-xs sm:text-sm">{selectedSupplier.city || 'N/A'}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><FileText className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300">GST:</span><span className="text-gray-800 dark:text-white text-[10px] sm:text-xs">{selectedSupplier.gst || 'N/A'}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-yellow-400" /><span className="text-gray-600 dark:text-gray-300">Rating:</span><RatingStars rating={selectedSupplier.rating || 0} size="sm" /><span className="text-gray-500 text-[10px] sm:text-xs">({selectedSupplier.rating || 0})</span></div>
                  </div>
                  <div className="sm:col-span-2 flex flex-wrap items-center gap-1.5 sm:gap-2 mt-1">
                    <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] font-medium ${selectedSupplier.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>{selectedSupplier.status}</span>
                    <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] font-medium ${selectedSupplier.paymentStatus === 'paid' ? 'bg-emerald-100 text-emerald-700' : selectedSupplier.paymentStatus === 'partial' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}`}>{selectedSupplier.paymentStatus}</span>
                  </div>
                  {selectedSupplier.notes && <div className="sm:col-span-2"><p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">Notes:</p><p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 p-1.5 sm:p-2 rounded-lg border border-orange-100">{selectedSupplier.notes}</p></div>}
                </div>
              )}
              {activeTab === 'orders' && (
                <div>
                  <div className="flex justify-between items-center mb-2 sm:mb-3"><p className="text-[10px] sm:text-xs text-gray-500">Total Orders: {selectedSupplier.totalOrders || 0}</p>
                    <button onClick={() => { setShowOrderModal(true); setShowViewModal(false); }} className="px-2 sm:px-3 py-1 text-[10px] sm:text-xs bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg hover:from-emerald-700 hover:to-orange-600">+ New Order</button>
                  </div>
                  {selectedSupplier.recentOrders?.length > 0 ? selectedSupplier.recentOrders.map(order => (
                    <div key={order.id} className="flex items-center justify-between p-1.5 sm:p-2 bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-lg border border-orange-100 mb-1">
                      <div><p className="text-xs sm:text-sm font-medium text-gray-800 dark:text-white">{order.id}</p><p className="text-[8px] sm:text-[10px] text-gray-400">{order.date}</p></div>
                      <div><p className="text-xs sm:text-sm font-semibold text-emerald-600">₹{order.amount.toLocaleString()}</p>
                        <span className={`px-1 sm:px-1.5 py-0.5 rounded-full text-[7px] sm:text-[8px] font-medium ${order.status === 'delivered' ? 'bg-emerald-100 text-emerald-700' : order.status === 'processing' ? 'bg-blue-100 text-blue-700' : order.status === 'shipped' ? 'bg-purple-100 text-purple-700' : 'bg-orange-100 text-orange-700'}`}>{order.status}</span>
                      </div>
                    </div>
                  )) : <p className="text-center text-gray-400 text-xs sm:text-sm py-3 sm:py-4">No orders yet</p>}
                </div>
              )}
              {activeTab === 'payments' && (
                <div>
                  <div className="flex justify-between items-center mb-2 sm:mb-3"><p className="text-[10px] sm:text-xs text-gray-500">Total Paid: ₹{(selectedSupplier.payments || []).filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0).toLocaleString()}</p>
                    <button onClick={() => { setShowPaymentModal(true); setShowViewModal(false); }} className="px-2 sm:px-3 py-1 text-[10px] sm:text-xs bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg hover:from-emerald-700 hover:to-orange-600">+ Add Payment</button>
                  </div>
                  {selectedSupplier.payments?.length > 0 ? selectedSupplier.payments.map(p => (
                    <div key={p.id} className="flex items-center justify-between p-1.5 sm:p-2 bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-lg border border-orange-100 mb-1">
                      <div><p className="text-xs sm:text-sm font-medium text-gray-800 dark:text-white">{p.id}</p><p className="text-[8px] sm:text-[10px] text-gray-400">{p.date} • {p.method}</p></div>
                      <div><p className="text-xs sm:text-sm font-semibold text-emerald-600">₹{p.amount.toLocaleString()}</p>
                        <span className={`px-1 sm:px-1.5 py-0.5 rounded-full text-[7px] sm:text-[8px] font-medium ${p.status === 'completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'}`}>{p.status}</span>
                      </div>
                    </div>
                  )) : <p className="text-center text-gray-400 text-xs sm:text-sm py-3 sm:py-4">No payments yet</p>}
                </div>
              )}
              {activeTab === 'ratings' && (
                <div>
                  <div className="flex justify-between items-center mb-2 sm:mb-3"><div className="flex items-center gap-1.5 sm:gap-2"><RatingStars rating={selectedSupplier.rating || 0} size="md" /><span className="text-base sm:text-lg font-bold text-gray-800 dark:text-white">{selectedSupplier.rating || 0}</span></div>
                    <button onClick={() => { setShowRatingModal(true); setShowViewModal(false); }} className="px-2 sm:px-3 py-1 text-[10px] sm:text-xs bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg hover:from-emerald-700 hover:to-orange-600">+ Add Rating</button>
                  </div>
                  {selectedSupplier.ratings?.length > 0 ? selectedSupplier.ratings.map((r, i) => (
                    <div key={i} className="p-1.5 sm:p-2 bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-lg border border-orange-100 mb-1">
                      <div className="flex items-center justify-between"><div className="flex items-center gap-1.5 sm:gap-2"><RatingStars rating={r.rating} size="sm" /><span className="text-xs sm:text-sm font-medium text-gray-800">{r.user}</span></div><span className="text-[8px] sm:text-[10px] text-gray-400">{r.date}</span></div>
                      {r.comment && <p className="text-[10px] sm:text-xs text-gray-600 mt-0.5">{r.comment}</p>}
                    </div>
                  )) : <p className="text-center text-gray-400 text-xs sm:text-sm py-3 sm:py-4">No ratings yet</p>}
                </div>
              )}
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => setShowViewModal(false)} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-[10px] sm:text-sm">Close</button>
              <button onClick={() => { setShowViewModal(false); handleEditSupplier(selectedSupplier); }} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25"><Edit className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 inline mr-0.5 sm:mr-1" />Edit</button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-red-200">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3"><div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center"><AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Delete Supplier</h3><p className="text-[10px] sm:text-xs text-gray-400">This cannot be undone</p></div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Delete <strong className="text-gray-800">{showDeleteModal.name}</strong>?</p>
            {showDeleteModal.totalOrders > 0 && <p className="text-[10px] sm:text-xs text-orange-500 mt-1">⚠️ Has {showDeleteModal.totalOrders} orders</p>}
            <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4"><button onClick={() => setShowDeleteModal(null)} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-[10px] sm:text-sm">Cancel</button>
              <button onClick={() => handleDeleteSupplier(showDeleteModal.id)} className="flex-1 py-1.5 sm:py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 text-[10px] sm:text-sm">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* PAYMENT MODAL */}
      {showPaymentModal && selectedSupplier && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-10 sm:mt-20">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[95%] sm:max-w-sm max-h-[85vh] flex flex-col overflow-hidden border border-orange-200">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100"><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2"><div className="w-6 h-6 sm:w-7 sm:h-7 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><Wallet className="w-3 h-3 sm:w-3.5 sm:h-3.5" /></div><span className="truncate">Payment - {selectedSupplier.name}</span></h3><button onClick={() => { setShowPaymentModal(false); resetPaymentForm(); }}><X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" /></button></div>
            <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
              <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 mb-0.5">Amount <span className="text-red-500">*</span></label><input type="number" value={paymentForm.amount} onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border rounded-lg focus:outline-none focus:border-orange-400 text-xs sm:text-sm" placeholder="Enter amount" /></div>
              <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 mb-0.5">Method</label><select value={paymentForm.method} onChange={(e) => setPaymentForm({ ...paymentForm, method: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border rounded-lg focus:outline-none focus:border-orange-400 text-xs sm:text-sm"><option>Bank Transfer</option><option>Cheque</option><option>UPI</option><option>Cash</option><option>Online</option></select></div>
              <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 mb-0.5">Date</label><input type="date" value={paymentForm.date} onChange={(e) => setPaymentForm({ ...paymentForm, date: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border rounded-lg focus:outline-none focus:border-orange-400 text-xs sm:text-sm" /></div>
              <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 mb-0.5">Status</label><select value={paymentForm.status} onChange={(e) => setPaymentForm({ ...paymentForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border rounded-lg focus:outline-none focus:border-orange-400 text-xs sm:text-sm"><option value="pending">Pending</option><option value="completed">Completed</option></select></div>
              <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 mb-0.5">Description</label><textarea value={paymentForm.description} onChange={(e) => setPaymentForm({ ...paymentForm, description: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border rounded-lg focus:outline-none focus:border-orange-400 text-xs sm:text-sm resize-none" rows="1 sm:rows-2" placeholder="Description..." /></div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t"><button onClick={() => { setShowPaymentModal(false); resetPaymentForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 rounded-lg font-medium hover:bg-gray-200 text-[10px] sm:text-sm">Cancel</button><button onClick={handleAddPayment} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 text-[10px] sm:text-sm">Add Payment</button></div>
          </div>
        </div>
      )}

      {/* ORDER MODAL */}
      {showOrderModal && selectedSupplier && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-10 sm:mt-20">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[95%] sm:max-w-sm max-h-[85vh] flex flex-col overflow-hidden border border-orange-200">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100"><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2"><div className="w-6 h-6 sm:w-7 sm:h-7 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5" /></div><span className="truncate">Order - {selectedSupplier.name}</span></h3><button onClick={() => { setShowOrderModal(false); resetOrderForm(); }}><X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" /></button></div>
            <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
              <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 mb-0.5">Date</label><input type="date" value={orderForm.date} onChange={(e) => setOrderForm({ ...orderForm, date: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border rounded-lg focus:outline-none focus:border-orange-400 text-xs sm:text-sm" /></div>
              <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 mb-0.5">Status</label><select value={orderForm.status} onChange={(e) => setOrderForm({ ...orderForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border rounded-lg focus:outline-none focus:border-orange-400 text-xs sm:text-sm"><option value="pending">Pending</option><option value="processing">Processing</option><option value="shipped">Shipped</option><option value="delivered">Delivered</option></select></div>
              <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 mb-0.5">Items</label>
                {orderForm.items.map((item, i) => (<div key={i} className="flex items-center gap-0.5 sm:gap-1 mb-0.5 sm:mb-1"><input type="text" value={item.product} onChange={(e) => updateOrderItem(i, 'product', e.target.value)} className="flex-1 px-1.5 sm:px-2 py-1 border rounded-lg text-xs sm:text-sm focus:outline-none focus:border-orange-400" placeholder="Product" /><input type="number" value={item.quantity} onChange={(e) => updateOrderItem(i, 'quantity', Number(e.target.value))} className="w-10 sm:w-12 px-0.5 sm:px-1 py-1 border rounded-lg text-xs sm:text-sm text-center focus:outline-none focus:border-orange-400" min="1" /><input type="number" value={item.price} onChange={(e) => updateOrderItem(i, 'price', Number(e.target.value))} className="w-16 sm:w-20 px-0.5 sm:px-1 py-1 border rounded-lg text-xs sm:text-sm text-center focus:outline-none focus:border-orange-400" placeholder="Price" min="0" />{orderForm.items.length > 1 && <button onClick={() => removeOrderItem(i)} className="p-0.5 sm:p-1 text-red-500"><X className="w-3 h-3 sm:w-3.5 sm:h-3.5" /></button>}</div>))}
                <button onClick={addOrderItem} className="text-[10px] sm:text-xs text-emerald-600 hover:underline">+ Add Item</button>
              </div>
              <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 mb-0.5">Notes</label><textarea value={orderForm.notes} onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border rounded-lg focus:outline-none focus:border-orange-400 text-xs sm:text-sm resize-none" rows="1 sm:rows-2" placeholder="Order notes..." /></div>
              <div className="bg-gradient-to-r from-emerald-50 to-orange-50 p-1.5 sm:p-2 rounded-lg border border-orange-100"><p className="text-[10px] sm:text-xs font-medium text-gray-700">Total: ₹{orderForm.items.reduce((sum, item) => sum + (item.quantity * item.price), 0).toLocaleString()}</p></div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t"><button onClick={() => { setShowOrderModal(false); resetOrderForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 rounded-lg font-medium hover:bg-gray-200 text-[10px] sm:text-sm">Cancel</button><button onClick={handleAddOrder} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 text-[10px] sm:text-sm">Create Order</button></div>
          </div>
        </div>
      )}

      {/* RATING MODAL */}
      {showRatingModal && selectedSupplier && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-10 sm:mt-20">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[95%] sm:max-w-sm max-h-[85vh] flex flex-col overflow-hidden border border-orange-200">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100"><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2"><div className="w-6 h-6 sm:w-7 sm:h-7 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><Star className="w-3 h-3 sm:w-3.5 sm:h-3.5" /></div><span className="truncate">Rate - {selectedSupplier.name}</span></h3><button onClick={() => { setShowRatingModal(false); resetRatingForm(); }}><X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" /></button></div>
            <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
              <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 mb-0.5">Rating <span className="text-red-500">*</span></label>
                <div className="flex items-center gap-0.5 sm:gap-1">{[1,2,3,4,5].map(s => (<button key={s} onClick={() => setRatingForm({ ...ratingForm, rating: s })} className={`p-0.5 sm:p-1 transition-all hover:scale-110 ${s <= ratingForm.rating ? 'text-yellow-400' : 'text-gray-300'}`}><Star className="w-5 h-5 sm:w-6 sm:h-6 fill-current" /></button>))}</div>
              </div>
              <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 mb-0.5">Comment</label><textarea value={ratingForm.comment} onChange={(e) => setRatingForm({ ...ratingForm, comment: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border rounded-lg focus:outline-none focus:border-orange-400 text-xs sm:text-sm resize-none" rows="2 sm:rows-3" placeholder="Your feedback..." /></div>
              <div><label className="block text-[10px] sm:text-xs font-medium text-gray-700 mb-0.5">Date</label><input type="date" value={ratingForm.date} onChange={(e) => setRatingForm({ ...ratingForm, date: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border rounded-lg focus:outline-none focus:border-orange-400 text-xs sm:text-sm" /></div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t"><button onClick={() => { setShowRatingModal(false); resetRatingForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 rounded-lg font-medium hover:bg-gray-200 text-[10px] sm:text-sm">Cancel</button><button onClick={handleAddRating} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 text-[10px] sm:text-sm">Submit Rating</button></div>
          </div>
        </div>
      )}

    </div>
  );
};

export default SupplierManagement;