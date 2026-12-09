// src/Components/admin/inventory/PurchaseManagement.jsx

import React, { useState, useEffect } from 'react';
import {
  Plus, Search, Edit, Trash2, Grid, List,
  ShoppingCart, Package, DollarSign, Truck, CheckCircle,
  X, ChevronDown, ChevronRight, ArrowUp, ArrowDown,
  Sparkles, Layers, RefreshCw, TrendingUp, Loader,
  AlertCircle, Info, User, Calendar, Clock,
  FileText, Printer, Download, Eye, Filter,
  ShoppingBag, Wallet, Building2, Tag, Receipt,
  TrendingUp as TrendingUpIcon, Check, Clock as ClockIcon,
  AlertTriangle, FileCheck, FileX, CreditCard,
  Users, Package as PackageIcon, ClipboardList,
  ClipboardCheck, UserCheck, UserX, Building,
  Mail, Phone, MapPin, Star, CalendarDays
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
    <div className="fixed top-16 right-2 left-2 sm:left-auto sm:right-4 z-[100] max-w-sm mx-auto sm:mx-0 w-full mt-15">
      <div className={`${colors[type]} text-white rounded-xl shadow-2xl p-4 flex items-center gap-3`}>
        <div className="flex-shrink-0">{icons[type]}</div>
        <p className="text-sm font-medium flex-1 break-words">{message}</p>
        <button onClick={onClose} className="hover:bg-white/20 rounded-lg p-1 flex-shrink-0">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// ====== STATUS BADGE ======
const StatusBadge = ({ status }) => {
  const styles = {
    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    approved: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    received: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    returned: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    cancelled: 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400'
  };

  const icons = {
    pending: <Clock className="w-3 h-3" />,
    approved: <Check className="w-3 h-3" />,
    received: <CheckCircle className="w-3 h-3" />,
    returned: <AlertTriangle className="w-3 h-3" />,
    cancelled: <X className="w-3 h-3" />
  };

  return (
    <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] font-medium flex items-center gap-0.5 sm:gap-1 whitespace-nowrap ${styles[status] || styles.pending}`}>
      {icons[status]}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

// ====== PAYMENT STATUS BADGE ======
const PaymentStatusBadge = ({ status }) => {
  const styles = {
    paid: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    partial: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    refunded: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  };

  return (
    <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] font-medium whitespace-nowrap ${styles[status] || styles.pending}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

// ====== MAIN COMPONENT ======
const PurchaseManagement = () => {
  const [purchases, setPurchases] = useState([]);
  const [filteredPurchases, setFilteredPurchases] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [showApproveModal, setShowApproveModal] = useState(null);
  const [showReceiveModal, setShowReceiveModal] = useState(null);
  const [showReturnModal, setShowReturnModal] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(null);
  const [selectedPurchase, setSelectedPurchase] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeTab, setActiveTab] = useState('details');

  // Form states
  const [purchaseForm, setPurchaseForm] = useState({
    supplier: '',
    supplierId: '',
    orderDate: new Date().toISOString().split('T')[0],
    expectedDelivery: '',
    items: [{ product: '', quantity: 1, unit: 'kg', price: 0 }],
    discount: 0,
    notes: '',
    status: 'pending'
  });

  const [paymentForm, setPaymentForm] = useState({
    amount: '',
    method: 'Bank Transfer',
    date: new Date().toISOString().split('T')[0],
    reference: ''
  });

  const [returnForm, setReturnForm] = useState({
    reason: '',
    items: [],
    date: new Date().toISOString().split('T')[0]
  });

  // ====== TOAST FUNCTIONS ======
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  // ====== GENERATE SAMPLE PURCHASES FROM YOUR PRODUCTS ======
  const generateSamplePurchases = () => {
    // Create a map of products by name for easy lookup
    const productMap = {};
    allProducts.forEach(p => {
      productMap[p.name] = p;
    });

    // Get some products from each category
    const freshItems = freshProducts.slice(0, 4);
    const kitchenItems = kitchenProducts.slice(0, 3);
    const spicesItems = spicesProducts.slice(0, 3);
    const dairyItems = dairyProducts.slice(0, 3);

    return [
      {
        id: 1,
        poNumber: 'PO-2026-001',
        supplier: 'Fresh Farms Supplier',
        supplierId: 1,
        orderDate: '2026-07-18',
        expectedDelivery: '2026-07-25',
        actualDelivery: '2026-07-24',
        status: 'received',
        items: freshItems.slice(0, 2).map(p => ({
          product: p.name,
          quantity: 50 + Math.floor(Math.random() * 50),
          unit: p.unit || 'kg',
          price: p.price || 100,
          total: (p.price || 100) * (50 + Math.floor(Math.random() * 50))
        })),
        subtotal: 15000,
        tax: 1500,
        discount: 500,
        total: 16000,
        paid: 16000,
        paymentStatus: 'paid',
        notes: 'Regular monthly order for fresh produce',
        createdBy: 'Admin',
        receivedBy: 'Warehouse Manager',
        createdAt: '2026-07-18T10:30:00'
      },
      {
        id: 2,
        poNumber: 'PO-2026-002',
        supplier: 'Kitchen Essentials Supplier',
        supplierId: 2,
        orderDate: '2026-07-17',
        expectedDelivery: '2026-07-24',
        actualDelivery: null,
        status: 'approved',
        items: kitchenItems.slice(0, 2).map(p => ({
          product: p.name,
          quantity: 20 + Math.floor(Math.random() * 30),
          unit: p.unit || 'kg',
          price: p.price || 150,
          total: (p.price || 150) * (20 + Math.floor(Math.random() * 30))
        })),
        subtotal: 21000,
        tax: 2100,
        discount: 1000,
        total: 22100,
        paid: 0,
        paymentStatus: 'pending',
        notes: 'Bulk order for kitchen essentials',
        createdBy: 'Admin',
        receivedBy: null,
        createdAt: '2026-07-17T14:20:00'
      },
      {
        id: 3,
        poNumber: 'PO-2026-003',
        supplier: 'Spices & Dry Fruits Supplier',
        supplierId: 3,
        orderDate: '2026-07-16',
        expectedDelivery: '2026-07-23',
        actualDelivery: null,
        status: 'pending',
        items: spicesItems.slice(0, 2).map(p => ({
          product: p.name,
          quantity: 10 + Math.floor(Math.random() * 20),
          unit: p.unit || 'kg',
          price: p.price || 200,
          total: (p.price || 200) * (10 + Math.floor(Math.random() * 20))
        })),
        subtotal: 14500,
        tax: 1450,
        discount: 0,
        total: 15950,
        paid: 0,
        paymentStatus: 'pending',
        notes: 'New supplier trial order for spices',
        createdBy: 'Admin',
        receivedBy: null,
        createdAt: '2026-07-16T09:15:00'
      },
      {
        id: 4,
        poNumber: 'PO-2026-004',
        supplier: 'Dairy Products Supplier',
        supplierId: 4,
        orderDate: '2026-07-15',
        expectedDelivery: '2026-07-22',
        actualDelivery: null,
        status: 'approved',
        items: dairyItems.slice(0, 2).map(p => ({
          product: p.name,
          quantity: 15 + Math.floor(Math.random() * 25),
          unit: p.unit || 'litre',
          price: p.price || 80,
          total: (p.price || 80) * (15 + Math.floor(Math.random() * 25))
        })),
        subtotal: 18000,
        tax: 1800,
        discount: 200,
        total: 19600,
        paid: 0,
        paymentStatus: 'pending',
        notes: 'Regular dairy products order',
        createdBy: 'Admin',
        receivedBy: null,
        createdAt: '2026-07-15T11:00:00'
      },
      {
        id: 5,
        poNumber: 'PO-2026-005',
        supplier: 'Fresh Farms Supplier',
        supplierId: 1,
        orderDate: '2026-07-14',
        expectedDelivery: '2026-07-21',
        actualDelivery: '2026-07-20',
        status: 'received',
        items: freshItems.slice(2, 4).map(p => ({
          product: p.name,
          quantity: 30 + Math.floor(Math.random() * 40),
          unit: p.unit || 'kg',
          price: p.price || 120,
          total: (p.price || 120) * (30 + Math.floor(Math.random() * 40))
        })),
        subtotal: 25000,
        tax: 2500,
        discount: 1500,
        total: 26000,
        paid: 26000,
        paymentStatus: 'paid',
        notes: 'Additional fresh produce order',
        createdBy: 'Admin',
        receivedBy: 'Warehouse Manager',
        createdAt: '2026-07-14T09:30:00'
      },
      {
        id: 6,
        poNumber: 'PO-2026-006',
        supplier: 'Spices & Dry Fruits Supplier',
        supplierId: 3,
        orderDate: '2026-07-13',
        expectedDelivery: '2026-07-20',
        actualDelivery: null,
        status: 'cancelled',
        items: spicesItems.slice(2).map(p => ({
          product: p.name,
          quantity: 5 + Math.floor(Math.random() * 10),
          unit: p.unit || 'kg',
          price: p.price || 250,
          total: (p.price || 250) * (5 + Math.floor(Math.random() * 10))
        })),
        subtotal: 8000,
        tax: 800,
        discount: 0,
        total: 8800,
        paid: 0,
        paymentStatus: 'pending',
        notes: 'Cancelled due to supplier issues',
        createdBy: 'Admin',
        receivedBy: null,
        createdAt: '2026-07-13T16:45:00'
      }
    ];
  };

  // Use generated sample purchases
  const samplePurchases = generateSamplePurchases();

  // ====== LOAD ======
  useEffect(() => {
    setTimeout(() => { loadPurchases(); setIsLoading(false); }, 500);
  }, []);

  const loadPurchases = () => {
    const saved = localStorage.getItem('purchasesData');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data?.length) {
          setPurchases(data);
          setFilteredPurchases(data);
          return;
        }
      } catch (e) {}
    }
    setPurchases(samplePurchases);
    setFilteredPurchases(samplePurchases);
    localStorage.setItem('purchasesData', JSON.stringify(samplePurchases));
  };

  useEffect(() => {
    let filtered = [...purchases];
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(p =>
        p.poNumber.toLowerCase().includes(term) ||
        p.supplier.toLowerCase().includes(term) ||
        p.items.some(item => item.product.toLowerCase().includes(term))
      );
    }
    setFilteredPurchases(filtered);
  }, [searchTerm, purchases]);

  // ====== STATS ======
  const stats = {
    total: purchases.length,
    pending: purchases.filter(p => p.status === 'pending').length,
    approved: purchases.filter(p => p.status === 'approved').length,
    received: purchases.filter(p => p.status === 'received').length,
    returned: purchases.filter(p => p.status === 'returned').length,
    cancelled: purchases.filter(p => p.status === 'cancelled').length,
    totalAmount: purchases.reduce((sum, p) => sum + p.total, 0)
  };

  // ====== ADD PURCHASE ======
  const handleAddPurchase = () => {
    if (!purchaseForm.supplier || purchaseForm.items.length === 0 || !purchaseForm.items[0].product) {
      showToast('Please fill required fields', 'error');
      return;
    }

    setIsAnimating(true);

    const items = purchaseForm.items.map(item => ({
      ...item,
      total: item.quantity * item.price
    }));

    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax - Number(purchaseForm.discount || 0);

    const newPurchase = {
      id: Date.now(),
      poNumber: `PO-2026-${String(purchases.length + 1).padStart(3, '0')}`,
      supplier: purchaseForm.supplier,
      supplierId: purchaseForm.supplierId || 0,
      orderDate: purchaseForm.orderDate,
      expectedDelivery: purchaseForm.expectedDelivery || '',
      actualDelivery: null,
      status: purchaseForm.status || 'pending',
      items: items,
      subtotal: subtotal,
      tax: tax,
      discount: Number(purchaseForm.discount || 0),
      total: total,
      paid: 0,
      paymentStatus: 'pending',
      notes: purchaseForm.notes || '',
      createdBy: 'Admin',
      receivedBy: null,
      createdAt: new Date().toISOString()
    };

    const updated = [...purchases, newPurchase];
    setPurchases(updated);
    setFilteredPurchases(updated);
    localStorage.setItem('purchasesData', JSON.stringify(updated));
    setShowAddModal(false);
    resetForm();
    setTimeout(() => {
      setIsAnimating(false);
      showToast(`✅ Purchase Order ${newPurchase.poNumber} created!`, 'success');
    }, 300);
  };

  // ====== EDIT PURCHASE ======
  const handleEditPurchase = (purchase) => {
    setSelectedPurchase(purchase);
    setPurchaseForm({
      supplier: purchase.supplier || '',
      supplierId: purchase.supplierId || '',
      orderDate: purchase.orderDate || '',
      expectedDelivery: purchase.expectedDelivery || '',
      items: purchase.items.map(item => ({ 
        product: item.product || '',
        quantity: item.quantity || 1,
        unit: item.unit || 'kg',
        price: item.price || 0,
        total: item.total || 0
      })),
      discount: purchase.discount || 0,
      notes: purchase.notes || '',
      status: purchase.status || 'pending'
    });
    setShowEditModal(true);
  };

  const handleUpdatePurchase = () => {
    if (!selectedPurchase || !purchaseForm.supplier) {
      showToast('Please fill required fields', 'error');
      return;
    }

    setIsAnimating(true);

    const items = purchaseForm.items.map(item => ({
      ...item,
      total: item.quantity * item.price
    }));

    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax - Number(purchaseForm.discount || 0);

    const updated = purchases.map(p => {
      if (p.id === selectedPurchase.id) {
        return {
          ...p,
          supplier: purchaseForm.supplier,
          supplierId: purchaseForm.supplierId,
          orderDate: purchaseForm.orderDate,
          expectedDelivery: purchaseForm.expectedDelivery,
          items: items,
          subtotal: subtotal,
          tax: tax,
          discount: Number(purchaseForm.discount || 0),
          total: total,
          notes: purchaseForm.notes || '',
          status: purchaseForm.status || p.status,
          updatedAt: new Date().toISOString()
        };
      }
      return p;
    });

    setPurchases(updated);
    setFilteredPurchases(updated);
    localStorage.setItem('purchasesData', JSON.stringify(updated));
    setShowEditModal(false);
    resetForm();
    setSelectedPurchase(null);
    setTimeout(() => {
      setIsAnimating(false);
      showToast(`✅ Purchase Order updated successfully!`, 'success');
    }, 300);
  };

  // ====== DELETE ======
  const handleDeletePurchase = (id) => {
    if (!window.confirm('Are you sure you want to delete this purchase order?')) return;
    const updated = purchases.filter(p => p.id !== id);
    setPurchases(updated);
    setFilteredPurchases(updated);
    localStorage.setItem('purchasesData', JSON.stringify(updated));
    setShowDeleteModal(null);
    showToast('🗑️ Purchase Order deleted!', 'info');
  };

  // ====== APPROVE ======
  const handleApprovePurchase = (id) => {
    const updated = purchases.map(p => {
      if (p.id === id) {
        return { ...p, status: 'approved' };
      }
      return p;
    });
    setPurchases(updated);
    setFilteredPurchases(updated);
    localStorage.setItem('purchasesData', JSON.stringify(updated));
    setShowApproveModal(null);
    showToast('✅ Purchase Order approved!', 'success');
  };

  // ====== RECEIVE ======
  const handleReceivePurchase = (id) => {
    const today = new Date().toISOString().split('T')[0];
    const updated = purchases.map(p => {
      if (p.id === id) {
        return {
          ...p,
          status: 'received',
          actualDelivery: today,
          receivedBy: 'Admin'
        };
      }
      return p;
    });
    setPurchases(updated);
    setFilteredPurchases(updated);
    localStorage.setItem('purchasesData', JSON.stringify(updated));
    setShowReceiveModal(null);
    showToast('✅ Inventory received successfully!', 'success');
  };

  // ====== RETURN ======
  const handleReturnPurchase = (id) => {
    if (!returnForm.reason) {
      showToast('Please provide return reason', 'error');
      return;
    }

    const updated = purchases.map(p => {
      if (p.id === id) {
        return {
          ...p,
          status: 'returned',
          returnReason: returnForm.reason,
          returnDate: returnForm.date,
          returnedItems: returnForm.items.length > 0 ? returnForm.items : p.items.map(item => ({ ...item }))
        };
      }
      return p;
    });

    setPurchases(updated);
    setFilteredPurchases(updated);
    localStorage.setItem('purchasesData', JSON.stringify(updated));
    setShowReturnModal(null);
    setReturnForm({ reason: '', items: [], date: new Date().toISOString().split('T')[0] });
    showToast('🔄 Purchase Order returned!', 'info');
  };

  // ====== PAYMENT ======
  const handleAddPayment = () => {
    if (!paymentForm.amount) {
      showToast('Please enter amount', 'error');
      return;
    }

    const amount = Number(paymentForm.amount);
    const updated = purchases.map(p => {
      if (p.id === showPaymentModal) {
        const paid = (p.paid || 0) + amount;
        const paymentStatus = paid >= p.total ? 'paid' : paid > 0 ? 'partial' : 'pending';
        return {
          ...p,
          paid: paid,
          paymentStatus: paymentStatus,
          paymentDetails: {
            amount: amount,
            method: paymentForm.method,
            date: paymentForm.date,
            reference: paymentForm.reference || '',
            timestamp: new Date().toISOString()
          }
        };
      }
      return p;
    });

    setPurchases(updated);
    setFilteredPurchases(updated);
    localStorage.setItem('purchasesData', JSON.stringify(updated));
    setShowPaymentModal(null);
    resetPaymentForm();
    showToast('✅ Payment recorded successfully!', 'success');
  };

  // ====== BULK ======
  const handleBulkDelete = () => {
    if (!selectedIds.length) return;
    if (window.confirm(`Delete ${selectedIds.length} purchase orders?`)) {
      const updated = purchases.filter(p => !selectedIds.includes(p.id));
      setPurchases(updated);
      setFilteredPurchases(updated);
      localStorage.setItem('purchasesData', JSON.stringify(updated));
      setSelectedIds([]);
      setIsBulkMode(false);
      showToast(`🗑️ ${selectedIds.length} orders deleted!`, 'info');
    }
  };

  const handleBulkStatusUpdate = (status) => {
    if (!selectedIds.length) return;
    const updated = purchases.map(p => selectedIds.includes(p.id) ? { ...p, status } : p);
    setPurchases(updated);
    setFilteredPurchases(updated);
    localStorage.setItem('purchasesData', JSON.stringify(updated));
    setSelectedIds([]);
    showToast(`✅ ${selectedIds.length} orders updated!`, 'success');
  };

  // ====== RESET ======
  const resetForm = () => {
    setPurchaseForm({
      supplier: '',
      supplierId: '',
      orderDate: new Date().toISOString().split('T')[0],
      expectedDelivery: '',
      items: [{ product: '', quantity: 1, unit: 'kg', price: 0 }],
      discount: 0,
      notes: '',
      status: 'pending'
    });
    setSelectedPurchase(null);
  };

  const resetPaymentForm = () => {
    setPaymentForm({
      amount: '',
      method: 'Bank Transfer',
      date: new Date().toISOString().split('T')[0],
      reference: ''
    });
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredPurchases.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredPurchases.map(p => p.id));
    }
  };

  const addItem = () => {
    setPurchaseForm({
      ...purchaseForm,
      items: [...purchaseForm.items, { product: '', quantity: 1, unit: 'kg', price: 0 }]
    });
  };

  const removeItem = (index) => {
    const items = purchaseForm.items.filter((_, i) => i !== index);
    setPurchaseForm({ ...purchaseForm, items });
  };

  const updateItem = (index, field, value) => {
    const items = [...purchaseForm.items];
    items[index][field] = value;
    setPurchaseForm({ ...purchaseForm, items });
  };

  // Calculate totals
  const calculateTotals = (items, discount) => {
    const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax - Number(discount || 0);
    return { subtotal, tax, total };
  };

  if (isLoading) {
    return (
      <div className="space-y-6 mt-16 px-2 sm:px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div><div className="h-8 w-40 sm:w-48 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" /></div>
          <div className="h-10 w-full sm:w-32 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-3 sm:p-4 h-16 sm:h-20 animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-5 h-48 sm:h-56 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  // ====== MAIN RENDER ======
  return (
    <div className="space-y-4 sm:space-y-6 mt-14 sm:mt-16 px-2 sm:px-4 pb-20 sm:pb-0">
      
      {/* Toasts */}
      <div>
        {toasts.map(toast => (
          <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} />
        ))}
      </div>

      {/* ====== HEADER ====== */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 -mt-2 sm:-mt-15">
        <div className="w-full sm:w-auto">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-orange-500">
              Purchase Management
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 flex items-center gap-2 mt-0.5 sm:mt-1">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-gray-400 truncate">Manage purchase orders, inventory & payments</span>
          </p>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 ">
          <button 
            onClick={() => setIsBulkMode(!isBulkMode)} 
            className="px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 whitespace-nowrap"
          >
            <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600" />
            <span className="hidden xs:inline">Bulk</span>
          </button>
          <button 
            onClick={() => setShowAddModal(true)} 
            className="px-3 sm:px-4 py-1.5  sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg hover:from-emerald-700 hover:to-orange-600 transition-all flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm shadow-lg shadow-emerald-500/25 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className=" xs:inline">Create PO</span>
          
          </button>
        </div>
      </div>

      {/* ====== STATS ====== */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
        {[
          { icon: <ClipboardList className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Total', value: stats.total, color: 'emerald' },
          { icon: <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Pending', value: stats.pending, color: 'yellow' },
          { icon: <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Approved', value: stats.approved, color: 'blue' },
          { icon: <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Received', value: stats.received, color: 'emerald' },
          { icon: <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Returned', value: stats.returned, color: 'red' },
          { icon: <DollarSign className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Amount', value: `₹${(stats.totalAmount / 1000).toFixed(1)}K`, color: 'orange' }
        ].map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-2.5 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className={`w-5 h-5 sm:w-8 sm:h-8 bg-${stat.color}-100 dark:bg-${stat.color}-900/30 rounded-lg flex items-center justify-center text-${stat.color}-600 dark:text-${stat.color}-400`}>
                {stat.icon}
              </div>
              <span className={`text-[8px] sm:text-xs font-medium text-${stat.color}-500`}>
                <TrendingUpIcon className="w-2 h-2 sm:w-3 sm:h-3 inline" />
              </span>
            </div>
            <div className="mt-1 sm:mt-2">
              <p className="text-xs sm:text-xl font-bold text-gray-800 dark:text-white">{stat.value}</p>
              <p className="text-[8px] sm:text-xs text-gray-400 truncate">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ====== BULK ACTIONS ====== */}
      {isBulkMode && selectedIds.length > 0 && (
        <div className="bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-xl p-3 sm:p-4 border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 flex-shrink-0" />
            <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{selectedIds.length} selected</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
            <button onClick={() => handleBulkStatusUpdate('approved')} className="px-2 sm:px-4 py-1 sm:py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-[10px] sm:text-sm flex-1 sm:flex-none whitespace-nowrap">✅ Approve</button>
            <button onClick={() => handleBulkStatusUpdate('received')} className="px-2 sm:px-4 py-1 sm:py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-[10px] sm:text-sm flex-1 sm:flex-none whitespace-nowrap">📦 Receive</button>
            <button onClick={() => handleBulkStatusUpdate('cancelled')} className="px-2 sm:px-4 py-1 sm:py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-[10px] sm:text-sm flex-1 sm:flex-none whitespace-nowrap">⛔ Cancel</button>
            <button onClick={handleBulkDelete} className="px-2 sm:px-4 py-1 sm:py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-[10px] sm:text-sm flex-1 sm:flex-none whitespace-nowrap">🗑️ Delete</button>
            <button onClick={() => { setSelectedIds([]); setIsBulkMode(false); }} className="px-2 sm:px-4 py-1 sm:py-1.5 border border-gray-200 rounded-lg hover:bg-gray-100 text-[10px] sm:text-sm flex-1 sm:flex-none whitespace-nowrap">Cancel</button>
          </div>
        </div>
      )}

      {/* ====== SEARCH & VIEW ====== */}
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search PO, supplier, product..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
            className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-2.5 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" 
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')} 
              className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
            >
              <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 self-end sm:self-auto">
          <button 
            onClick={() => setViewMode('grid')} 
            className={`p-2 sm:p-2.5 border border-gray-200 dark:border-gray-700 rounded-lg transition-all ${
              viewMode === 'grid' ? 'bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/30 dark:to-orange-900/30 border-orange-300 text-orange-600' : 'hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <Grid className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button 
            onClick={() => setViewMode('list')} 
            className={`p-2 sm:p-2.5 border border-gray-200 dark:border-gray-700 rounded-lg transition-all ${
              viewMode === 'list' ? 'bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/30 dark:to-orange-900/30 border-orange-300 text-orange-600' : 'hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <List className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {/* ====== GRID VIEW ====== */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {filteredPurchases.length === 0 ? (
            <div className="col-span-full text-center py-8 sm:py-12">
              <div className="text-3xl sm:text-4xl mb-2">📦</div>
              <p className="text-gray-400 text-sm sm:text-base">No purchase orders found</p>
            </div>
          ) : (
            filteredPurchases.map((purchase) => (
              <div key={purchase.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-300">
                
                {/* Header */}
                <div className="p-2.5 sm:p-3 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-gradient-to-r from-emerald-50/50 to-orange-50/50 dark:from-emerald-900/10 dark:to-orange-900/10">
                  <div className="flex items-center gap-1.5 sm:gap-2 flex-1 min-w-0">
                    {isBulkMode && (
                      <input 
                        type="checkbox" 
                        checked={selectedIds.includes(purchase.id)} 
                        onChange={() => toggleSelect(purchase.id)} 
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 flex-shrink-0" 
                        onClick={(e) => e.stopPropagation()} 
                      />
                    )}
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center text-emerald-600 flex-shrink-0">
                      <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-[11px] sm:text-sm text-gray-800 dark:text-white truncate">{purchase.poNumber}</p>
                      <p className="text-[8px] sm:text-[10px] text-gray-400 truncate">{purchase.supplier}</p>
                    </div>
                  </div>
                  <StatusBadge status={purchase.status} />
                </div>

                {/* Body */}
                <div className="p-2.5 sm:p-3 space-y-1.5 sm:space-y-2 text-[10px] sm:text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Items:</span>
                    <span className="font-medium text-gray-800 dark:text-white">{purchase.items.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Total:</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">₹{purchase.total.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Payment:</span>
                    <PaymentStatusBadge status={purchase.paymentStatus} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Date:</span>
                    <span className="text-gray-600 dark:text-gray-300 text-[10px]">{purchase.orderDate}</span>
                  </div>

                  {/* Actions */}
                  <div className="pt-1.5 sm:pt-2 border-t border-gray-100 dark:border-gray-700 flex items-center gap-0.5 sm:gap-1">
                    <button 
                      onClick={() => { setSelectedPurchase(purchase); setShowViewModal(true); }} 
                      className="flex-1 py-0.5 sm:py-1 text-center text-[8px] sm:text-[10px] bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:hover:bg-emerald-900/40 rounded transition-all font-medium"
                    >
                      <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />View
                    </button>
                    
                    {purchase.status === 'pending' && (
                      <button 
                        onClick={() => setShowApproveModal(purchase.id)} 
                        className="flex-1 py-0.5 sm:py-1 text-center text-[8px] sm:text-[10px] bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:hover:bg-blue-900/40 rounded transition-all font-medium"
                      >
                        <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Approve
                      </button>
                    )}
                    
                    {purchase.status === 'approved' && (
                      <button 
                        onClick={() => setShowReceiveModal(purchase.id)} 
                        className="flex-1 py-0.5 sm:py-1 text-center text-[8px] sm:text-[10px] bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:hover:bg-emerald-900/40 rounded transition-all font-medium"
                      >
                        <CheckCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Receive
                      </button>
                    )}
                    
                    {purchase.status === 'received' && (
                      <button 
                        onClick={() => { setShowReturnModal(purchase.id); setSelectedPurchase(purchase); }} 
                        className="flex-1 py-0.5 sm:py-1 text-center text-[8px] sm:text-[10px] bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 rounded transition-all font-medium"
                      >
                        <AlertTriangle className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Return
                      </button>
                    )}
                    
                    <button 
                      onClick={() => { setShowPaymentModal(purchase.id); setSelectedPurchase(purchase); }} 
                      className="flex-1 py-0.5 sm:py-1 text-center text-[8px] sm:text-[10px] bg-orange-50 text-orange-600 hover:bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:hover:bg-orange-900/40 rounded transition-all font-medium"
                    >
                      <DollarSign className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Pay
                    </button>
                    
                    <button 
                      onClick={() => handleEditPurchase(purchase)} 
                      className="flex-1 py-0.5 sm:py-1 text-center text-[8px] sm:text-[10px] bg-gray-50 text-gray-600 hover:bg-gray-100 dark:bg-gray-700/30 dark:text-gray-400 dark:hover:bg-gray-700/50 rounded transition-all font-medium"
                    >
                      <Edit className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Edit
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* ====== LIST VIEW ====== */
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full  text-xs sm:text-sm">
              <thead className="bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 border-b border-gray-200 dark:border-gray-700">
                <tr>
                  {isBulkMode && (
                    <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left w-6 sm:w-8">
                      <input type="checkbox" checked={selectedIds.length === filteredPurchases.length && filteredPurchases.length > 0} onChange={toggleSelectAll} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                    </th>
                  )}
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">PO #</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Supplier</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Items</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Total</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Status</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider hidden xl:table-cell">Payment</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider hidden xl:table-cell">Date</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-center text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Quick</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-right text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPurchases.length === 0 ? (
                  <tr><td colSpan={isBulkMode ? 10 : 9} className="px-3 sm:px-4 py-6 sm:py-8 text-center text-gray-400 text-sm">No purchase orders found</td></tr>
                ) : (
                  filteredPurchases.map((purchase) => (
                    <tr key={purchase.id} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gradient-to-r hover:from-emerald-50/30 hover:to-orange-50/30 dark:hover:from-emerald-900/10 dark:hover:to-orange-900/10 transition-all duration-200">
                      
                      {/* Bulk Checkbox */}
                      {isBulkMode && (
                        <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                          <input type="checkbox" checked={selectedIds.includes(purchase.id)} onChange={() => toggleSelect(purchase.id)} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                        </td>
                      )}
                      
                      {/* PO # */}
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                        <span className="font-medium text-gray-800 dark:text-white text-[10px] sm:text-xs">{purchase.poNumber}</span>
                      </td>
                      
                      {/* Supplier */}
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2 hidden sm:table-cell">
                        <span className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300 truncate max-w-[80px] sm:max-w-[120px] block">{purchase.supplier}</span>
                      </td>
                      
                      {/* Items */}
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-xs text-gray-600 dark:text-gray-300 text-center hidden md:table-cell">{purchase.items.length}</td>
                      
                      {/* Total */}
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-xs font-semibold text-emerald-600 dark:text-emerald-400 hidden lg:table-cell">₹{purchase.total.toLocaleString()}</td>
                      
                      {/* Status */}
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2 hidden lg:table-cell">
                        <StatusBadge status={purchase.status} />
                      </td>
                      
                      {/* Payment */}
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2 hidden xl:table-cell">
                        <PaymentStatusBadge status={purchase.paymentStatus} />
                      </td>
                      
                      {/* Date */}
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-xs text-gray-600 dark:text-gray-300 hidden xl:table-cell">{purchase.orderDate}</td>
                      
                      {/* Quick Actions - Icon Only */}
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                        <div className="flex items-center justify-center gap-0.5 sm:gap-1">
                          {purchase.status === 'pending' && (
                            <button 
                              onClick={() => setShowApproveModal(purchase.id)} 
                              className="p-0.5 sm:p-1 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-all group" 
                              title="Approve"
                            >
                              <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-400 group-hover:text-blue-600" />
                            </button>
                          )}
                          {purchase.status === 'approved' && (
                            <button 
                              onClick={() => setShowReceiveModal(purchase.id)} 
                              className="p-0.5 sm:p-1 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded transition-all group" 
                              title="Receive"
                            >
                              <CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400 group-hover:text-emerald-600" />
                            </button>
                          )}
                          {purchase.status === 'received' && (
                            <button 
                              onClick={() => { setShowReturnModal(purchase.id); setSelectedPurchase(purchase); }} 
                              className="p-0.5 sm:p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-all group" 
                              title="Return"
                            >
                              <AlertTriangle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-400 group-hover:text-red-600" />
                            </button>
                          )}
                          <button 
                            onClick={() => { setShowPaymentModal(purchase.id); setSelectedPurchase(purchase); }} 
                            className="p-0.5 sm:p-1 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded transition-all group" 
                            title="Payment"
                          >
                            <DollarSign className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-400 group-hover:text-orange-600" />
                          </button>
                        </div>
                      </td>
                      
                      {/* Actions - Icon Only */}
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right">
                        <div className="flex items-center justify-end gap-0.5 sm:gap-1">
                          <button 
                            onClick={() => { setSelectedPurchase(purchase); setShowViewModal(true); }} 
                            className="p-0.5 sm:p-1 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded transition-all group" 
                            title="View"
                          >
                            <Eye className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400 group-hover:text-emerald-600" />
                          </button>
                          <button 
                            onClick={() => handleEditPurchase(purchase)} 
                            className="p-0.5 sm:p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-all group" 
                            title="Edit"
                          >
                            <Edit className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-gray-600" />
                          </button>
                          <button 
                            onClick={() => setShowDeleteModal(purchase.id)} 
                            className="p-0.5 sm:p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-all group" 
                            title="Delete"
                          >
                            <Trash2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-red-600" />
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
      {filteredPurchases.length > 0 && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-[10px] sm:text-xs text-gray-400 border-t border-gray-100 dark:border-gray-700 pt-2 sm:pt-3">
          <span className="flex items-center gap-1.5 sm:gap-2">
            <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-500" />
            Showing <span className="text-emerald-600 font-semibold">{filteredPurchases.length}</span> of <span className="text-orange-500 font-semibold">{purchases.length}</span>
          </span>
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />Total: ₹{(stats.totalAmount / 1000).toFixed(1)}K</span>
        </div>
      )}

      {/* ============================================================ */}
      {/* ====== MODALS ====== */}
      {/* ============================================================ */}

      {/* ADD PURCHASE MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-30 lg:mt-20">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-[90%] lg:max-w-3xl max-h-[70vh]  lg:max-h-[80vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-base sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm"><Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                Create Purchase Order
              </h3>
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Supplier <span className="text-red-500">*</span></label>
                  <input type="text" value={purchaseForm.supplier} onChange={(e) => setPurchaseForm({ ...purchaseForm, supplier: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Enter supplier name" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Order Date</label>
                  <input type="date" value={purchaseForm.orderDate} onChange={(e) => setPurchaseForm({ ...purchaseForm, orderDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Expected Delivery</label>
                  <input type="date" value={purchaseForm.expectedDelivery} onChange={(e) => setPurchaseForm({ ...purchaseForm, expectedDelivery: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Items <span className="text-red-500">*</span></label>
                  {purchaseForm.items.map((item, index) => (
                    <div key={index} className="flex items-center gap-1 sm:gap-2 mb-1.5 sm:mb-2 flex-wrap sm:flex-nowrap">
                      <input type="text" value={item.product} onChange={(e) => updateItem(index, 'product', e.target.value)} className="flex-1 min-w-[80px] sm:min-w-[100px] px-1.5 sm:px-2 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-[10px] sm:text-sm" placeholder="Product" />
                      <input type="number" value={item.quantity} onChange={(e) => updateItem(index, 'quantity', Number(e.target.value))} className="w-12 sm:w-16 px-1 sm:px-2 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-[10px] sm:text-sm text-center" min="1" />
                      <select value={item.unit} onChange={(e) => updateItem(index, 'unit', e.target.value)} className="w-14 sm:w-20 px-1 sm:px-2 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-[10px] sm:text-sm">
                        <option value="kg">kg</option>
                        <option value="g">g</option>
                        <option value="litre">litre</option>
                        <option value="dozen">dozen</option>
                        <option value="pack">pack</option>
                        <option value="unit">unit</option>
                      </select>
                      <input type="number" value={item.price} onChange={(e) => updateItem(index, 'price', Number(e.target.value))} className="w-16 sm:w-24 px-1 sm:px-2 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-[10px] sm:text-sm" placeholder="Price" min="0" />
                      {purchaseForm.items.length > 1 && (
                        <button onClick={() => removeItem(index)} className="p-0.5 sm:p-1 text-red-500 hover:bg-red-50 rounded flex-shrink-0"><X className="w-3 h-3 sm:w-4 sm:h-4" /></button>
                      )}
                    </div>
                  ))}
                  <button onClick={addItem} className="text-[10px] sm:text-xs text-emerald-600 hover:underline">+ Add Item</button>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Discount</label>
                  <input type="number" value={purchaseForm.discount} onChange={(e) => setPurchaseForm({ ...purchaseForm, discount: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="0" min="0" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Status</label>
                  <select value={purchaseForm.status} onChange={(e) => setPurchaseForm({ ...purchaseForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={purchaseForm.notes} onChange={(e) => setPurchaseForm({ ...purchaseForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" placeholder="Notes..." />
                </div>
                <div className="sm:col-span-2 bg-gray-50 dark:bg-gray-700/30 p-2 sm:p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between text-[10px] sm:text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Subtotal:</span>
                    <span className="font-medium text-gray-800 dark:text-white">₹{calculateTotals(purchaseForm.items, purchaseForm.discount).subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Tax (10%):</span>
                    <span className="font-medium text-gray-800 dark:text-white">₹{calculateTotals(purchaseForm.items, purchaseForm.discount).tax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Discount:</span>
                    <span className="font-medium text-red-500">-₹{Number(purchaseForm.discount || 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-sm font-bold border-t border-gray-200 dark:border-gray-700 pt-1.5 sm:pt-2 mt-1.5 sm:mt-2">
                    <span className="text-gray-800 dark:text-white">Total:</span>
                    <span className="text-emerald-600 dark:text-emerald-400">₹{calculateTotals(purchaseForm.items, purchaseForm.discount).total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 transition-all text-xs sm:text-sm">Cancel</button>
              <button onClick={handleAddPurchase} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-xs sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Create PO'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT PURCHASE MODAL */}
      {showEditModal && selectedPurchase && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-30">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-[90%]  lg:max-w-3xl max-h-[75vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-base sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm"><Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                Edit PO - {selectedPurchase.poNumber}
              </h3>
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Supplier <span className="text-red-500">*</span></label>
                  <input type="text" value={purchaseForm.supplier} onChange={(e) => setPurchaseForm({ ...purchaseForm, supplier: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Order Date</label>
                  <input type="date" value={purchaseForm.orderDate} onChange={(e) => setPurchaseForm({ ...purchaseForm, orderDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Expected Delivery</label>
                  <input type="date" value={purchaseForm.expectedDelivery} onChange={(e) => setPurchaseForm({ ...purchaseForm, expectedDelivery: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Items <span className="text-red-500">*</span></label>
                  {purchaseForm.items.map((item, index) => (
                    <div key={index} className="flex items-center gap-1 sm:gap-2 mb-1.5 sm:mb-2 flex-wrap sm:flex-nowrap">
                      <input type="text" value={item.product} onChange={(e) => updateItem(index, 'product', e.target.value)} className="flex-1 min-w-[80px] sm:min-w-[100px] px-1.5 sm:px-2 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-[10px] sm:text-sm" placeholder="Product" />
                      <input type="number" value={item.quantity} onChange={(e) => updateItem(index, 'quantity', Number(e.target.value))} className="w-12 sm:w-16 px-1 sm:px-2 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-[10px] sm:text-sm text-center" min="1" />
                      <select value={item.unit} onChange={(e) => updateItem(index, 'unit', e.target.value)} className="w-14 sm:w-20 px-1 sm:px-2 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-[10px] sm:text-sm">
                        <option value="kg">kg</option>
                        <option value="g">g</option>
                        <option value="litre">litre</option>
                        <option value="dozen">dozen</option>
                        <option value="pack">pack</option>
                        <option value="unit">unit</option>
                      </select>
                      <input type="number" value={item.price} onChange={(e) => updateItem(index, 'price', Number(e.target.value))} className="w-16 sm:w-24 px-1 sm:px-2 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-[10px] sm:text-sm" placeholder="Price" min="0" />
                      {purchaseForm.items.length > 1 && (
                        <button onClick={() => removeItem(index)} className="p-0.5 sm:p-1 text-red-500 hover:bg-red-50 rounded flex-shrink-0"><X className="w-3 h-3 sm:w-4 sm:h-4" /></button>
                      )}
                    </div>
                  ))}
                  <button onClick={addItem} className="text-[10px] sm:text-xs text-emerald-600 hover:underline">+ Add Item</button>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Discount</label>
                  <input type="number" value={purchaseForm.discount} onChange={(e) => setPurchaseForm({ ...purchaseForm, discount: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="0" min="0" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Status</label>
                  <select value={purchaseForm.status} onChange={(e) => setPurchaseForm({ ...purchaseForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="received">Received</option>
                    <option value="returned">Returned</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={purchaseForm.notes} onChange={(e) => setPurchaseForm({ ...purchaseForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" placeholder="Notes..." />
                </div>
                <div className="sm:col-span-2 bg-gray-50 dark:bg-gray-700/30 p-2 sm:p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between text-[10px] sm:text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Subtotal:</span>
                    <span className="font-medium text-gray-800 dark:text-white">₹{calculateTotals(purchaseForm.items, purchaseForm.discount).subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Tax (10%):</span>
                    <span className="font-medium text-gray-800 dark:text-white">₹{calculateTotals(purchaseForm.items, purchaseForm.discount).tax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Discount:</span>
                    <span className="font-medium text-red-500">-₹{Number(purchaseForm.discount || 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-sm font-bold border-t border-gray-200 dark:border-gray-700 pt-1.5 sm:pt-2 mt-1.5 sm:mt-2">
                    <span className="text-gray-800 dark:text-white">Total:</span>
                    <span className="text-emerald-600 dark:text-emerald-400">₹{calculateTotals(purchaseForm.items, purchaseForm.discount).total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 transition-all text-xs sm:text-sm">Cancel</button>
              <button onClick={handleUpdatePurchase} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-xs sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Update PO'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW PURCHASE MODAL */}
      {showViewModal && selectedPurchase && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 ">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-[90%]  lg:max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-base sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm"><FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                PO Details
              </h3>
              <button onClick={() => setShowViewModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X className="w-4 h-4 text-gray-600" /></button>
            </div>

            <div className="flex border-b border-gray-100 dark:border-gray-700 px-3 sm:px-4 gap-0.5 sm:gap-1 overflow-x-auto">
              {['details', 'items', 'payments'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium transition-all border-b-2 whitespace-nowrap ${activeTab === tab ? 'border-orange-500 text-orange-600 dark:text-orange-400' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              {activeTab === 'details' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-xs sm:text-sm">
                  <div className="space-y-1 sm:space-y-1.5">
                    <div className="flex items-center gap-1.5 sm:gap-2"><FileText className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">PO #:</span><span className="text-gray-800 dark:text-white font-medium text-[10px] sm:text-xs">{selectedPurchase.poNumber}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><Building2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Supplier:</span><span className="text-gray-800 dark:text-white text-[10px] sm:text-xs truncate">{selectedPurchase.supplier}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Order Date:</span><span className="text-gray-800 dark:text-white text-[10px] sm:text-xs">{selectedPurchase.orderDate}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><CalendarDays className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Expected:</span><span className="text-gray-800 dark:text-white text-[10px] sm:text-xs">{selectedPurchase.expectedDelivery || 'N/A'}</span></div>
                  </div>
                  <div className="space-y-1 sm:space-y-1.5">
                    <div className="flex items-center gap-1.5 sm:gap-2"><ClockIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Status:</span><StatusBadge status={selectedPurchase.status} /></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><DollarSign className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Payment:</span><PaymentStatusBadge status={selectedPurchase.paymentStatus} /></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><PackageIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Items:</span><span className="text-gray-800 dark:text-white text-[10px] sm:text-xs">{selectedPurchase.items.length}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><User className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Created:</span><span className="text-gray-800 dark:text-white text-[10px] sm:text-xs">{selectedPurchase.createdBy}</span></div>
                  </div>
                  {selectedPurchase.notes && (
                    <div className="sm:col-span-2"><p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">Notes:</p><p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/30 p-1.5 sm:p-2 rounded-lg border border-gray-200 dark:border-gray-700 break-words">{selectedPurchase.notes}</p></div>
                  )}
                  {selectedPurchase.returnReason && (
                    <div className="sm:col-span-2"><p className="text-[10px] sm:text-xs text-red-600 dark:text-red-400">Return Reason:</p><p className="text-[10px] sm:text-xs text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-1.5 sm:p-2 rounded-lg border border-red-200 dark:border-red-800 break-words">{selectedPurchase.returnReason}</p></div>
                  )}
                </div>
              )}
              {activeTab === 'items' && (
                <div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-[10px] sm:text-sm">
                      <thead className="bg-gray-50 dark:bg-gray-700/30">
                        <tr>
                          <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-xs font-medium text-gray-500">Product</th>
                          <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-center text-[8px] sm:text-xs font-medium text-gray-500">Qty</th>
                          <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-center text-[8px] sm:text-xs font-medium text-gray-500 hidden sm:table-cell">Unit</th>
                          <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-right text-[8px] sm:text-xs font-medium text-gray-500">Price</th>
                          <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-right text-[8px] sm:text-xs font-medium text-gray-500">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedPurchase.items.map((item, index) => (
                          <tr key={index} className="border-b border-gray-100 dark:border-gray-700/50">
                            <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-gray-800 dark:text-white text-[10px] sm:text-xs truncate max-w-[60px] sm:max-w-[120px]">{item.product}</td>
                            <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-center text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">{item.quantity}</td>
                            <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-center text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs hidden sm:table-cell">{item.unit}</td>
                            <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">₹{item.price.toLocaleString()}</td>
                            <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-medium text-emerald-600 dark:text-emerald-400 text-[10px] sm:text-xs">₹{item.total.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-gray-50 dark:bg-gray-700/30">
                        <tr><td colSpan="4" className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-medium text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Subtotal:</td><td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-medium text-gray-800 dark:text-white text-[10px] sm:text-xs">₹{selectedPurchase.subtotal.toLocaleString()}</td></tr>
                        <tr><td colSpan="4" className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-medium text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Tax (10%):</td><td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-medium text-gray-800 dark:text-white text-[10px] sm:text-xs">₹{selectedPurchase.tax.toLocaleString()}</td></tr>
                        {selectedPurchase.discount > 0 && (
                          <tr><td colSpan="4" className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-medium text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Discount:</td><td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-medium text-red-500 text-[10px] sm:text-xs">-₹{selectedPurchase.discount.toLocaleString()}</td></tr>
                        )}
                        <tr className="border-t-2 border-gray-200 dark:border-gray-700"><td colSpan="4" className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-bold text-gray-800 dark:text-white text-[10px] sm:text-xs">Total:</td><td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-bold text-emerald-600 dark:text-emerald-400 text-[10px] sm:text-xs">₹{selectedPurchase.total.toLocaleString()}</td></tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              )}
              {activeTab === 'payments' && (
                <div>
                  <div className="flex flex-wrap justify-between items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                    <p className="text-[10px] sm:text-xs text-gray-500">Paid: ₹{(selectedPurchase.paid || 0).toLocaleString()} / ₹{selectedPurchase.total.toLocaleString()}</p>
                    {selectedPurchase.paymentStatus !== 'paid' && (
                      <button onClick={() => { setShowPaymentModal(selectedPurchase.id); setShowViewModal(false); }} className="px-2 sm:px-3 py-0.5 sm:py-1 text-[8px] sm:text-[10px] bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg hover:from-emerald-700 hover:to-orange-600">+ Payment</button>
                    )}
                  </div>
                  {selectedPurchase.paymentDetails ? (
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-lg border border-orange-100 dark:border-orange-800">
                      <div className="flex justify-between text-[10px] sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-300">Amount:</span>
                        <span className="font-medium text-emerald-600">₹{selectedPurchase.paymentDetails.amount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-[10px] sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-300">Method:</span>
                        <span className="text-gray-800 dark:text-white text-[10px] sm:text-sm">{selectedPurchase.paymentDetails.method}</span>
                      </div>
                      <div className="flex justify-between text-[10px] sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-300">Date:</span>
                        <span className="text-gray-800 dark:text-white text-[10px] sm:text-sm">{selectedPurchase.paymentDetails.date}</span>
                      </div>
                      {selectedPurchase.paymentDetails.reference && (
                        <div className="flex justify-between text-[10px] sm:text-sm">
                          <span className="text-gray-600 dark:text-gray-300">Reference:</span>
                          <span className="text-gray-800 dark:text-white text-[10px] sm:text-sm">{selectedPurchase.paymentDetails.reference}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-center text-gray-400 text-[10px] sm:text-sm py-4">No payments recorded</p>
                  )}
                </div>
              )}
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => setShowViewModal(false)} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-xs sm:text-sm">Close</button>
              <button onClick={() => { setShowViewModal(false); handleEditPurchase(selectedPurchase); }} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 text-xs sm:text-sm shadow-lg shadow-emerald-500/25"><Edit className="w-3 h-3 sm:w-3.5 sm:h-3.5 inline mr-0.5 sm:mr-1" />Edit</button>
            </div>
          </div>
        </div>
      )}

      {/* ====== APPROVE MODAL ====== */}
      {showApproveModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center"><Check className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Approve Order</h3><p className="text-[10px] sm:text-xs text-gray-400">Confirm approval</p></div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Approve this purchase order?</p>
            <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
              <button onClick={() => setShowApproveModal(null)} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-xs sm:text-sm">Cancel</button>
              <button onClick={() => handleApprovePurchase(showApproveModal)} className="flex-1 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 text-xs sm:text-sm">Approve</button>
            </div>
          </div>
        </div>
      )}

      {/* ====== RECEIVE MODAL ====== */}
      {showReceiveModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-emerald-200 dark:border-emerald-800">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center"><CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Receive Inventory</h3><p className="text-[10px] sm:text-xs text-gray-400">Confirm receipt</p></div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Mark as received and add to inventory?</p>
            <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
              <button onClick={() => setShowReceiveModal(null)} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-xs sm:text-sm">Cancel</button>
              <button onClick={() => handleReceivePurchase(showReceiveModal)} className="flex-1 py-1.5 sm:py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 text-xs sm:text-sm">Receive</button>
            </div>
          </div>
        </div>
      )}

      {/* ====== RETURN MODAL ====== */}
      {showReturnModal && selectedPurchase && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-red-200 dark:border-red-800">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center"><AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Return Order</h3><p className="text-[10px] sm:text-xs text-gray-400">Process return</p></div>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Return Reason <span className="text-red-500">*</span></label>
                <textarea value={returnForm.reason} onChange={(e) => setReturnForm({ ...returnForm, reason: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-red-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" placeholder="Reason for return..." />
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Return Date</label>
                <input type="date" value={returnForm.date} onChange={(e) => setReturnForm({ ...returnForm, date: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-red-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
              <button onClick={() => { setShowReturnModal(null); setReturnForm({ reason: '', items: [], date: new Date().toISOString().split('T')[0] }); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-xs sm:text-sm">Cancel</button>
              <button onClick={() => handleReturnPurchase(showReturnModal)} className="flex-1 py-1.5 sm:py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 text-xs sm:text-sm">Return</button>
            </div>
          </div>
        </div>
      )}

      {/* ====== PAYMENT MODAL ====== */}
      {showPaymentModal && selectedPurchase && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-orange-200 dark:border-orange-800">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center"><DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Add Payment</h3><p className="text-[10px] sm:text-xs text-gray-400">{selectedPurchase.poNumber}</p></div>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Amount <span className="text-red-500">*</span></label>
                <input type="number" value={paymentForm.amount} onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Enter amount" />
                <p className="text-[8px] sm:text-[10px] text-gray-400 mt-0.5">Total: ₹{selectedPurchase.total.toLocaleString()} | Balance: ₹{(selectedPurchase.total - (selectedPurchase.paid || 0)).toLocaleString()}</p>
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Method</label>
                <select value={paymentForm.method} onChange={(e) => setPaymentForm({ ...paymentForm, method: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Cheque">Cheque</option>
                  <option value="UPI">UPI</option>
                  <option value="Cash">Cash</option>
                  <option value="Online">Online</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Date</label>
                <input type="date" value={paymentForm.date} onChange={(e) => setPaymentForm({ ...paymentForm, date: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Reference</label>
                <input type="text" value={paymentForm.reference} onChange={(e) => setPaymentForm({ ...paymentForm, reference: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Reference number" />
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
              <button onClick={() => { setShowPaymentModal(null); resetPaymentForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-xs sm:text-sm">Cancel</button>
              <button onClick={handleAddPayment} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 text-xs sm:text-sm shadow-lg shadow-emerald-500/25">Add Payment</button>
            </div>
          </div>
        </div>
      )}

      {/* ====== DELETE MODAL ====== */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-red-200 dark:border-red-800">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center"><AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Delete Order</h3><p className="text-[10px] sm:text-xs text-gray-400">This cannot be undone</p></div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Delete this purchase order?</p>
            <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
              <button onClick={() => setShowDeleteModal(null)} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-xs sm:text-sm">Cancel</button>
              <button onClick={() => handleDeletePurchase(showDeleteModal)} className="flex-1 py-1.5 sm:py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 text-xs sm:text-sm">Delete</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default PurchaseManagement;