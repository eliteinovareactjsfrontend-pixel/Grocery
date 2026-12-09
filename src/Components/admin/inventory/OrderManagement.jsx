// src/Components/admin/inventory/OrderManagement.jsx

import React, { useState, useEffect } from 'react';
import {
  Plus, Search, Edit, Trash2, Grid, List,
  ShoppingBag, Package, DollarSign, Truck, CheckCircle,
  X, ChevronDown, ChevronRight, ArrowUp, ArrowDown,
  Sparkles, Layers, RefreshCw, TrendingUp, Loader,
  AlertCircle, Info, User, Calendar, Clock,
  FileText, Printer, Download, Eye, Filter,
  ShoppingCart, Wallet, Building2, Tag, Receipt,
  TrendingUp as TrendingUpIcon, Check, Clock as ClockIcon,
  AlertTriangle, FileCheck, FileX, CreditCard,
  Users, Package as PackageIcon, ClipboardList,
  ClipboardCheck, UserCheck, UserX, Building,
  Mail, Phone, MapPin, Star, CalendarDays,
  Box, PackageCheck, PackageX, Truck as TruckIcon,
  RotateCw, Undo, ArrowRight, Send, 
  Clock as ClockIcon2, Ban, Loader as LoaderIcon
} from 'lucide-react';

// Import product data
import { products as freshProducts } from '../../data/FreshProductsData';
import { products as kitchenProducts } from '../../data/KitchenEssentialsData';
import { products as spicesProducts } from '../../data/SpicesAndDryFruitsData';
import { products as dairyProducts } from '../../data/DairyProductsAndSnacksData';

// Sample customer names
const customerNames = [
  'Priya Sharma', 'Rajesh Kumar', 'Ananya Reddy', 'Vikram Singh', 
  'Meena Kumari', 'Suresh Patel', 'Deepika Nair', 'Arjun Mehta',
  'Kavya Rao', 'Rahul Gupta', 'Sneha Menon', 'Amit Joshi',
  'Pooja Desai', 'Ravi Shankar', 'Neha Kapoor', 'Manoj Yadav',
  'Swati Jain', 'Vivek Kumar', 'Anjali Singh', 'Rohit Verma'
];

const customerEmails = [
  'priya@email.com', 'rajesh@email.com', 'ananya@email.com', 'vikram@email.com',
  'meena@email.com', 'suresh@email.com', 'deepika@email.com', 'arjun@email.com',
  'kavya@email.com', 'rahul@email.com', 'sneha@email.com', 'amit@email.com',
  'pooja@email.com', 'ravi@email.com', 'neha@email.com', 'manoj@email.com',
  'swati@email.com', 'vivek@email.com', 'anjali@email.com', 'rohit@email.com'
];

const customerPhones = [
  '+91 98765 43210', '+91 87654 32109', '+91 76543 21098', '+91 65432 10987',
  '+91 54321 09876', '+91 43210 98765', '+91 32109 87654', '+91 21098 76543',
  '+91 10987 65432', '+91 09876 54321', '+91 98765 43211', '+91 87654 32108',
  '+91 76543 21097', '+91 65432 10986', '+91 54321 09875', '+91 43210 98764',
  '+91 32109 87653', '+91 21098 76542', '+91 10987 65431', '+91 09876 54320'
];

const cities = [
  'Shimla, Himachal Pradesh', 'Ludhiana, Punjab', 'Coimbatore, Tamil Nadu', 
  'Jaipur, Rajasthan', 'Patna, Bihar', 'Ahmedabad, Gujarat',
  'Mumbai, Maharashtra', 'Delhi, Delhi', 'Bangalore, Karnataka',
  'Chennai, Tamil Nadu', 'Hyderabad, Telangana', 'Kolkata, West Bengal',
  'Pune, Maharashtra', 'Lucknow, Uttar Pradesh', 'Nagpur, Maharashtra'
];

// Generate sample orders from product data
const generateSampleOrders = () => {
  const allProducts = [...freshProducts, ...kitchenProducts, ...spicesProducts, ...dairyProducts];
  const orders = [];
  const statuses = ['pending', 'processing', 'packed', 'shipped', 'delivered', 'cancelled', 'returned'];
  const paymentStatuses = ['pending', 'paid', 'refunded'];
  const paymentMethods = ['UPI', 'Card', 'COD', 'Bank Transfer'];
  
  for (let i = 0; i < 20; i++) {
    // Randomly select 1-4 products
    const numItems = Math.floor(Math.random() * 4) + 1;
    const selectedProducts = [];
    const usedIndices = new Set();
    
    for (let j = 0; j < numItems && j < allProducts.length; j++) {
      let idx;
      do {
        idx = Math.floor(Math.random() * allProducts.length);
      } while (usedIndices.has(idx) && usedIndices.size < allProducts.length);
      
      if (!usedIndices.has(idx)) {
        usedIndices.add(idx);
        const product = allProducts[idx];
        const quantity = Math.floor(Math.random() * 5) + 1;
        selectedProducts.push({
          product: product.name,
          quantity: quantity,
          price: product.price,
          total: product.price * quantity
        });
      }
    }
    
    const subtotal = selectedProducts.reduce((sum, item) => sum + item.total, 0);
    const tax = Math.round(subtotal * 0.1);
    const discount = Math.random() > 0.7 ? Math.floor(Math.random() * 100) + 50 : 0;
    const total = subtotal + tax - discount;
    
    const customerIndex = i % customerNames.length;
    const statusIndex = Math.floor(Math.random() * statuses.length);
    const status = statuses[statusIndex];
    const paymentStatus = status === 'cancelled' || status === 'returned' ? 'refunded' : 
                         Math.random() > 0.3 ? 'paid' : 'pending';
    
    const orderDate = new Date();
    orderDate.setDate(orderDate.getDate() - Math.floor(Math.random() * 30));
    
    let deliveryDate = null;
    if (status === 'delivered' || status === 'returned') {
      deliveryDate = new Date(orderDate);
      deliveryDate.setDate(deliveryDate.getDate() + Math.floor(Math.random() * 5) + 1);
    }
    
    orders.push({
      id: i + 1,
      orderNumber: `ORD-2026-${String(i + 1).padStart(3, '0')}`,
      customer: customerNames[customerIndex],
      customerEmail: customerEmails[customerIndex],
      customerPhone: customerPhones[customerIndex],
      orderDate: orderDate.toISOString().split('T')[0],
      deliveryDate: deliveryDate ? deliveryDate.toISOString().split('T')[0] : null,
      status: status,
      paymentStatus: paymentStatus,
      items: selectedProducts,
      subtotal: subtotal,
      tax: tax,
      discount: discount,
      total: total,
      shippingAddress: `123, ${['Main Street', 'Park Street', 'Lake View', 'Royal Enclave', 'Green Valley', 'Sunrise Apartments', 'Garden Road', 'Hill View', 'Ocean Drive', 'Forest Lane'][i % 10]}, ${cities[i % cities.length]}`,
      deliveryNotes: ['Leave at front door', 'Call before delivery', 'Handle with care', 'Fragile items', ''][Math.floor(Math.random() * 5)],
      paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
      refundAmount: status === 'cancelled' || status === 'returned' ? total : 0,
      returnReason: status === 'returned' ? ['Damaged products received', 'Wrong items sent', 'Quality issue', 'Not satisfied with product', 'Delayed delivery'][Math.floor(Math.random() * 5)] : null,
      createdBy: 'Admin',
      updatedAt: new Date().toISOString(),
      refundDetails: status === 'cancelled' || status === 'returned' ? {
        amount: total,
        method: ['Bank Transfer', 'UPI', 'Card', 'Wallet'][Math.floor(Math.random() * 4)],
        date: new Date().toISOString().split('T')[0],
        notes: 'Refund processed',
        timestamp: new Date().toISOString()
      } : null
    });
  }
  
  return orders;
};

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
const OrderStatusBadge = ({ status }) => {
  const styles = {
    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    packed: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    shipped: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    delivered: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    returned: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
  };

  const icons = {
    pending: <Clock className="w-3 h-3" />,
    processing: <LoaderIcon className="w-3 h-3" />,
    packed: <Box className="w-3 h-3" />,
    shipped: <TruckIcon className="w-3 h-3" />,
    delivered: <CheckCircle className="w-3 h-3" />,
    cancelled: <Ban className="w-3 h-3" />,
    returned: <Undo className="w-3 h-3" />
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1 ${styles[status] || styles.pending}`}>
      {icons[status]}
      <span className="hidden xs:inline">{status.charAt(0).toUpperCase() + status.slice(1)}</span>
      <span className="xs:hidden">{status.charAt(0).toUpperCase()}</span>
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
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${styles[status] || styles.pending}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

// ====== MAIN COMPONENT ======
const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [showStatusModal, setShowStatusModal] = useState(null);
  const [showReturnModal, setShowReturnModal] = useState(null);
  const [showRefundModal, setShowRefundModal] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const [statusUpdate, setStatusUpdate] = useState('');

  // Form states
  const [orderForm, setOrderForm] = useState({
    customer: '',
    customerEmail: '',
    customerPhone: '',
    orderDate: new Date().toISOString().split('T')[0],
    deliveryDate: '',
    status: 'pending',
    paymentStatus: 'pending',
    items: [{ product: '', quantity: 1, price: 0 }],
    discount: 0,
    shippingAddress: '',
    deliveryNotes: '',
    paymentMethod: 'UPI'
  });

  const [returnForm, setReturnForm] = useState({
    reason: '',
    refundAmount: '',
    date: new Date().toISOString().split('T')[0]
  });

  const [refundForm, setRefundForm] = useState({
    amount: '',
    method: 'Bank Transfer',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });

  // ====== TOAST FUNCTIONS ======
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  // ====== LOAD ======
  useEffect(() => {
    setTimeout(() => { loadOrders(); setIsLoading(false); }, 500);
  }, []);

  const loadOrders = () => {
    const saved = localStorage.getItem('ordersData');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data?.length) {
          setOrders(data);
          setFilteredOrders(data);
          return;
        }
      } catch (e) {}
    }
    const generatedOrders = generateSampleOrders();
    setOrders(generatedOrders);
    setFilteredOrders(generatedOrders);
    localStorage.setItem('ordersData', JSON.stringify(generatedOrders));
  };

  useEffect(() => {
    let filtered = [...orders];
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(o =>
        o.orderNumber.toLowerCase().includes(term) ||
        o.customer.toLowerCase().includes(term) ||
        o.customerEmail.toLowerCase().includes(term) ||
        o.customerPhone.includes(term) ||
        o.items.some(item => item.product.toLowerCase().includes(term))
      );
    }
    if (statusFilter !== 'all') {
      filtered = filtered.filter(o => o.status === statusFilter);
    }
    setFilteredOrders(filtered);
  }, [searchTerm, orders, statusFilter]);

  // ====== STATS ======
  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    packed: orders.filter(o => o.status === 'packed').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length,
    returned: orders.filter(o => o.status === 'returned').length,
    totalAmount: orders.reduce((sum, o) => sum + o.total, 0)
  };

  // ====== ADD ORDER ======
  const handleAddOrder = () => {
    if (!orderForm.customer || orderForm.items.length === 0 || !orderForm.items[0].product) {
      showToast('Please fill required fields', 'error');
      return;
    }

    setIsAnimating(true);

    const items = orderForm.items.map(item => ({
      ...item,
      total: item.quantity * item.price
    }));

    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax - Number(orderForm.discount || 0);

    const newOrder = {
      id: Date.now(),
      orderNumber: `ORD-2026-${String(orders.length + 1).padStart(3, '0')}`,
      customer: orderForm.customer,
      customerEmail: orderForm.customerEmail || '',
      customerPhone: orderForm.customerPhone || '',
      orderDate: orderForm.orderDate,
      deliveryDate: orderForm.deliveryDate || null,
      status: orderForm.status || 'pending',
      paymentStatus: orderForm.paymentStatus || 'pending',
      items: items,
      subtotal: subtotal,
      tax: tax,
      discount: Number(orderForm.discount || 0),
      total: total,
      shippingAddress: orderForm.shippingAddress || '',
      deliveryNotes: orderForm.deliveryNotes || '',
      paymentMethod: orderForm.paymentMethod || 'UPI',
      refundAmount: 0,
      returnReason: null,
      createdBy: 'Admin',
      updatedAt: new Date().toISOString(),
      refundDetails: null
    };

    const updated = [...orders, newOrder];
    setOrders(updated);
    setFilteredOrders(updated);
    localStorage.setItem('ordersData', JSON.stringify(updated));
    setShowAddModal(false);
    resetForm();
    setTimeout(() => {
      setIsAnimating(false);
      showToast(`✅ Order ${newOrder.orderNumber} created!`, 'success');
    }, 300);
  };

  // ====== EDIT ORDER ======
  const handleEditOrder = (order) => {
    setSelectedOrder(order);
    setOrderForm({
      customer: order.customer || '',
      customerEmail: order.customerEmail || '',
      customerPhone: order.customerPhone || '',
      orderDate: order.orderDate || '',
      deliveryDate: order.deliveryDate || '',
      status: order.status || 'pending',
      paymentStatus: order.paymentStatus || 'pending',
      items: order.items.map(item => ({ 
        product: item.product || '',
        quantity: item.quantity || 1,
        price: item.price || 0,
        total: item.total || 0
      })),
      discount: order.discount || 0,
      shippingAddress: order.shippingAddress || '',
      deliveryNotes: order.deliveryNotes || '',
      paymentMethod: order.paymentMethod || 'UPI'
    });
    setShowEditModal(true);
  };

  const handleUpdateOrder = () => {
    if (!selectedOrder || !orderForm.customer) {
      showToast('Please fill required fields', 'error');
      return;
    }

    setIsAnimating(true);

    const items = orderForm.items.map(item => ({
      ...item,
      total: item.quantity * item.price
    }));

    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax - Number(orderForm.discount || 0);

    const updated = orders.map(o => {
      if (o.id === selectedOrder.id) {
        return {
          ...o,
          ...orderForm,
          items: items,
          subtotal: subtotal,
          tax: tax,
          discount: Number(orderForm.discount || 0),
          total: total,
          updatedAt: new Date().toISOString()
        };
      }
      return o;
    });

    setOrders(updated);
    setFilteredOrders(updated);
    localStorage.setItem('ordersData', JSON.stringify(updated));
    setShowEditModal(false);
    resetForm();
    setSelectedOrder(null);
    setTimeout(() => {
      setIsAnimating(false);
      showToast(`✅ Order updated successfully!`, 'success');
    }, 300);
  };

  // ====== DELETE ======
  const handleDeleteOrder = (id) => {
    if (!window.confirm('Are you sure you want to delete this order?')) return;
    const updated = orders.filter(o => o.id !== id);
    setOrders(updated);
    setFilteredOrders(updated);
    localStorage.setItem('ordersData', JSON.stringify(updated));
    setShowDeleteModal(null);
    showToast('🗑️ Order deleted!', 'info');
  };

  // ====== STATUS UPDATE ======
  const handleStatusUpdate = (id, status) => {
    const updated = orders.map(o => {
      if (o.id === id) {
        return { 
          ...o, 
          status: status,
          deliveryDate: status === 'delivered' ? new Date().toISOString().split('T')[0] : o.deliveryDate,
          updatedAt: new Date().toISOString()
        };
      }
      return o;
    });
    setOrders(updated);
    setFilteredOrders(updated);
    localStorage.setItem('ordersData', JSON.stringify(updated));
    setShowStatusModal(null);
    setStatusUpdate('');
    showToast(`✅ Order status updated to ${status}!`, 'success');
  };

  // ====== RETURN ======
  const handleReturnOrder = (id) => {
    if (!returnForm.reason) {
      showToast('Please provide return reason', 'error');
      return;
    }

    const refundAmount = returnForm.refundAmount ? Number(returnForm.refundAmount) : 0;
    const updated = orders.map(o => {
      if (o.id === id) {
        return {
          ...o,
          status: 'returned',
          returnReason: returnForm.reason,
          returnDate: returnForm.date,
          refundAmount: refundAmount > 0 ? refundAmount : o.total,
          paymentStatus: refundAmount > 0 ? 'refunded' : o.paymentStatus,
          updatedAt: new Date().toISOString()
        };
      }
      return o;
    });

    setOrders(updated);
    setFilteredOrders(updated);
    localStorage.setItem('ordersData', JSON.stringify(updated));
    setShowReturnModal(null);
    setReturnForm({ reason: '', refundAmount: '', date: new Date().toISOString().split('T')[0] });
    showToast('🔄 Order returned successfully!', 'info');
  };

  // ====== REFUND ======
  const handleRefundOrder = (id) => {
    if (!refundForm.amount) {
      showToast('Please enter refund amount', 'error');
      return;
    }

    const amount = Number(refundForm.amount);
    const updated = orders.map(o => {
      if (o.id === id) {
        return {
          ...o,
          refundAmount: amount,
          paymentStatus: 'refunded',
          refundDetails: {
            amount: amount,
            method: refundForm.method,
            date: refundForm.date,
            notes: refundForm.notes || '',
            timestamp: new Date().toISOString()
          },
          updatedAt: new Date().toISOString()
        };
      }
      return o;
    });

    setOrders(updated);
    setFilteredOrders(updated);
    localStorage.setItem('ordersData', JSON.stringify(updated));
    setShowRefundModal(null);
    resetRefundForm();
    showToast('✅ Refund processed successfully!', 'success');
  };

  // ====== BULK ======
  const handleBulkDelete = () => {
    if (!selectedIds.length) return;
    if (window.confirm(`Delete ${selectedIds.length} orders?`)) {
      const updated = orders.filter(o => !selectedIds.includes(o.id));
      setOrders(updated);
      setFilteredOrders(updated);
      localStorage.setItem('ordersData', JSON.stringify(updated));
      setSelectedIds([]);
      setIsBulkMode(false);
      showToast(`🗑️ ${selectedIds.length} orders deleted!`, 'info');
    }
  };

  const handleBulkStatusUpdate = (status) => {
    if (!selectedIds.length) return;
    const updated = orders.map(o => selectedIds.includes(o.id) ? { ...o, status, updatedAt: new Date().toISOString() } : o);
    setOrders(updated);
    setFilteredOrders(updated);
    localStorage.setItem('ordersData', JSON.stringify(updated));
    setSelectedIds([]);
    showToast(`✅ ${selectedIds.length} orders updated!`, 'success');
  };

  // ====== RESET ======
  const resetForm = () => {
    setOrderForm({
      customer: '',
      customerEmail: '',
      customerPhone: '',
      orderDate: new Date().toISOString().split('T')[0],
      deliveryDate: '',
      status: 'pending',
      paymentStatus: 'pending',
      items: [{ product: '', quantity: 1, price: 0 }],
      discount: 0,
      shippingAddress: '',
      deliveryNotes: '',
      paymentMethod: 'UPI'
    });
    setSelectedOrder(null);
  };

  const resetRefundForm = () => {
    setRefundForm({
      amount: '',
      method: 'Bank Transfer',
      date: new Date().toISOString().split('T')[0],
      notes: ''
    });
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredOrders.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredOrders.map(o => o.id));
    }
  };

  const addItem = () => {
    setOrderForm({
      ...orderForm,
      items: [...orderForm.items, { product: '', quantity: 1, price: 0 }]
    });
  };

  const removeItem = (index) => {
    const items = orderForm.items.filter((_, i) => i !== index);
    setOrderForm({ ...orderForm, items });
  };

  const updateItem = (index, field, value) => {
    const items = [...orderForm.items];
    items[index][field] = value;
    setOrderForm({ ...orderForm, items });
  };

  // Calculate totals
  const calculateTotals = (items, discount) => {
    const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax - Number(discount || 0);
    return { subtotal, tax, total };
  };

  // Get products for dropdown
  const getAllProducts = () => {
    const all = [];
    const add = (products) => {
      products.forEach(p => {
        if (p.id && p.name) {
          all.push(p);
        }
      });
    };
    add(freshProducts);
    add(kitchenProducts);
    add(spicesProducts);
    add(dairyProducts);
    return all;
  };

  if (isLoading) {
    return (
      <div className="space-y-6 mt-14 sm:mt-16 px-2 sm:px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div><div className="h-8 w-40 sm:w-48 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" /></div>
          <div className="h-10 w-full sm:w-32 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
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
        <div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-orange-500">
              Order Management
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 flex items-center gap-2 mt-0.5 sm:mt-1">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-gray-400 truncate">Track customer orders from placement to delivery</span>
          </p>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <button 
            onClick={() => setIsBulkMode(!isBulkMode)} 
            className="px-3 sm:px-4 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 whitespace-nowrap"
          >
            <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600" />
            <span className="hidden xs:inline">Bulk</span>
          </button>
          <button 
            onClick={() => setShowAddModal(true)} 
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg hover:from-emerald-700 hover:to-orange-600 transition-all flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm shadow-lg shadow-emerald-500/25 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">New Order</span>
            <span className="xs:hidden">Order</span>
          </button>
        </div>
      </div>

      {/* ====== STATS ====== */}
      <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
        {[
          { icon: <ClipboardList className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Total', value: stats.total, color: 'emerald' },
          { icon: <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Pending', value: stats.pending, color: 'yellow' },
          { icon: <LoaderIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Processing', value: stats.processing, color: 'blue' },
          { icon: <Box className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Packed', value: stats.packed, color: 'purple' },
          { icon: <TruckIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Shipped', value: stats.shipped, color: 'indigo' },
          { icon: <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Delivered', value: stats.delivered, color: 'emerald' },
          { icon: <Ban className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Cancelled', value: stats.cancelled, color: 'red' },
          { icon: <Undo className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Returned', value: stats.returned, color: 'orange' }
        ].map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-2.5 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className={`w-6 h-6 sm:w-8 sm:h-8 bg-${stat.color}-100 dark:bg-${stat.color}-900/30 rounded-lg flex items-center justify-center text-${stat.color}-600 dark:text-${stat.color}-400`}>
                {stat.icon}
              </div>
              <span className={`text-[10px] sm:text-xs font-medium text-${stat.color}-500`}>
                <TrendingUpIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline" />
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
        <div className="bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-xl p-3 sm:p-4 border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 flex-shrink-0" />
            <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{selectedIds.length} selected</span>
          </div>
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 w-full sm:w-auto">
            <button onClick={() => handleBulkStatusUpdate('processing')} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-[10px] sm:text-xs flex-1 sm:flex-none">🔄 Process</button>
            <button onClick={() => handleBulkStatusUpdate('packed')} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-[10px] sm:text-xs flex-1 sm:flex-none">📦 Pack</button>
            <button onClick={() => handleBulkStatusUpdate('shipped')} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-[10px] sm:text-xs flex-1 sm:flex-none">🚚 Ship</button>
            <button onClick={() => handleBulkStatusUpdate('delivered')} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-[10px] sm:text-xs flex-1 sm:flex-none">✅ Deliver</button>
            <button onClick={() => handleBulkStatusUpdate('cancelled')} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-[10px] sm:text-xs flex-1 sm:flex-none">⛔ Cancel</button>
            <button onClick={handleBulkDelete} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-[10px] sm:text-xs flex-1 sm:flex-none">🗑️</button>
            <button onClick={() => { setSelectedIds([]); setIsBulkMode(false); }} className="px-2 sm:px-3 py-1 sm:py-1.5 border border-gray-200 rounded-lg hover:bg-gray-100 text-[10px] sm:text-xs flex-1 sm:flex-none">✕</button>
          </div>
        </div>
      )}

      {/* ====== SEARCH & VIEW ====== */}
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search orders..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
            className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-2.5 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" 
          />
          {searchTerm && <button onClick={() => setSearchTerm('')} className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"><X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" /></button>}
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 self-end sm:self-auto">
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm min-w-[80px] sm:min-w-[120px]"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="packed">Packed</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
            <option value="returned">Returned</option>
          </select>
          <button 
            onClick={() => setViewMode('grid')} 
            className={`p-1.5 sm:p-2.5 border border-gray-200 dark:border-gray-700 rounded-lg transition-all ${
              viewMode === 'grid' ? 'bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/30 dark:to-orange-900/30 border-orange-300 text-orange-600' : 'hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <Grid className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button 
            onClick={() => setViewMode('list')} 
            className={`p-1.5 sm:p-2.5 border border-gray-200 dark:border-gray-700 rounded-lg transition-all ${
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
          {filteredOrders.length === 0 ? (
            <div className="col-span-full text-center py-8 sm:py-12">
              <div className="text-3xl sm:text-4xl mb-2">📦</div>
              <p className="text-gray-400 text-sm sm:text-base">No orders found</p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div key={order.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-300">
                
                {/* Header */}
                <div className="p-2.5 sm:p-3 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-gradient-to-r from-emerald-50/50 to-orange-50/50 dark:from-emerald-900/10 dark:to-orange-900/10">
                  <div className="flex items-center gap-1.5 sm:gap-2 flex-1 min-w-0">
                    {isBulkMode && (
                      <input 
                        type="checkbox" 
                        checked={selectedIds.includes(order.id)} 
                        onChange={() => toggleSelect(order.id)} 
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 flex-shrink-0" 
                        onClick={(e) => e.stopPropagation()} 
                      />
                    )}
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center text-emerald-600 flex-shrink-0">
                      <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-[10px] sm:text-sm text-gray-800 dark:text-white truncate">{order.orderNumber}</p>
                      <p className="text-[8px] sm:text-[10px] text-gray-400 truncate">{order.customer}</p>
                    </div>
                  </div>
                  <OrderStatusBadge status={order.status} />
                </div>

                {/* Body */}
                <div className="p-2.5 sm:p-3 space-y-1.5 sm:space-y-2 text-[10px] sm:text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Items:</span>
                    <span className="font-medium text-gray-800 dark:text-white">{order.items.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Total:</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">₹{order.total.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Payment:</span>
                    <PaymentStatusBadge status={order.paymentStatus} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Order Date:</span>
                    <span className="text-gray-600 dark:text-gray-300 text-[10px]">{order.orderDate}</span>
                  </div>

                  {/* Actions */}
                  <div className="pt-1.5 sm:pt-2 border-t border-gray-100 dark:border-gray-700 flex items-center gap-0.5 sm:gap-1">
                    <button 
                      onClick={() => { setSelectedOrder(order); setShowViewModal(true); }} 
                      className="flex-1 py-1 text-center text-[8px] sm:text-[10px] bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:hover:bg-emerald-900/40 rounded transition-all font-medium"
                    >
                      <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />View
                    </button>
                    
                    {order.status !== 'delivered' && order.status !== 'cancelled' && order.status !== 'returned' && (
                      <button 
                        onClick={() => { setShowStatusModal(order.id); setSelectedOrder(order); }} 
                        className="flex-1 py-1 text-center text-[8px] sm:text-[10px] bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:hover:bg-blue-900/40 rounded transition-all font-medium"
                      >
                        <RotateCw className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Status
                      </button>
                    )}
                    
                    {order.status === 'delivered' && (
                      <button 
                        onClick={() => { setShowReturnModal(order.id); setSelectedOrder(order); }} 
                        className="flex-1 py-1 text-center text-[8px] sm:text-[10px] bg-orange-50 text-orange-600 hover:bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:hover:bg-orange-900/40 rounded transition-all font-medium"
                      >
                        <Undo className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Return
                      </button>
                    )}
                    
                    {(order.status === 'returned' || order.status === 'cancelled') && order.paymentStatus !== 'refunded' && (
                      <button 
                        onClick={() => { setShowRefundModal(order.id); setSelectedOrder(order); }} 
                        className="flex-1 py-1 text-center text-[8px] sm:text-[10px] bg-yellow-50 text-yellow-600 hover:bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400 dark:hover:bg-yellow-900/40 rounded transition-all font-medium"
                      >
                        <DollarSign className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Refund
                      </button>
                    )}
                    
                    <button 
                      onClick={() => handleEditOrder(order)} 
                      className="flex-1 py-1 text-center text-[8px] sm:text-[10px] bg-gray-50 text-gray-600 hover:bg-gray-100 dark:bg-gray-700/30 dark:text-gray-400 dark:hover:bg-gray-700/50 rounded transition-all font-medium"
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
        /* ====== LIST VIEW - MOBILE OPTIMIZED ====== */
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead className="bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 border-b border-gray-200 dark:border-gray-700">
              <tr>
                {isBulkMode && (
                  <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left w-6 sm:w-8">
                    <input type="checkbox" checked={selectedIds.length === filteredOrders.length && filteredOrders.length > 0} onChange={toggleSelectAll} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                  </th>
                )}
                <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[9px] font-semibold text-gray-500 uppercase tracking-wider">Order</th>
                <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[9px] font-semibold text-gray-500 uppercase tracking-wider hidden xs:table-cell">Customer</th>
                <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[9px] font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Items</th>
                <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[9px] font-semibold text-gray-500 uppercase tracking-wider">Total</th>
                <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[9px] font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Status</th>
                <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[9px] font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Payment</th>
                <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-center text-[7px] sm:text-[9px] font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Quick</th>
                <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-right text-[7px] sm:text-[9px] font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr><td colSpan={isBulkMode ? 9 : 8} className="px-2 sm:px-4 py-6 sm:py-8 text-center text-gray-400 text-sm">No orders found</td></tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gradient-to-r hover:from-emerald-50/30 hover:to-orange-50/30 dark:hover:from-emerald-900/10 dark:hover:to-orange-900/10 transition-all duration-200">
                    
                    {isBulkMode && (
                      <td className="px-1 sm:px-2 py-1.5 sm:py-2">
                        <input type="checkbox" checked={selectedIds.includes(order.id)} onChange={() => toggleSelect(order.id)} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                      </td>
                    )}
                    
                    <td className="px-1 sm:px-2 py-1.5 sm:py-2">
                      <div>
                        <span className="font-medium text-gray-800 dark:text-white text-[8px] sm:text-[10px] block">{order.orderNumber}</span>
                        <span className="text-[6px] sm:text-[8px] text-gray-400 xs:hidden">{order.customer}</span>
                        <span className="text-[6px] sm:text-[8px] text-gray-400 md:hidden"><OrderStatusBadge status={order.status} /></span>
                      </div>
                    </td>
                    
                    <td className="px-1 sm:px-2 py-1.5 sm:py-2 hidden xs:table-cell">
                      <span className="text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 truncate max-w-[60px] sm:max-w-[100px] block">{order.customer}</span>
                    </td>
                    
                    <td className="px-1 sm:px-2 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 text-center hidden sm:table-cell">{order.items.length}</td>
                    
                    <td className="px-1 sm:px-2 py-1.5 sm:py-2">
                      <span className="text-[8px] sm:text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">₹{order.total.toLocaleString()}</span>
                      <span className="text-[6px] sm:text-[7px] text-gray-400 block md:hidden"><PaymentStatusBadge status={order.paymentStatus} /></span>
                    </td>
                    
                    <td className="px-1 sm:px-2 py-1.5 sm:py-2 hidden md:table-cell">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    
                    <td className="px-1 sm:px-2 py-1.5 sm:py-2 hidden lg:table-cell">
                      <PaymentStatusBadge status={order.paymentStatus} />
                    </td>
                    
                    <td className="px-1 sm:px-2 py-1.5 sm:py-2 hidden md:table-cell">
                      <div className="flex items-center justify-center gap-0.5 sm:gap-1">
                        {order.status !== 'delivered' && order.status !== 'cancelled' && order.status !== 'returned' && (
                          <button 
                            onClick={() => { setShowStatusModal(order.id); setSelectedOrder(order); }} 
                            className="p-0.5 sm:p-1 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-all group" 
                            title="Update Status"
                          >
                            <RotateCw className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-blue-400 group-hover:text-blue-600" />
                          </button>
                        )}
                        {order.status === 'delivered' && (
                          <button 
                            onClick={() => { setShowReturnModal(order.id); setSelectedOrder(order); }} 
                            className="p-0.5 sm:p-1 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded transition-all group" 
                            title="Return"
                          >
                            <Undo className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-orange-400 group-hover:text-orange-600" />
                          </button>
                        )}
                        {(order.status === 'returned' || order.status === 'cancelled') && order.paymentStatus !== 'refunded' && (
                          <button 
                            onClick={() => { setShowRefundModal(order.id); setSelectedOrder(order); }} 
                            className="p-0.5 sm:p-1 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 rounded transition-all group" 
                            title="Refund"
                          >
                            <DollarSign className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-yellow-400 group-hover:text-yellow-600" />
                          </button>
                        )}
                      </div>
                    </td>
                    
                    <td className="px-1 sm:px-2 py-1.5 sm:py-2 text-right">
                      <div className="flex items-center justify-end gap-0.5 sm:gap-1">
                        <button 
                          onClick={() => { setSelectedOrder(order); setShowViewModal(true); }} 
                          className="p-0.5 sm:p-1 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded transition-all group" 
                          title="View"
                        >
                          <Eye className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-emerald-400 group-hover:text-emerald-600" />
                        </button>
                        <button 
                          onClick={() => handleEditOrder(order)} 
                          className="p-0.5 sm:p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-all group" 
                          title="Edit"
                        >
                          <Edit className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-gray-600" />
                        </button>
                        <button 
                          onClick={() => setShowDeleteModal(order.id)} 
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
      )}

      {/* ====== FOOTER ====== */}
      {filteredOrders.length > 0 && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-[10px] sm:text-xs text-gray-400 border-t border-gray-100 dark:border-gray-700 pt-2 sm:pt-3">
          <span className="flex items-center gap-1.5 sm:gap-2">
            <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-500" />
            Showing <span className="text-emerald-600 font-semibold">{filteredOrders.length}</span> of <span className="text-orange-500 font-semibold">{orders.length}</span>
          </span>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />Total: ₹{(stats.totalAmount / 1000).toFixed(1)}K</span>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* ====== MODALS - MOBILE OPTIMIZED ====== */}
      {/* ============================================================ */}

      {/* ADD ORDER MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center sm:items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto mt-20 lg:mt-20">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full lg:max-w-2xl max-w-[90%] sm:max-w-[90%] flex flex-col border border-orange-200 dark:border-orange-800 my-4 sm:my-8 lg:my-0 max-h-[75vh] sm:max-h-[90vh] lg:max-h-[75vh]">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm"><Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                New Order
              </h3>
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg flex-shrink-0"><X className="w-4 h-4 text-gray-600" /></button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3">
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Customer Name <span className="text-red-500">*</span></label>
                  <input type="text" value={orderForm.customer} onChange={(e) => setOrderForm({ ...orderForm, customer: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Customer name" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Email</label>
                  <input type="email" value={orderForm.customerEmail} onChange={(e) => setOrderForm({ ...orderForm, customerEmail: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Email" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Phone</label>
                  <input type="text" value={orderForm.customerPhone} onChange={(e) => setOrderForm({ ...orderForm, customerPhone: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Phone number" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Order Date</label>
                  <input type="date" value={orderForm.orderDate} onChange={(e) => setOrderForm({ ...orderForm, orderDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Delivery Date</label>
                  <input type="date" value={orderForm.deliveryDate} onChange={(e) => setOrderForm({ ...orderForm, deliveryDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Payment Method</label>
                  <select value={orderForm.paymentMethod} onChange={(e) => setOrderForm({ ...orderForm, paymentMethod: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="UPI">UPI</option>
                    <option value="Card">Card</option>
                    <option value="COD">Cash on Delivery</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Shipping Address</label>
                  <textarea value={orderForm.shippingAddress} onChange={(e) => setOrderForm({ ...orderForm, shippingAddress: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" placeholder="Shipping address" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Delivery Notes</label>
                  <textarea value={orderForm.deliveryNotes} onChange={(e) => setOrderForm({ ...orderForm, deliveryNotes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="1" placeholder="Delivery notes..." />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Items <span className="text-red-500">*</span></label>
                  {orderForm.items.map((item, index) => (
                    <div key={index} className="flex items-center gap-1 sm:gap-2 mb-1.5 sm:mb-2 flex-wrap">
                      <input type="text" value={item.product} onChange={(e) => updateItem(index, 'product', e.target.value)} className="flex-1 min-w-[80px] sm:min-w-[100px] px-1.5 sm:px-2 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-[10px] sm:text-sm" placeholder="Product" />
                      <input type="number" value={item.quantity} onChange={(e) => updateItem(index, 'quantity', Number(e.target.value))} className="w-12 sm:w-16 px-0.5 sm:px-1 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-[10px] sm:text-sm text-center" min="1" />
                      <input type="number" value={item.price} onChange={(e) => updateItem(index, 'price', Number(e.target.value))} className="w-20 sm:w-24 px-0.5 sm:px-1 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-[10px] sm:text-sm" placeholder="Price" min="0" />
                      {orderForm.items.length > 1 && (
                        <button onClick={() => removeItem(index)} className="p-0.5 sm:p-1 text-red-500 hover:bg-red-50 rounded"><X className="w-3 h-3 sm:w-4 sm:h-4" /></button>
                      )}
                    </div>
                  ))}
                  <button onClick={addItem} className="text-[10px] sm:text-xs text-emerald-600 hover:underline">+ Add Item</button>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Discount</label>
                  <input type="number" value={orderForm.discount} onChange={(e) => setOrderForm({ ...orderForm, discount: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="0" min="0" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Status</label>
                  <select value={orderForm.status} onChange={(e) => setOrderForm({ ...orderForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="packed">Packed</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Payment Status</label>
                  <select value={orderForm.paymentStatus} onChange={(e) => setOrderForm({ ...orderForm, paymentStatus: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="partial">Partial</option>
                  </select>
                </div>
                <div className="md:col-span-2 bg-gray-50 dark:bg-gray-700/30 p-2 sm:p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between text-[10px] sm:text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Subtotal:</span>
                    <span className="font-medium text-gray-800 dark:text-white">₹{calculateTotals(orderForm.items, orderForm.discount).subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Tax (10%):</span>
                    <span className="font-medium text-gray-800 dark:text-white">₹{calculateTotals(orderForm.items, orderForm.discount).tax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Discount:</span>
                    <span className="font-medium text-red-500">-₹{Number(orderForm.discount || 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-sm font-bold border-t border-gray-200 dark:border-gray-700 pt-1.5 sm:pt-2 mt-1.5 sm:mt-2">
                    <span className="text-gray-800 dark:text-white">Total:</span>
                    <span className="text-emerald-600 dark:text-emerald-400">₹{calculateTotals(orderForm.items, orderForm.discount).total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 transition-all text-xs sm:text-sm">Cancel</button>
              <button onClick={handleAddOrder} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-xs sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Create Order'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====== EDIT ORDER MODAL ====== */}
      {showEditModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center sm:items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto mt-20 lg:mt-20 ">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full lg:max-w-2xl max-w-[90%] sm:max-w-[90%] flex flex-col border border-orange-200 dark:border-orange-800 my-4 sm:my-8 lg:my-0 max-h-[75vh] sm:max-h-[90vh] lg:max-h-[75vh]">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm"><Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                <span className="truncate">Edit Order - {selectedOrder.orderNumber}</span>
              </h3>
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg flex-shrink-0"><X className="w-4 h-4 text-gray-600" /></button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              {/* Same form as Add Order - reusing the same fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3">
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Customer Name <span className="text-red-500">*</span></label>
                  <input type="text" value={orderForm.customer} onChange={(e) => setOrderForm({ ...orderForm, customer: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Email</label>
                  <input type="email" value={orderForm.customerEmail} onChange={(e) => setOrderForm({ ...orderForm, customerEmail: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Phone</label>
                  <input type="text" value={orderForm.customerPhone} onChange={(e) => setOrderForm({ ...orderForm, customerPhone: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Order Date</label>
                  <input type="date" value={orderForm.orderDate} onChange={(e) => setOrderForm({ ...orderForm, orderDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Delivery Date</label>
                  <input type="date" value={orderForm.deliveryDate} onChange={(e) => setOrderForm({ ...orderForm, deliveryDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Status</label>
                  <select value={orderForm.status} onChange={(e) => setOrderForm({ ...orderForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="packed">Packed</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="returned">Returned</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Payment Status</label>
                  <select value={orderForm.paymentStatus} onChange={(e) => setOrderForm({ ...orderForm, paymentStatus: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="partial">Partial</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Shipping Address</label>
                  <textarea value={orderForm.shippingAddress} onChange={(e) => setOrderForm({ ...orderForm, shippingAddress: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Items <span className="text-red-500">*</span></label>
                  {orderForm.items.map((item, index) => (
                    <div key={index} className="flex items-center gap-1 sm:gap-2 mb-1.5 sm:mb-2 flex-wrap">
                      <input type="text" value={item.product} onChange={(e) => updateItem(index, 'product', e.target.value)} className="flex-1 min-w-[80px] sm:min-w-[100px] px-1.5 sm:px-2 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-[10px] sm:text-sm" placeholder="Product" />
                      <input type="number" value={item.quantity} onChange={(e) => updateItem(index, 'quantity', Number(e.target.value))} className="w-12 sm:w-16 px-0.5 sm:px-1 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-[10px] sm:text-sm text-center" min="1" />
                      <input type="number" value={item.price} onChange={(e) => updateItem(index, 'price', Number(e.target.value))} className="w-20 sm:w-24 px-0.5 sm:px-1 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-[10px] sm:text-sm" placeholder="Price" min="0" />
                      {orderForm.items.length > 1 && (
                        <button onClick={() => removeItem(index)} className="p-0.5 sm:p-1 text-red-500 hover:bg-red-50 rounded"><X className="w-3 h-3 sm:w-4 sm:h-4" /></button>
                      )}
                    </div>
                  ))}
                  <button onClick={addItem} className="text-[10px] sm:text-xs text-emerald-600 hover:underline">+ Add Item</button>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Discount</label>
                  <input type="number" value={orderForm.discount} onChange={(e) => setOrderForm({ ...orderForm, discount: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="0" min="0" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Delivery Notes</label>
                  <textarea value={orderForm.deliveryNotes} onChange={(e) => setOrderForm({ ...orderForm, deliveryNotes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="1" />
                </div>
                <div className="md:col-span-2 bg-gray-50 dark:bg-gray-700/30 p-2 sm:p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between text-[10px] sm:text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Subtotal:</span>
                    <span className="font-medium text-gray-800 dark:text-white">₹{calculateTotals(orderForm.items, orderForm.discount).subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Tax (10%):</span>
                    <span className="font-medium text-gray-800 dark:text-white">₹{calculateTotals(orderForm.items, orderForm.discount).tax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Discount:</span>
                    <span className="font-medium text-red-500">-₹{Number(orderForm.discount || 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-sm font-bold border-t border-gray-200 dark:border-gray-700 pt-1.5 sm:pt-2 mt-1.5 sm:mt-2">
                    <span className="text-gray-800 dark:text-white">Total:</span>
                    <span className="text-emerald-600 dark:text-emerald-400">₹{calculateTotals(orderForm.items, orderForm.discount).total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 transition-all text-xs sm:text-sm">Cancel</button>
              <button onClick={handleUpdateOrder} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-xs sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Update Order'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW ORDER MODAL */}
      {showViewModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center sm:items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto mt-20">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full lg:max-w-2xl max-w-[95%] sm:max-w-[90%] flex flex-col border border-orange-200 dark:border-orange-800 my-4 sm:my-8 lg:my-0 max-h-[85vh] sm:max-h-[90vh]">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2 min-w-0">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm flex-shrink-0"><FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                <span className="truncate">Order Details - {selectedOrder.orderNumber}</span>
              </h3>
              <button onClick={() => setShowViewModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg flex-shrink-0"><X className="w-4 h-4 text-gray-600" /></button>
            </div>

            <div className="flex border-b border-gray-100 dark:border-gray-700 px-3 sm:px-4 gap-0.5 sm:gap-1 overflow-x-auto">
              {['details', 'items', 'payments'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium transition-all border-b-2 whitespace-nowrap flex-shrink-0 ${activeTab === tab ? 'border-orange-500 text-orange-600 dark:text-orange-400' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              {activeTab === 'details' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-[10px] sm:text-sm">
                  <div className="space-y-1 sm:space-y-1.5">
                    <div className="flex items-center gap-1.5 sm:gap-2"><FileText className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Order #:</span><span className="text-gray-800 dark:text-white font-medium text-[10px] sm:text-xs break-all">{selectedOrder.orderNumber}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><User className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Customer:</span><span className="text-gray-800 dark:text-white text-[10px] sm:text-xs break-all">{selectedOrder.customer}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><Mail className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Email:</span><span className="text-gray-800 dark:text-white text-[10px] sm:text-xs break-all">{selectedOrder.customerEmail || 'N/A'}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Phone:</span><span className="text-gray-800 dark:text-white text-[10px] sm:text-xs">{selectedOrder.customerPhone || 'N/A'}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Order Date:</span><span className="text-gray-800 dark:text-white text-[10px] sm:text-xs">{selectedOrder.orderDate}</span></div>
                  </div>
                  <div className="space-y-1 sm:space-y-1.5">
                    <div className="flex items-center gap-1.5 sm:gap-2"><TruckIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Delivery Date:</span><span className="text-gray-800 dark:text-white text-[10px] sm:text-xs">{selectedOrder.deliveryDate || 'N/A'}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><ClockIcon2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Status:</span><OrderStatusBadge status={selectedOrder.status} /></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><DollarSign className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Payment:</span><PaymentStatusBadge status={selectedOrder.paymentStatus} /></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><CreditCard className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Method:</span><span className="text-gray-800 dark:text-white text-[10px] sm:text-xs">{selectedOrder.paymentMethod}</span></div>
                    <div className="flex items-center gap-1.5 sm:gap-2"><PackageIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" /><span className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Items:</span><span className="text-gray-800 dark:text-white text-[10px] sm:text-xs">{selectedOrder.items.length}</span></div>
                  </div>
                  {selectedOrder.shippingAddress && (
                    <div className="sm:col-span-2"><p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">Shipping Address:</p><p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/30 p-1.5 sm:p-2 rounded-lg border border-gray-200 dark:border-gray-700 break-words">{selectedOrder.shippingAddress}</p></div>
                  )}
                  {selectedOrder.deliveryNotes && (
                    <div className="sm:col-span-2"><p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">Delivery Notes:</p><p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/30 p-1.5 sm:p-2 rounded-lg border border-gray-200 dark:border-gray-700 break-words">{selectedOrder.deliveryNotes}</p></div>
                  )}
                  {selectedOrder.returnReason && (
                    <div className="sm:col-span-2"><p className="text-[10px] sm:text-xs text-orange-600 dark:text-orange-400">Return Reason:</p><p className="text-[10px] sm:text-xs text-orange-500 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 p-1.5 sm:p-2 rounded-lg border border-orange-200 dark:border-orange-800 break-words">{selectedOrder.returnReason}</p></div>
                  )}
                </div>
              )}
              {activeTab === 'items' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-[10px] sm:text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-700/30">
                      <tr>
                        <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-xs font-medium text-gray-500">Product</th>
                        <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-center text-[8px] sm:text-xs font-medium text-gray-500">Qty</th>
                        <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-right text-[8px] sm:text-xs font-medium text-gray-500">Price</th>
                        <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-right text-[8px] sm:text-xs font-medium text-gray-500">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedOrder.items.map((item, index) => (
                        <tr key={index} className="border-b border-gray-100 dark:border-gray-700/50">
                          <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-gray-800 dark:text-white text-[10px] sm:text-xs break-words max-w-[80px] sm:max-w-[200px]">{item.product}</td>
                          <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-center text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">{item.quantity}</td>
                          <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">₹{item.price.toLocaleString()}</td>
                          <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-medium text-emerald-600 dark:text-emerald-400 text-[10px] sm:text-xs">₹{item.total.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-gray-50 dark:bg-gray-700/30">
                      <tr><td colSpan="3" className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-medium text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Subtotal:</td><td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-medium text-gray-800 dark:text-white text-[10px] sm:text-xs">₹{selectedOrder.subtotal.toLocaleString()}</td></tr>
                      <tr><td colSpan="3" className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-medium text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Tax (10%):</td><td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-medium text-gray-800 dark:text-white text-[10px] sm:text-xs">₹{selectedOrder.tax.toLocaleString()}</td></tr>
                      {selectedOrder.discount > 0 && (
                        <tr><td colSpan="3" className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-medium text-gray-600 dark:text-gray-300 text-[10px] sm:text-xs">Discount:</td><td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-medium text-red-500 text-[10px] sm:text-xs">-₹{selectedOrder.discount.toLocaleString()}</td></tr>
                      )}
                      <tr className="border-t-2 border-gray-200 dark:border-gray-700"><td colSpan="3" className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-bold text-gray-800 dark:text-white text-[10px] sm:text-xs">Total:</td><td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right font-bold text-emerald-600 dark:text-emerald-400 text-[10px] sm:text-xs">₹{selectedOrder.total.toLocaleString()}</td></tr>
                    </tfoot>
                  </table>
                </div>
              )}
              {activeTab === 'payments' && (
                <div>
                  <div className="flex justify-between items-center mb-2 sm:mb-3">
                    <p className="text-[10px] sm:text-xs text-gray-500">Total Amount: ₹{selectedOrder.total.toLocaleString()}</p>
                  </div>
                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="p-2 sm:p-3 bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-lg border border-orange-100 dark:border-orange-800">
                      <div className="flex justify-between text-[10px] sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-300">Payment Status:</span>
                        <PaymentStatusBadge status={selectedOrder.paymentStatus} />
                      </div>
                      <div className="flex justify-between text-[10px] sm:text-sm">
                        <span className="text-gray-600 dark:text-gray-300">Payment Method:</span>
                        <span className="text-gray-800 dark:text-white">{selectedOrder.paymentMethod}</span>
                      </div>
                      {selectedOrder.refundAmount > 0 && (
                        <div className="flex justify-between text-[10px] sm:text-sm">
                          <span className="text-gray-600 dark:text-gray-300">Refund Amount:</span>
                          <span className="font-medium text-red-500">₹{selectedOrder.refundAmount.toLocaleString()}</span>
                        </div>
                      )}
                      {selectedOrder.refundDetails && (
                        <>
                          <div className="flex justify-between text-[10px] sm:text-sm">
                            <span className="text-gray-600 dark:text-gray-300">Refund Method:</span>
                            <span className="text-gray-800 dark:text-white">{selectedOrder.refundDetails.method}</span>
                          </div>
                          <div className="flex justify-between text-[10px] sm:text-sm">
                            <span className="text-gray-600 dark:text-gray-300">Refund Date:</span>
                            <span className="text-gray-800 dark:text-white">{selectedOrder.refundDetails.date}</span>
                          </div>
                          {selectedOrder.refundDetails.notes && (
                            <div className="flex justify-between text-[10px] sm:text-sm">
                              <span className="text-gray-600 dark:text-gray-300">Notes:</span>
                              <span className="text-gray-800 dark:text-white break-words max-w-[60%] text-right">{selectedOrder.refundDetails.notes}</span>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => setShowViewModal(false)} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-xs sm:text-sm">Close</button>
              <button onClick={() => { setShowViewModal(false); handleEditOrder(selectedOrder); }} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 text-xs sm:text-sm shadow-lg shadow-emerald-500/25"><Edit className="w-3 h-3 sm:w-3.5 sm:h-3.5 inline mr-0.5 sm:mr-1" />Edit</button>
            </div>
          </div>
        </div>
      )}

      {/* ====== STATUS UPDATE MODAL ====== */}
      {showStatusModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-blue-200 dark:border-blue-800 mx-2 sm:mx-0">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center"><RotateCw className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Update Status</h3><p className="text-[10px] sm:text-xs text-gray-400">{selectedOrder.orderNumber}</p></div>
            </div>
            <div>
              <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Select Status</label>
              <select 
                value={statusUpdate} 
                onChange={(e) => setStatusUpdate(e.target.value)}
                className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm"
              >
                <option value="">Select status...</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="packed">Packed</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
              <button onClick={() => { setShowStatusModal(null); setStatusUpdate(''); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-xs sm:text-sm">Cancel</button>
              <button 
                onClick={() => { if (statusUpdate) { handleStatusUpdate(showStatusModal, statusUpdate); } else { showToast('Please select a status', 'error'); } }} 
                className="flex-1 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 text-xs sm:text-sm"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====== RETURN MODAL ====== */}
      {showReturnModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-orange-200 dark:border-orange-800 mx-2 sm:mx-0">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center"><Undo className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Return Order</h3><p className="text-[10px] sm:text-xs text-gray-400">{selectedOrder.orderNumber}</p></div>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Return Reason <span className="text-red-500">*</span></label>
                <textarea value={returnForm.reason} onChange={(e) => setReturnForm({ ...returnForm, reason: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" placeholder="Reason for return..." />
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Refund Amount (optional)</label>
                <input type="number" value={returnForm.refundAmount} onChange={(e) => setReturnForm({ ...returnForm, refundAmount: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Full amount by default" min="0" />
                <p className="text-[8px] sm:text-[10px] text-gray-400 mt-0.5">Leave empty for full refund (₹{selectedOrder.total})</p>
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Return Date</label>
                <input type="date" value={returnForm.date} onChange={(e) => setReturnForm({ ...returnForm, date: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
              <button onClick={() => { setShowReturnModal(null); setReturnForm({ reason: '', refundAmount: '', date: new Date().toISOString().split('T')[0] }); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-xs sm:text-sm">Cancel</button>
              <button onClick={() => handleReturnOrder(showReturnModal)} className="flex-1 py-1.5 sm:py-2 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 text-xs sm:text-sm">Return</button>
            </div>
          </div>
        </div>
      )}

      {/* ====== REFUND MODAL ====== */}
      {showRefundModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-yellow-200 dark:border-yellow-800 mx-2 sm:mx-0">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center"><DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Process Refund</h3><p className="text-[10px] sm:text-xs text-gray-400">{selectedOrder.orderNumber}</p></div>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Refund Amount <span className="text-red-500">*</span></label>
                <input type="number" value={refundForm.amount} onChange={(e) => setRefundForm({ ...refundForm, amount: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-yellow-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Enter refund amount" min="0" max={selectedOrder.total} />
                <p className="text-[8px] sm:text-[10px] text-gray-400 mt-0.5">Max: ₹{selectedOrder.total.toLocaleString()}</p>
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Refund Method</label>
                <select value={refundForm.method} onChange={(e) => setRefundForm({ ...refundForm, method: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-yellow-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="UPI">UPI</option>
                  <option value="Card">Card</option>
                  <option value="Cash">Cash</option>
                  <option value="Wallet">Wallet</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Refund Date</label>
                <input type="date" value={refundForm.date} onChange={(e) => setRefundForm({ ...refundForm, date: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-yellow-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
              </div>
              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                <textarea value={refundForm.notes} onChange={(e) => setRefundForm({ ...refundForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-yellow-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" placeholder="Refund notes..." />
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
              <button onClick={() => { setShowRefundModal(null); resetRefundForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-xs sm:text-sm">Cancel</button>
              <button onClick={() => handleRefundOrder(showRefundModal)} className="flex-1 py-1.5 sm:py-2 bg-yellow-600 text-white rounded-lg font-medium hover:bg-yellow-700 text-xs sm:text-sm">Process Refund</button>
            </div>
          </div>
        </div>
      )}

      {/* ====== DELETE MODAL ====== */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-red-200 dark:border-red-800 mx-2 sm:mx-0">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center"><AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Delete Order</h3><p className="text-[10px] sm:text-xs text-gray-400">This cannot be undone</p></div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Delete order?</p>
            <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
              <button onClick={() => setShowDeleteModal(null)} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 text-xs sm:text-sm">Cancel</button>
              <button onClick={() => handleDeleteOrder(showDeleteModal)} className="flex-1 py-1.5 sm:py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 text-xs sm:text-sm">Delete</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default OrderManagement;