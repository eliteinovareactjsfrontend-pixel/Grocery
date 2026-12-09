// src/Components/admin/inventory/PaymentManagement.jsx

import React, { useState, useEffect } from 'react';
import {
  Plus, Search, Edit, Trash2, Grid, List,
  CreditCard, Wallet, DollarSign, CheckCircle, X,
  Clock, Calendar, FileText, Download, Printer,
  RefreshCw, Loader, AlertCircle, Info, Eye,
  Filter, Sparkles, TrendingUp, ArrowUp, ArrowDown,
  Moon, Sun, Bell, Mail, Phone, MapPin,
  Package, Truck, ShoppingCart, Users,
  Percent, Shield, UserCog, Gift, Layers,
  Tag, Star, Crown, Zap, Gift as GiftIcon,
  TrendingUp as TrendingUpIcon, Calendar as CalendarIcon,
  Banknote, Receipt, FileCheck, FileX, RotateCcw,
  User, Building, Mail as MailIcon, Phone as PhoneIcon,
  Clipboard, ClipboardCheck, ClipboardList, 
  CreditCard as CreditCardIcon, Wallet as WalletIcon,
  Landmark, QrCode, Smartphone, Globe, BarChart3,
  PieChart, Timer, Award, Medal, ThumbsUp,Activity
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
    completed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    failed: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    refunded: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    cancelled: 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400',
    verified: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    unverified: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
  };

  const icons = {
    completed: <CheckCircle className="w-3 h-3" />,
    pending: <Clock className="w-3 h-3" />,
    failed: <X className="w-3 h-3" />,
    refunded: <RotateCcw className="w-3 h-3" />,
    processing: <RefreshCw className="w-3 h-3" />,
    cancelled: <X className="w-3 h-3" />,
    verified: <CheckCircle className="w-3 h-3" />,
    unverified: <AlertCircle className="w-3 h-3" />
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1 ${styles[status] || styles.pending}`}>
      {icons[status]}
      <span className="hidden xs:inline">{status.charAt(0).toUpperCase() + status.slice(1)}</span>
      <span className="xs:hidden">{status.charAt(0).toUpperCase()}</span>
    </span>
  );
};

// ====== PAYMENT TYPE BADGE ======
const PaymentTypeBadge = ({ type }) => {
  const styles = {
    online: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    cod: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    refund: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    wallet: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    bank_transfer: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    card: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
    upi: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400'
  };

  const icons = {
    online: <Globe className="w-3 h-3" />,
    cod: <Truck className="w-3 h-3" />,
    refund: <RotateCcw className="w-3 h-3" />,
    wallet: <Wallet className="w-3 h-3" />,
    bank_transfer: <Landmark className="w-3 h-3" />,
    card: <CreditCard className="w-3 h-3" />,
    upi: <QrCode className="w-3 h-3" />
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1 ${styles[type] || styles.online}`}>
      {icons[type]}
      <span className="hidden xs:inline">{type.charAt(0).toUpperCase() + type.slice(1).replace('_', ' ')}</span>
      <span className="xs:hidden">{type.charAt(0).toUpperCase()}</span>
    </span>
  );
};

// ====== MAIN COMPONENT ======
const PaymentManagement = () => {
  const [payments, setPayments] = useState([]);
  const [filteredPayments, setFilteredPayments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [activeTab, setActiveTab] = useState('all');
  const [currentView, setCurrentView] = useState('list');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  // Payment Form
  const [paymentForm, setPaymentForm] = useState({
    orderId: '',
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    amount: 0,
    paymentType: 'online',
    paymentMethod: 'Card',
    status: 'pending',
    transactionId: '',
    paymentDate: new Date().toISOString().split('T')[0],
    verificationDate: '',
    refundDate: '',
    refundReason: '',
    notes: '',
    gst: 0,
    gstAmount: 0,
    totalAmount: 0,
    invoiceNumber: '',
    billingAddress: '',
    billingCity: '',
    billingState: '',
    billingPincode: ''
  });

  // Verification Form
  const [verificationForm, setVerificationForm] = useState({
    paymentId: '',
    status: 'verified',
    notes: '',
    verifiedBy: 'Admin',
    verificationDate: new Date().toISOString().split('T')[0]
  });

  // Refund Form
  const [refundForm, setRefundForm] = useState({
    paymentId: '',
    amount: 0,
    reason: '',
    date: new Date().toISOString().split('T')[0],
    method: 'Bank Transfer',
    notes: ''
  });

  // ====== TOAST FUNCTIONS ======
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  // ====== GENERATE SAMPLE PAYMENTS ======
  const generateSamplePayments = () => {
    const customers = [
      { name: 'Rajesh Kumar', email: 'rajesh@email.com', phone: '+91 98765 43210' },
      { name: 'Priya Sharma', email: 'priya@email.com', phone: '+91 87654 32109' },
      { name: 'Suresh Singh', email: 'suresh@email.com', phone: '+91 76543 21098' },
      { name: 'Anita Patel', email: 'anita@email.com', phone: '+91 65432 10987' },
      { name: 'Vikram Reddy', email: 'vikram@email.com', phone: '+91 54321 09876' },
      { name: 'Lakshmi Narayanan', email: 'lakshmi@email.com', phone: '+91 43210 98765' },
      { name: 'Amit Kumar', email: 'amit@email.com', phone: '+91 98765 01234' },
      { name: 'Deepa Nair', email: 'deepa@email.com', phone: '+91 87654 56789' }
    ];

    const paymentTypes = ['online', 'cod', 'wallet', 'bank_transfer', 'card', 'upi'];
    const paymentMethods = ['Card', 'UPI', 'Bank Transfer', 'Wallet', 'Cash', 'Cheque', 'Net Banking'];
    const statuses = ['completed', 'pending', 'processing', 'failed', 'refunded', 'cancelled'];

    const payments = [];

    for (let i = 0; i < 30; i++) {
      const customer = customers[i % customers.length];
      const paymentType = paymentTypes[i % paymentTypes.length];
      const status = statuses[i % statuses.length];
      const isRefunded = status === 'refunded';

      const amount = Math.round((Math.random() * 5000 + 100) * 100) / 100;
      const gstRate = 18;
      const gstAmount = Math.round((amount * gstRate / 100) * 100) / 100;
      const totalAmount = amount + gstAmount;

      const paymentDate = new Date();
      paymentDate.setDate(paymentDate.getDate() - Math.floor(Math.random() * 30));

      const verificationDate = status === 'completed' ? new Date(paymentDate) : null;
      if (verificationDate) {
        verificationDate.setDate(verificationDate.getDate() + Math.floor(Math.random() * 2) + 1);
      }

      const refundDate = isRefunded ? new Date(paymentDate) : null;
      if (refundDate) {
        refundDate.setDate(refundDate.getDate() + Math.floor(Math.random() * 5) + 3);
      }

      payments.push({
        id: Date.now() + i,
        orderId: `ORD-${String(i + 1).padStart(4, '0')}`,
        customerName: customer.name,
        customerEmail: customer.email,
        customerPhone: customer.phone,
        amount: amount,
        paymentType: paymentType,
        paymentMethod: paymentMethods[i % paymentMethods.length],
        status: status,
        transactionId: `TXN-${String(Math.floor(Math.random() * 90000000) + 10000000)}`,
        paymentDate: paymentDate.toISOString().split('T')[0],
        verificationDate: verificationDate ? verificationDate.toISOString().split('T')[0] : null,
        refundDate: refundDate ? refundDate.toISOString().split('T')[0] : null,
        refundReason: isRefunded ? ['Customer requested', 'Wrong product', 'Quality issue', 'Delayed delivery'][Math.floor(Math.random() * 4)] : '',
        notes: '',
        gst: gstRate,
        gstAmount: gstAmount,
        totalAmount: totalAmount,
        invoiceNumber: `INV-${String(Math.floor(Math.random() * 900000) + 100000)}`,
        billingAddress: `${Math.floor(Math.random() * 100) + 1}, Main Street`,
        billingCity: ['Chennai', 'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Kolkata'][i % 6],
        billingState: ['Tamil Nadu', 'Maharashtra', 'Delhi', 'Karnataka', 'Telangana', 'West Bengal'][i % 6],
        billingPincode: String(Math.floor(Math.random() * 900000) + 100000),
        verified: status === 'completed',
        createdAt: paymentDate.toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    return payments;
  };

  const samplePayments = generateSamplePayments();

  // ====== LOAD ======
  useEffect(() => {
    setTimeout(() => { loadPayments(); setIsLoading(false); }, 500);
  }, []);

  const loadPayments = () => {
    const saved = localStorage.getItem('paymentsData');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data?.length) {
          setPayments(data);
          setFilteredPayments(data);
          return;
        }
      } catch (e) {}
    }
    setPayments(samplePayments);
    setFilteredPayments(samplePayments);
    localStorage.setItem('paymentsData', JSON.stringify(samplePayments));
  };

  useEffect(() => {
    let filtered = [...payments];
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(p =>
        p.orderId.toLowerCase().includes(term) ||
        p.customerName.toLowerCase().includes(term) ||
        p.customerEmail.toLowerCase().includes(term) ||
        p.transactionId.toLowerCase().includes(term) ||
        p.invoiceNumber.toLowerCase().includes(term)
      );
    }
    if (activeTab !== 'all') {
      filtered = filtered.filter(p => p.status === activeTab);
    }
    setFilteredPayments(filtered);
  }, [searchTerm, payments, activeTab]);

  // ====== STATS ======
  const stats = {
    total: payments.length,
    completed: payments.filter(p => p.status === 'completed').length,
    pending: payments.filter(p => p.status === 'pending' || p.status === 'processing').length,
    failed: payments.filter(p => p.status === 'failed').length,
    refunded: payments.filter(p => p.status === 'refunded').length,
    totalAmount: payments.reduce((sum, p) => sum + p.totalAmount, 0),
    verified: payments.filter(p => p.verified).length,
    online: payments.filter(p => p.paymentType === 'online').length,
    cod: payments.filter(p => p.paymentType === 'cod').length,
    averageAmount: payments.length > 0 ? payments.reduce((sum, p) => sum + p.totalAmount, 0) / payments.length : 0
  };

  // ====== ADD PAYMENT ======
  const handleAddPayment = () => {
    if (!paymentForm.customerName || !paymentForm.amount || !paymentForm.paymentType) {
      showToast('Please fill all required fields', 'error');
      return;
    }

    setIsAnimating(true);

    const newPayment = {
      id: Date.now(),
      ...paymentForm,
      totalAmount: paymentForm.amount + (paymentForm.gstAmount || 0),
      invoiceNumber: `INV-${String(Math.floor(Math.random() * 900000) + 100000)}`,
      transactionId: `TXN-${String(Math.floor(Math.random() * 90000000) + 10000000)}`,
      verified: paymentForm.status === 'completed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updated = [...payments, newPayment];
    setPayments(updated);
    setFilteredPayments(updated);
    localStorage.setItem('paymentsData', JSON.stringify(updated));
    setShowAddModal(false);
    resetForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Payment added successfully!', 'success');
    }, 300);
  };

  // ====== EDIT PAYMENT ======
  const handleEditPayment = (payment) => {
    setSelectedPayment(payment);
    setPaymentForm(payment);
    setShowEditModal(true);
  };

  const handleUpdatePayment = () => {
    if (!selectedPayment) return;
    
    setIsAnimating(true);

    const updated = payments.map(p => {
      if (p.id === selectedPayment.id) {
        return {
          ...p,
          ...paymentForm,
          totalAmount: paymentForm.amount + (paymentForm.gstAmount || 0),
          updatedAt: new Date().toISOString()
        };
      }
      return p;
    });

    setPayments(updated);
    setFilteredPayments(updated);
    localStorage.setItem('paymentsData', JSON.stringify(updated));
    setShowEditModal(false);
    resetForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Payment updated successfully!', 'success');
    }, 300);
  };

  // ====== DELETE ======
  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this payment?')) return;
    
    const updated = payments.filter(p => p.id !== id);
    setPayments(updated);
    setFilteredPayments(updated);
    localStorage.setItem('paymentsData', JSON.stringify(updated));
    setShowDeleteModal(null);
    showToast('🗑️ Payment deleted!', 'info');
  };

  // ====== VERIFY PAYMENT ======
  const handleVerifyPayment = () => {
    if (!verificationForm.paymentId) {
      showToast('Payment not found', 'error');
      return;
    }

    setIsAnimating(true);

    const updated = payments.map(p => {
      if (p.id === verificationForm.paymentId) {
        return {
          ...p,
          verified: true,
          verificationDate: verificationForm.verificationDate || new Date().toISOString().split('T')[0],
          status: 'completed',
          verifiedBy: verificationForm.verifiedBy || 'Admin',
          notes: verificationForm.notes || p.notes,
          updatedAt: new Date().toISOString()
        };
      }
      return p;
    });

    setPayments(updated);
    setFilteredPayments(updated);
    localStorage.setItem('paymentsData', JSON.stringify(updated));
    setShowVerificationModal(false);
    resetVerificationForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Payment verified successfully!', 'success');
    }, 300);
  };

  // ====== REFUND PAYMENT ======
  const handleRefundPayment = () => {
    if (!refundForm.paymentId || !refundForm.amount || !refundForm.reason) {
      showToast('Please fill all refund fields', 'error');
      return;
    }

    const payment = payments.find(p => p.id === refundForm.paymentId);
    if (!payment) {
      showToast('Payment not found', 'error');
      return;
    }

    if (refundForm.amount > payment.totalAmount) {
      showToast('Refund amount cannot exceed payment amount', 'error');
      return;
    }

    setIsAnimating(true);

    const updated = payments.map(p => {
      if (p.id === refundForm.paymentId) {
        return {
          ...p,
          status: 'refunded',
          refundDate: refundForm.date || new Date().toISOString().split('T')[0],
          refundReason: refundForm.reason,
          refundMethod: refundForm.method,
          refundAmount: refundForm.amount,
          refundNotes: refundForm.notes,
          updatedAt: new Date().toISOString()
        };
      }
      return p;
    });

    setPayments(updated);
    setFilteredPayments(updated);
    localStorage.setItem('paymentsData', JSON.stringify(updated));
    setShowRefundModal(false);
    resetRefundForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('🔄 Refund processed successfully!', 'success');
    }, 300);
  };

  // ====== GENERATE INVOICE ======
  const handleGenerateInvoice = () => {
    if (!selectedPayment) {
      showToast('Please select a payment', 'error');
      return;
    }

    setIsAnimating(true);
    showToast('✅ Invoice generated successfully!', 'success');
    setShowInvoiceModal(false);
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 300);
  };

  // ====== BULK OPERATIONS ======
  const handleBulkDelete = () => {
    if (!selectedIds.length) return;
    if (window.confirm(`Delete ${selectedIds.length} payments?`)) {
      const updated = payments.filter(p => !selectedIds.includes(p.id));
      setPayments(updated);
      setFilteredPayments(updated);
      localStorage.setItem('paymentsData', JSON.stringify(updated));
      setSelectedIds([]);
      setIsBulkMode(false);
      showToast(`🗑️ ${selectedIds.length} payments deleted!`, 'info');
    }
  };

  const handleBulkStatusUpdate = (status) => {
    if (!selectedIds.length) return;
    const updated = payments.map(p => 
      selectedIds.includes(p.id) ? { ...p, status, updatedAt: new Date().toISOString() } : p
    );
    setPayments(updated);
    setFilteredPayments(updated);
    localStorage.setItem('paymentsData', JSON.stringify(updated));
    setSelectedIds([]);
    showToast(`✅ ${selectedIds.length} payments updated!`, 'success');
  };

  // ====== RESET FORMS ======
  const resetForm = () => {
    setPaymentForm({
      orderId: '',
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      amount: 0,
      paymentType: 'online',
      paymentMethod: 'Card',
      status: 'pending',
      transactionId: '',
      paymentDate: new Date().toISOString().split('T')[0],
      verificationDate: '',
      refundDate: '',
      refundReason: '',
      notes: '',
      gst: 18,
      gstAmount: 0,
      totalAmount: 0,
      invoiceNumber: '',
      billingAddress: '',
      billingCity: '',
      billingState: '',
      billingPincode: ''
    });
    setSelectedPayment(null);
  };

  const resetVerificationForm = () => {
    setVerificationForm({
      paymentId: '',
      status: 'verified',
      notes: '',
      verifiedBy: 'Admin',
      verificationDate: new Date().toISOString().split('T')[0]
    });
  };

  const resetRefundForm = () => {
    setRefundForm({
      paymentId: '',
      amount: 0,
      reason: '',
      date: new Date().toISOString().split('T')[0],
      method: 'Bank Transfer',
      notes: ''
    });
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredPayments.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredPayments.map(p => p.id));
    }
  };

  // ====== RENDER PAYMENT GRID - Mobile Optimized ======
  const renderPaymentGrid = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
      {filteredPayments.length === 0 ? (
        <div className="col-span-full text-center py-8 sm:py-12">
          <div className="text-3xl sm:text-4xl mb-2">💳</div>
          <p className="text-gray-400 dark:text-gray-500 text-sm sm:text-base">No payments found</p>
        </div>
      ) : (
        filteredPayments.map((payment) => (
          <div key={payment.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-300">
            
            <div className="p-2.5 sm:p-3 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-gradient-to-r from-emerald-50/50 to-orange-50/50 dark:from-emerald-900/10 dark:to-orange-900/10">
              <div className="flex items-center gap-1.5 sm:gap-2 flex-1 min-w-0">
                {isBulkMode && (
                  <input 
                    type="checkbox" 
                    checked={selectedIds.includes(payment.id)} 
                    onChange={() => toggleSelect(payment.id)} 
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 flex-shrink-0" 
                    onClick={(e) => e.stopPropagation()} 
                  />
                )}
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center text-emerald-600 flex-shrink-0">
                  <DollarSign className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-xs sm:text-sm text-gray-800 dark:text-white truncate">{payment.orderId}</p>
                  <p className="text-[8px] sm:text-[10px] text-gray-400 dark:text-gray-500 truncate">{payment.customerName}</p>
                </div>
              </div>
              <StatusBadge status={payment.status} />
            </div>

            <div className="p-2.5 sm:p-3 space-y-1.5 sm:space-y-2 text-[10px] sm:text-xs">
              <div className="flex items-center justify-between">
                <span className="text-gray-500 dark:text-gray-400">Amount:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">₹{payment.totalAmount.toLocaleString()}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-500 dark:text-gray-400">Type:</span>
                <PaymentTypeBadge type={payment.paymentType} />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-500 dark:text-gray-400">Method:</span>
                <span className="text-gray-600 dark:text-gray-300 truncate max-w-[50%]">{payment.paymentMethod}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-500 dark:text-gray-400">Date:</span>
                <span className="text-gray-600 dark:text-gray-300">{payment.paymentDate}</span>
              </div>

              {payment.verified && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Verified:</span>
                  <span className="text-emerald-600 flex items-center gap-0.5 sm:gap-1">
                    <CheckCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> Yes
                  </span>
                </div>
              )}

              <div className="pt-1.5 sm:pt-2 border-t border-gray-100 dark:border-gray-700 flex items-center gap-0.5 sm:gap-1">
                <button 
                  onClick={() => { setSelectedPayment(payment); setShowVerificationModal(true); setVerificationForm({ ...verificationForm, paymentId: payment.id }); }}
                  className="flex-1 py-0.5 sm:py-1 text-center text-[8px] sm:text-[10px] bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:hover:bg-blue-900/40 rounded transition-all font-medium"
                >
                  <CheckCircle className="w-2 h-2 sm:w-2.5 sm:h-2.5 inline mr-0.5" />Verify
                </button>
                
                {payment.status !== 'refunded' && (
                  <button 
                    onClick={() => { setSelectedPayment(payment); setShowRefundModal(true); setRefundForm({ ...refundForm, paymentId: payment.id, amount: payment.totalAmount }); }}
                    className="flex-1 py-0.5 sm:py-1 text-center text-[8px] sm:text-[10px] bg-purple-50 text-purple-600 hover:bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400 dark:hover:bg-purple-900/40 rounded transition-all font-medium"
                  >
                    <RotateCcw className="w-2 h-2 sm:w-2.5 sm:h-2.5 inline mr-0.5" />Refund
                  </button>
                )}
                
                <button 
                  onClick={() => { setSelectedPayment(payment); setShowInvoiceModal(true); }}
                  className="flex-1 py-0.5 sm:py-1 text-center text-[8px] sm:text-[10px] bg-orange-50 text-orange-600 hover:bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:hover:bg-orange-900/40 rounded transition-all font-medium"
                >
                  <FileText className="w-2 h-2 sm:w-2.5 sm:h-2.5 inline mr-0.5" />Invoice
                </button>
                
                <button 
                  onClick={() => handleEditPayment(payment)} 
                  className="flex-1 py-0.5 sm:py-1 text-center text-[8px] sm:text-[10px] bg-gray-50 text-gray-600 hover:bg-gray-100 dark:bg-gray-700/30 dark:text-gray-400 dark:hover:bg-gray-700/50 rounded transition-all font-medium"
                >
                  <Edit className="w-2 h-2 sm:w-2.5 sm:h-2.5 inline mr-0.5" />Edit
                </button>

                <button 
                  onClick={() => setShowDeleteModal(payment.id)} 
                  className="py-0.5 sm:py-1 px-1.5 sm:px-2 text-center text-[8px] sm:text-[10px] bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 rounded transition-all"
                >
                  <Trash2 className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );

  // ====== RENDER PAYMENT LIST - Mobile Optimized ======
  const renderPaymentList = () => (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-x-auto">
      <table className="w-full text-xs sm:text-sm">
        <thead className="bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 border-b border-gray-200 dark:border-gray-700">
          <tr>
            {isBulkMode && (
              <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left w-6 sm:w-8">
                <input type="checkbox" checked={selectedIds.length === filteredPayments.length && filteredPayments.length > 0} onChange={toggleSelectAll} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
              </th>
            )}
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Order</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden xs:table-cell">Customer</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden sm:table-cell">Type</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden md:table-cell">Method</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden lg:table-cell">Date</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden xl:table-cell">Verified</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-right text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredPayments.length === 0 ? (
            <tr><td colSpan={isBulkMode ? 10 : 9} className="px-2 sm:px-4 py-6 sm:py-8 text-center text-gray-400 dark:text-gray-500 text-sm">No payments found</td></tr>
          ) : (
            filteredPayments.map((payment) => (
              <tr key={payment.id} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gradient-to-r hover:from-emerald-50/30 hover:to-orange-50/30 dark:hover:from-emerald-900/10 dark:hover:to-orange-900/10 transition-all duration-200">
                
                {isBulkMode && (
                  <td className="px-1 sm:px-2 py-1.5 sm:py-2">
                    <input type="checkbox" checked={selectedIds.includes(payment.id)} onChange={() => toggleSelect(payment.id)} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                  </td>
                )}
                
                <td className="px-1 sm:px-2 py-1.5 sm:py-2">
                  <span className="font-medium text-gray-800 dark:text-white text-[8px] sm:text-xs">{payment.orderId}</span>
                  <span className="block text-[6px] sm:text-[8px] text-gray-400 truncate max-w-[40px] sm:max-w-[80px]">{payment.transactionId}</span>
                </td>
                <td className="px-1 sm:px-2 py-1.5 sm:py-2 hidden xs:table-cell">
                  <span className="text-[8px] sm:text-[10px] text-gray-800 dark:text-white truncate max-w-[50px] sm:max-w-[100px] block">{payment.customerName}</span>
                  <span className="text-[6px] sm:text-[8px] text-gray-400 truncate max-w-[50px] sm:max-w-[100px] block">{payment.customerEmail}</span>
                </td>
                <td className="px-1 sm:px-2 py-1.5 sm:py-2">
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400 text-[8px] sm:text-xs">₹{payment.totalAmount.toLocaleString()}</span>
                </td>
                <td className="px-1 sm:px-2 py-1.5 sm:py-2 hidden sm:table-cell">
                  <PaymentTypeBadge type={payment.paymentType} />
                </td>
                <td className="px-1 sm:px-2 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 hidden md:table-cell">{payment.paymentMethod}</td>
                <td className="px-1 sm:px-2 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 hidden lg:table-cell">{payment.paymentDate}</td>
                <td className="px-1 sm:px-2 py-1.5 sm:py-2">
                  <StatusBadge status={payment.status} />
                </td>
                <td className="px-1 sm:px-2 py-1.5 sm:py-2 hidden xl:table-cell">
                  {payment.verified ? (
                    <span className="text-emerald-600 flex items-center gap-0.5 sm:gap-1 text-[8px] sm:text-[10px]">
                      <CheckCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> Yes
                    </span>
                  ) : (
                    <span className="text-orange-500 flex items-center gap-0.5 sm:gap-1 text-[8px] sm:text-[10px]">
                      <AlertCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> No
                    </span>
                  )}
                </td>
                <td className="px-1 sm:px-2 py-1.5 sm:py-2 text-right">
                  <div className="flex items-center justify-end gap-0.5 sm:gap-1">
                    <button onClick={() => { setSelectedPayment(payment); setShowVerificationModal(true); setVerificationForm({ ...verificationForm, paymentId: payment.id }); }} className="p-0.5 sm:p-1 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-all group" title="Verify">
                      <CheckCircle className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-blue-600" />
                    </button>
                    {payment.status !== 'refunded' && (
                      <button onClick={() => { setSelectedPayment(payment); setShowRefundModal(true); setRefundForm({ ...refundForm, paymentId: payment.id, amount: payment.totalAmount }); }} className="p-0.5 sm:p-1 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded transition-all group" title="Refund">
                        <RotateCcw className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-purple-600" />
                      </button>
                    )}
                    <button onClick={() => { setSelectedPayment(payment); setShowInvoiceModal(true); }} className="p-0.5 sm:p-1 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded transition-all group" title="Invoice">
                      <FileText className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-orange-600" />
                    </button>
                    <button onClick={() => handleEditPayment(payment)} className="p-0.5 sm:p-1 hover:bg-gray-50 dark:hover:bg-gray-700 rounded transition-all group" title="Edit">
                      <Edit className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-gray-600" />
                    </button>
                    <button onClick={() => setShowDeleteModal(payment.id)} className="p-0.5 sm:p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-all group" title="Delete">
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

  // ====== RENDER REPORTS WITH ENHANCED CHARTS - Mobile Optimized ======
  const renderReports = () => {
    // Get monthly revenue data
    const getMonthlyRevenue = () => {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const data = {};
      months.forEach(m => data[m] = 0);
      
      payments.forEach(p => {
        if (p.paymentDate && p.status === 'completed') {
          const date = new Date(p.paymentDate);
          const month = months[date.getMonth()];
          if (month) data[month] += p.totalAmount;
        }
      });
      
      return months.map(m => ({ month: m, amount: data[m] || 0 }));
    };

    const monthlyRevenue = getMonthlyRevenue();

    // Get status distribution
    const getStatusDistribution = () => {
      const statuses = ['completed', 'pending', 'processing', 'failed', 'refunded', 'cancelled'];
      return statuses.map(s => ({
        label: s.charAt(0).toUpperCase() + s.slice(1),
        value: payments.filter(p => p.status === s).length,
        color: s === 'completed' ? '#10B981' :
               s === 'pending' ? '#F59E0B' :
               s === 'processing' ? '#3B82F6' :
               s === 'failed' ? '#EF4444' :
               s === 'refunded' ? '#8B5CF6' : '#6B7280'
      }));
    };

    const statusData = getStatusDistribution();

    // Get payment methods distribution
    const getPaymentMethods = () => {
      const methods = {};
      payments.forEach(p => {
        if (p.paymentMethod) {
          methods[p.paymentMethod] = (methods[p.paymentMethod] || 0) + 1;
        }
      });
      return Object.entries(methods).map(([label, value]) => ({ label, value }));
    };

    const methodData = getPaymentMethods();

    // Get top customers by payment amount
    const getTopCustomers = () => {
      const customers = {};
      payments.forEach(p => {
        if (p.customerName && p.status === 'completed') {
          if (!customers[p.customerName]) {
            customers[p.customerName] = { total: 0, count: 0 };
          }
          customers[p.customerName].total += p.totalAmount;
          customers[p.customerName].count += 1;
        }
      });
      return Object.entries(customers)
        .map(([name, data]) => ({ name, total: data.total, count: data.count }))
        .sort((a, b) => b.total - a.total)
        .slice(0, 5);
    };

    const topCustomers = getTopCustomers();

    // Calculate success rate
    const successRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

    // Get refund trend
    const getRefundTrend = () => {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const data = {};
      months.forEach(m => data[m] = 0);
      
      payments.forEach(p => {
        if (p.refundDate) {
          const date = new Date(p.refundDate);
          const month = months[date.getMonth()];
          if (month) data[month] += p.refundAmount || p.totalAmount;
        }
      });
      
      return months.map(m => ({ month: m, amount: data[m] || 0 }));
    };

    const refundTrend = getRefundTrend();

    // ====== CHART COMPONENTS - Mobile Optimized ======

    // Line Chart Component
    const LineChart = ({ data = [], colors = [] }) => {
      const maxValue = Math.max(...data.map(d => d.amount || 0), 1);
      const chartHeight = 100;
      const chartWidth = 250;
      const padding = 12;
      
      const getY = (value) => chartHeight - padding - (value / maxValue) * (chartHeight - padding * 2);
      const getX = (index) => padding + (index / (Math.max(data.length - 1, 1))) * (chartWidth - padding * 2);

      const points = data.map((d, i) => ({
        x: getX(i),
        y: getY(d.amount || 0)
      }));

      return (
        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${chartWidth + padding * 2} ${chartHeight + padding * 2}`} className="w-full h-32 sm:h-36">
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
              const y = padding + (1 - ratio) * (chartHeight - padding * 2);
              return (
                <g key={index}>
                  <line x1={padding} y1={y} x2={chartWidth} y2={y} stroke="#E5E7EB" strokeWidth="0.5" className="dark:stroke-gray-700" />
                  <text x={padding - 4} y={y + 2} textAnchor="end" className="text-[5px] sm:text-[6px] fill-gray-400">
                    ₹{Math.round(maxValue * ratio)}
                  </text>
                </g>
              );
            })}
            <polyline points={points.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke={colors[0] || '#10B981'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            {points.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="2.5" fill={colors[0] || '#10B981'} className="cursor-pointer hover:r-4 transition-all" />
            ))}
            {data.map((d, i) => {
              const x = getX(i);
              return (
                <text key={i} x={x} y={chartHeight + padding + 8} textAnchor="middle" className="text-[5px] sm:text-[6px] fill-gray-400">
                  {d.month}
                </text>
              );
            })}
          </svg>
        </div>
      );
    };

    // Donut Chart Component - Mobile Optimized
    const DonutChart = ({ data = [], colors = [], label = '', centerText = '' }) => {
      const total = data.reduce((sum, d) => sum + (d.value || 0), 0);
      const radius = 50;
      const strokeWidth = 22;
      
      let currentAngle = 0;
      const segments = data.map((item, index) => {
        const percentage = total > 0 ? (item.value || 0) / total * 100 : 0;
        const angle = (percentage / 100) * 360;
        const startAngle = currentAngle;
        const endAngle = currentAngle + angle;
        currentAngle = endAngle;
        
        const startRad = (startAngle - 90) * (Math.PI / 180);
        const endRad = (endAngle - 90) * (Math.PI / 180);
        
        const x1 = 100 + radius * Math.cos(startRad);
        const y1 = 100 + radius * Math.sin(startRad);
        const x2 = 100 + radius * Math.cos(endRad);
        const y2 = 100 + radius * Math.sin(endRad);
        
        const largeArc = angle > 180 ? 1 : 0;
        
        return {
          ...item,
          percentage,
          path: `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
          color: colors[index % colors.length] || '#10B981'
        };
      });

      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 200 200" className="w-32 h-32 sm:w-36 sm:h-36">
            {segments.map((segment, index) => (
              <path
                key={index}
                d={segment.path}
                fill="none"
                stroke={segment.color}
                strokeWidth={strokeWidth}
                className="transition-all duration-500 hover:opacity-80 cursor-pointer"
                strokeLinecap="round"
              />
            ))}
            <circle cx="100" cy="100" r="30" fill="white" className="dark:fill-gray-800" />
            <text x="100" y="95" textAnchor="middle" className="text-base sm:text-lg font-bold fill-gray-800 dark:fill-white">
              {centerText || '0'}
            </text>
            <text x="100" y="115" textAnchor="middle" className="text-[7px] sm:text-[8px] fill-gray-400">
              {label || 'Total'}
            </text>
          </svg>
          <div className="flex flex-wrap justify-center gap-0.5 sm:gap-1 mt-0.5 sm:mt-1">
            {segments.map((segment, index) => (
              <div key={index} className="flex items-center gap-0.5">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full" style={{ backgroundColor: segment.color }} />
                <span className="text-[6px] sm:text-[7px] text-gray-600 dark:text-gray-400 truncate max-w-[30px] sm:max-w-[40px]">
                  {segment.label} ({Math.round(segment.percentage)}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    };

    // Horizontal Bar Chart - Mobile Optimized
    const HorizontalBarChart = ({ data = [], colors = [] }) => {
      const maxValue = Math.max(...data.map(d => d.value || 0), 1);
      
      return (
        <div className="space-y-1 sm:space-y-1.5">
          {data.map((item, index) => {
            const percentage = ((item.value || 0) / maxValue) * 100;
            const color = colors[index % colors.length] || '#10B981';
            
            return (
              <div key={index} className="space-y-0.5">
                <div className="flex justify-between text-[8px] sm:text-[9px]">
                  <span className="text-gray-700 dark:text-gray-300 truncate max-w-[60px] sm:max-w-[100px]">{item.label}</span>
                  <span className="text-gray-500">{item.value}</span>
                </div>
                <div className="w-full h-1.5 sm:h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700 ease-out" style={{ width: `${Math.min(percentage, 100)}%`, backgroundColor: color }} />
                </div>
              </div>
            );
          })}
        </div>
      );
    };

    // Gauge Chart Component - Mobile Optimized
    const GaugeChart = ({ value, max = 100, label = '', color = '#10B981' }) => {
      const percentage = Math.min((value / max) * 100, 100);
      const angle = (percentage / 100) * 180;
      const radians = (angle - 90) * (Math.PI / 180);
      
      const radius = 50;
      const centerX = 100;
      const centerY = 100;
      
      const endX = centerX + radius * Math.cos(radians);
      const endY = centerY + radius * Math.sin(radians);

      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 200 120" className="w-32 h-20 sm:w-40 sm:h-24">
            <path
              d="M 30 105 A 65 65 0 0 1 170 105"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="12"
              className="dark:stroke-gray-700"
            />
            <path
              d={`M 30 105 A 65 65 0 0 1 ${endX} ${endY}`}
              fill="none"
              stroke={color}
              strokeWidth="12"
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
            <text x="100" y="95" textAnchor="middle" className="text-base sm:text-xl font-bold fill-gray-800 dark:fill-white">
              {Math.round(percentage)}%
            </text>
            <text x="100" y="115" textAnchor="middle" className="text-[7px] sm:text-[8px] fill-gray-400">
              {label}
            </text>
          </svg>
        </div>
      );
    };

    return (
      <div className="space-y-3 sm:space-y-4">
        {/* Summary Cards */}
        <div className="grid grid-cols-4 sm:grid-cols-4 gap-2 sm:gap-3">
          {[
            { icon: <DollarSign className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Total Revenue', value: `₹${stats.totalAmount.toLocaleString()}`, color: 'emerald' },
            { icon: <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Completed', value: stats.completed, color: 'emerald' },
            { icon: <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Pending', value: stats.pending, color: 'yellow' },
            { icon: <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Refunded', value: stats.refunded, color: 'purple' }
          ].map((stat, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-2.5 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-300">
              <div className={`w-6 h-6 sm:w-8 sm:h-8 bg-${stat.color}-100 dark:bg-${stat.color}-900/30 rounded-lg flex items-center justify-center text-${stat.color}-600 dark:text-${stat.color}-400`}>
                {stat.icon}
              </div>
              <p className="text-[10px] sm:text-sm font-bold text-gray-800 dark:text-white mt-1 sm:mt-2">{stat.value}</p>
              <p className="text-[8px] sm:text-xs text-gray-400 dark:text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Row 1: Revenue Trend (Line Chart) */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
            <TrendingUpIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500" />
            Revenue Trend
          </h3>
          <LineChart data={monthlyRevenue} colors={['#10B981']} />
        </div>

        {/* Row 2: Status Donut & Payment Methods Bar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <PieChart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500" />
              Status Distribution
            </h3>
            <div className="flex justify-center">
              <DonutChart 
                data={statusData}
                colors={['#10B981', '#F59E0B', '#3B82F6', '#EF4444', '#8B5CF6', '#6B7280']}
                label="Total Payments"
                centerText={stats.total}
              />
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <BarChart3 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500" />
              Payment Methods
            </h3>
            <HorizontalBarChart 
              data={methodData}
              colors={['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#EC4899']}
            />
          </div>
        </div>

        {/* Row 3: Monthly Revenue & Success Rate */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <CalendarIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500" />
              Monthly Revenue
            </h3>
            <LineChart data={monthlyRevenue} colors={['#F59E0B']} />
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <Timer className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500" />
              Success Rate
            </h3>
            <div className="flex justify-center">
              <GaugeChart value={successRate} max={100} label="Payment Success Rate" color="#10B981" />
            </div>
            <div className="mt-1 sm:mt-2 text-center text-[8px] sm:text-xs text-gray-500">
              {stats.completed} successful out of {stats.total} payments
            </div>
          </div>
        </div>

        {/* Row 4: Refund Trend & Top Customers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-500" />
              Refund Trend
            </h3>
            <LineChart data={refundTrend} colors={['#8B5CF6']} />
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-500" />
              Top Customers
            </h3>
            {topCustomers.length > 0 ? (
              <div className="space-y-1.5 sm:space-y-2">
                {topCustomers.map((customer, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700/30 rounded-lg p-1.5 sm:p-2">
                    <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                      <span className="w-4 h-4 sm:w-5 sm:h-5 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-[6px] sm:text-[8px] font-bold text-emerald-600 flex-shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-[8px] sm:text-[10px] text-gray-800 dark:text-white truncate max-w-[60px] sm:max-w-[100px]">{customer.name}</span>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className="text-[8px] sm:text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                        ₹{customer.total.toLocaleString()}
                      </span>
                      <span className="block text-[6px] sm:text-[8px] text-gray-400">{customer.count} payments</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-xs sm:text-sm text-center py-2 sm:py-4">No customer data available</p>
            )}
          </div>
        </div>

        {/* Recent Transactions Table */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-3 sm:p-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500" />
              Recent Transactions
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[8px] sm:text-xs">
              <thead className="bg-gray-50 dark:bg-gray-700/30">
                <tr>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase">Order</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase hidden xs:table-cell">Customer</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase">Amount</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase hidden sm:table-cell">Method</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase hidden md:table-cell">Date</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.slice(0, 8).map((p, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[9px] font-medium text-gray-800 dark:text-white">{p.orderId}</td>
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[9px] text-gray-600 dark:text-gray-300 truncate max-w-[40px] sm:max-w-[80px] hidden xs:table-cell">{p.customerName}</td>
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[9px] font-semibold text-emerald-600">₹{p.totalAmount.toLocaleString()}</td>
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[9px] text-gray-600 dark:text-gray-300 hidden sm:table-cell">{p.paymentMethod}</td>
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[9px] text-gray-500 hidden md:table-cell">{p.paymentDate}</td>
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2"><StatusBadge status={p.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // ====== RENDER CONTENT ======
  const renderViewContent = () => {
    switch(currentView) {
      case 'list':
        return viewMode === 'grid' ? renderPaymentGrid() : renderPaymentList();
      case 'reports':
        return renderReports();
      default:
        return renderPaymentGrid();
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4 sm:space-y-6 mt-14 sm:mt-16 px-2 sm:px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div><div className="h-8 w-40 sm:w-48 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" /></div>
          <div className="h-10 w-full sm:w-32 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-3 sm:p-4 h-16 sm:h-20 animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-5 h-56 sm:h-64 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 sm:space-y-6 mt-14 sm:mt-16 px-2 sm:px-4 pb-20 sm:pb-0">
      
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
              Payment Management
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 dark:text-gray-500 flex items-center gap-2 mt-0.5 sm:mt-1">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-gray-400 truncate">Monitor all payments, verify transactions & manage refunds</span>
          </p>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <button 
            onClick={() => setIsBulkMode(!isBulkMode)} 
            className={`px-3 sm:px-4 py-1.5 sm:py-2 border rounded-lg transition-all text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 whitespace-nowrap ${
              isBulkMode ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">Bulk</span>
          </button>
          <button 
            onClick={() => setShowAddModal(true)} 
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg hover:from-emerald-700 hover:to-orange-600 transition-all flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm shadow-lg shadow-emerald-500/25 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="xs:inline">Add Payment</span>

          </button>
        </div>
      </div>

      {/* ====== STATS ====== */}
      <div className="grid grid-cols-5 sm:grid-cols-5 lg:grid-cols-6 gap-2 sm:gap-3">
        {[
          { icon: <DollarSign className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Total', value: stats.total, color: 'emerald' },
          { icon: <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Completed', value: stats.completed, color: 'emerald' },
          { icon: <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Pending', value: stats.pending, color: 'yellow' },
          { icon: <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Refunded', value: stats.refunded, color: 'purple' },
          { icon: <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Failed', value: stats.failed, color: 'red' }
        ].map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-2.5 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className={`w-6 h-6 sm:w-8 sm:h-8 bg-${stat.color}-100 dark:bg-${stat.color}-900/30 rounded-lg flex items-center justify-center text-${stat.color}-600 dark:text-${stat.color}-400`}>
                {stat.icon}
              </div>
            </div>
            <div className="mt-1 sm:mt-2">
              <p className="text-sm sm:text-xl font-bold text-gray-800 dark:text-white">{stat.value}</p>
              <p className="text-[8px] sm:text-xs text-gray-400 dark:text-gray-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ====== BULK ACTIONS ====== */}
      {isBulkMode && selectedIds.length > 0 && (
        <div className="bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-xl p-3 sm:p-4 border border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3 animate-fadeIn">
          <div className="flex items-center gap-2 sm:gap-3">
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 flex-shrink-0" />
            <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{selectedIds.length} selected</span>
          </div>
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 w-full sm:w-auto">
            <button onClick={() => handleBulkStatusUpdate('completed')} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-[10px] sm:text-xs flex-1 sm:flex-none">✅ Complete</button>
            <button onClick={() => handleBulkStatusUpdate('pending')} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 text-[10px] sm:text-xs flex-1 sm:flex-none">⏳ Pending</button>
            <button onClick={() => handleBulkStatusUpdate('failed')} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-[10px] sm:text-xs flex-1 sm:flex-none">⛔ Failed</button>
            <button onClick={() => handleBulkStatusUpdate('refunded')} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-[10px] sm:text-xs flex-1 sm:flex-none">🔄 Refund</button>
            <button onClick={handleBulkDelete} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-[10px] sm:text-xs flex-1 sm:flex-none">🗑️</button>
            <button onClick={() => { setSelectedIds([]); setIsBulkMode(false); }} className="px-2 sm:px-3 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-[10px] sm:text-xs flex-1 sm:flex-none">✕</button>
          </div>
        </div>
      )}

      {/* ====== VIEW TABS ====== */}
      <div className="flex flex-wrap gap-0.5 sm:gap-1 border-b border-gray-200 dark:border-gray-700 pb-1 sm:pb-2 overflow-x-auto">
        <button
          onClick={() => setCurrentView('list')}
          className={`px-2.5 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
            currentView === 'list'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <CreditCard className="w-3 h-3 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-1" />
          <span className="hidden xs:inline">Payments</span>
          <span className="xs:hidden">Payments</span>
        </button>
        <button
          onClick={() => setCurrentView('reports')}
          className={`px-2.5 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
            currentView === 'reports'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-1" />
          <span className="hidden xs:inline">Reports</span>
          <span className="xs:hidden">Reports</span>
        </button>
      </div>

      {/* ====== SEARCH ====== */}
      {currentView === 'list' && (
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search orders, customers, transactions..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" 
            />
            {searchTerm && <button onClick={() => setSearchTerm('')} className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" /></button>}
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 self-end sm:self-auto">
            <button 
              onClick={() => setViewMode('grid')} 
              className={`p-1.5 sm:p-2.5 border rounded-lg transition-all ${viewMode === 'grid' ? 'bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/30 dark:to-orange-900/30 border-orange-300 text-orange-600' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
              title="Grid View"
            >
              <Grid className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <button 
              onClick={() => setViewMode('table')} 
              className={`p-1.5 sm:p-2.5 border rounded-lg transition-all ${viewMode === 'table' ? 'bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/30 dark:to-orange-900/30 border-orange-300 text-orange-600' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
              title="Table View"
            >
              <List className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ====== TABS ====== */}
      {currentView === 'list' && (
        <div className="flex flex-wrap gap-0.5 sm:gap-1 border-b border-gray-200 dark:border-gray-700 pb-1 sm:pb-2 overflow-x-auto">
          {['all', 'completed', 'pending', 'processing', 'failed', 'refunded', 'cancelled'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
              {tab !== 'all' && (
                <span className="ml-0.5 sm:ml-1 px-1 py-0.5 bg-white/20 rounded-full text-[6px] sm:text-[8px]">
                  {tab === 'completed' ? stats.completed : 
                   tab === 'pending' || tab === 'processing' ? stats.pending :
                   tab === 'failed' ? stats.failed :
                   tab === 'refunded' ? stats.refunded : 0}
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* ====== CONTENT ====== */}
      {renderViewContent()}

      {/* ====== FOOTER ====== */}
      {currentView === 'list' && filteredPayments.length > 0 && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-[10px] sm:text-xs text-gray-400 dark:text-gray-500 border-t border-gray-100 dark:border-gray-700 pt-2 sm:pt-3">
          <span className="flex items-center gap-1.5 sm:gap-2">
            <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-500" />
            Showing <span className="text-emerald-600 font-semibold">{filteredPayments.length}</span> of <span className="text-orange-500 font-semibold">{payments.length}</span>
          </span>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />Total: ₹{stats.totalAmount.toLocaleString()}</span>
          </div>
        </div>
      )}

      {/* ====== MODALS - Mobile Optimized ====== */}

      {/* Add Payment Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start sm:items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto mt-40">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full lg:max-w-2xl max-w-[90%] sm:max-w-[90%] lg:w-3xl flex flex-col border border-orange-200 dark:border-orange-800 my-4 sm:my-8 lg:my-0 max-h-[65vh] ">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm"><Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                Add Payment
              </h3>
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all flex-shrink-0">
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3">
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Customer Name <span className="text-red-500">*</span></label>
                  <input type="text" value={paymentForm.customerName} onChange={(e) => setPaymentForm({ ...paymentForm, customerName: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Customer name" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Email</label>
                  <input type="email" value={paymentForm.customerEmail} onChange={(e) => setPaymentForm({ ...paymentForm, customerEmail: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Email" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Phone</label>
                  <input type="text" value={paymentForm.customerPhone} onChange={(e) => setPaymentForm({ ...paymentForm, customerPhone: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Phone" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Amount <span className="text-red-500">*</span></label>
                  <input type="number" value={paymentForm.amount} onChange={(e) => setPaymentForm({ ...paymentForm, amount: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="0" min="0" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Payment Type <span className="text-red-500">*</span></label>
                  <select value={paymentForm.paymentType} onChange={(e) => setPaymentForm({ ...paymentForm, paymentType: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="online">Online</option>
                    <option value="cod">Cash on Delivery</option>
                    <option value="wallet">Wallet</option>
                    <option value="bank_transfer">Bank Transfer</option>
                    <option value="card">Card</option>
                    <option value="upi">UPI</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Payment Method</label>
                  <select value={paymentForm.paymentMethod} onChange={(e) => setPaymentForm({ ...paymentForm, paymentMethod: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="Card">Card</option>
                    <option value="UPI">UPI</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Wallet">Wallet</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Net Banking">Net Banking</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Status</label>
                  <select value={paymentForm.status} onChange={(e) => setPaymentForm({ ...paymentForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="completed">Completed</option>
                    <option value="failed">Failed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Payment Date</label>
                  <input type="date" value={paymentForm.paymentDate} onChange={(e) => setPaymentForm({ ...paymentForm, paymentDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Order ID</label>
                  <input type="text" value={paymentForm.orderId} onChange={(e) => setPaymentForm({ ...paymentForm, orderId: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="ORD-0001" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={paymentForm.notes} onChange={(e) => setPaymentForm({ ...paymentForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" placeholder="Notes..." />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">GST Rate (%)</label>
                  <input type="number" value={paymentForm.gst} onChange={(e) => setPaymentForm({ ...paymentForm, gst: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="18" min="0" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">GST Amount</label>
                  <input type="number" value={paymentForm.gstAmount} onChange={(e) => setPaymentForm({ ...paymentForm, gstAmount: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="0" min="0" />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-xs sm:text-sm">Cancel</button>
              <button onClick={handleAddPayment} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-xs sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Add Payment'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Payment Modal - Mobile Optimized */}
      {showEditModal && selectedPayment && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start sm:items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto mt-40">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full  max-w-[90%] sm:max-w-[90%] lg:max-w-3xl flex flex-col border border-orange-200 dark:border-orange-800 my-4 sm:my-8 lg:my-0 max-h-[65vh]">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm"><Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                <span className="truncate">Edit Payment - {selectedPayment.orderId}</span>
              </h3>
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all flex-shrink-0">
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3">
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Customer Name <span className="text-red-500">*</span></label>
                  <input type="text" value={paymentForm.customerName} onChange={(e) => setPaymentForm({ ...paymentForm, customerName: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Email</label>
                  <input type="email" value={paymentForm.customerEmail} onChange={(e) => setPaymentForm({ ...paymentForm, customerEmail: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Phone</label>
                  <input type="text" value={paymentForm.customerPhone} onChange={(e) => setPaymentForm({ ...paymentForm, customerPhone: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Amount <span className="text-red-500">*</span></label>
                  <input type="number" value={paymentForm.amount} onChange={(e) => setPaymentForm({ ...paymentForm, amount: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" min="0" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Payment Type <span className="text-red-500">*</span></label>
                  <select value={paymentForm.paymentType} onChange={(e) => setPaymentForm({ ...paymentForm, paymentType: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="online">Online</option>
                    <option value="cod">Cash on Delivery</option>
                    <option value="wallet">Wallet</option>
                    <option value="bank_transfer">Bank Transfer</option>
                    <option value="card">Card</option>
                    <option value="upi">UPI</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Payment Method</label>
                  <select value={paymentForm.paymentMethod} onChange={(e) => setPaymentForm({ ...paymentForm, paymentMethod: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="Card">Card</option>
                    <option value="UPI">UPI</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Wallet">Wallet</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Net Banking">Net Banking</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Status</label>
                  <select value={paymentForm.status} onChange={(e) => setPaymentForm({ ...paymentForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="completed">Completed</option>
                    <option value="failed">Failed</option>
                    <option value="refunded">Refunded</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Payment Date</label>
                  <input type="date" value={paymentForm.paymentDate} onChange={(e) => setPaymentForm({ ...paymentForm, paymentDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Order ID</label>
                  <input type="text" value={paymentForm.orderId} onChange={(e) => setPaymentForm({ ...paymentForm, orderId: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={paymentForm.notes} onChange={(e) => setPaymentForm({ ...paymentForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-xs sm:text-sm">Cancel</button>
              <button onClick={handleUpdatePayment} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-xs sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Update Payment'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Verification Modal - Mobile Optimized */}
      {showVerificationModal && selectedPayment && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start sm:items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto mt-40">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full  max-w-[90%] sm:max-w-[90%] lg:max-w-xl flex flex-col border border-blue-200 dark:border-blue-800 my-4 sm:my-8 lg:my-0 max-h-[65vh] ">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm"><CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                <span className="truncate">Verify Payment - {selectedPayment.orderId}</span>
              </h3>
              <button onClick={() => { setShowVerificationModal(false); resetVerificationForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all flex-shrink-0">
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="space-y-2.5 sm:space-y-3">
                <div className="bg-gray-50 dark:bg-gray-700/30 rounded-lg p-2.5 sm:p-3">
                  <div className="flex justify-between text-[10px] sm:text-xs">
                    <span className="text-gray-500">Amount</span>
                    <span className="font-semibold text-emerald-600">₹{selectedPayment.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-xs mt-0.5 sm:mt-1">
                    <span className="text-gray-500">Transaction</span>
                    <span className="text-gray-800 dark:text-white text-[10px] sm:text-xs truncate max-w-[100px] sm:max-w-[150px]">{selectedPayment.transactionId}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Verification Status</label>
                  <select value={verificationForm.status} onChange={(e) => setVerificationForm({ ...verificationForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="verified">Verified</option>
                    <option value="unverified">Unverified</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Verified By</label>
                  <input type="text" value={verificationForm.verifiedBy} onChange={(e) => setVerificationForm({ ...verificationForm, verifiedBy: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Verification Date</label>
                  <input type="date" value={verificationForm.verificationDate} onChange={(e) => setVerificationForm({ ...verificationForm, verificationDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={verificationForm.notes} onChange={(e) => setVerificationForm({ ...verificationForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" placeholder="Verification notes..." />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowVerificationModal(false); resetVerificationForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-xs sm:text-sm">Cancel</button>
              <button onClick={handleVerifyPayment} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all text-xs sm:text-sm shadow-lg shadow-blue-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Verify Payment'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Refund Modal - Mobile Optimized */}
      {showRefundModal && selectedPayment && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start sm:items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto mt-40">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-[90%] sm:max-w-[90%] lg:max-w-2xl flex flex-col border border-purple-200 dark:border-purple-800 my-4 sm:my-8 lg:my-0 max-h-[65vh]">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm"><RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                <span className="truncate">Refund Payment - {selectedPayment.orderId}</span>
              </h3>
              <button onClick={() => { setShowRefundModal(false); resetRefundForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all flex-shrink-0">
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="space-y-2.5 sm:space-y-3">
                <div className="bg-gray-50 dark:bg-gray-700/30 rounded-lg p-2.5 sm:p-3">
                  <div className="flex justify-between text-[10px] sm:text-xs">
                    <span className="text-gray-500">Total Amount</span>
                    <span className="font-semibold text-emerald-600">₹{selectedPayment.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[10px] sm:text-xs mt-0.5 sm:mt-1">
                    <span className="text-gray-500">Transaction</span>
                    <span className="text-gray-800 dark:text-white text-[10px] sm:text-xs truncate max-w-[100px] sm:max-w-[150px]">{selectedPayment.transactionId}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Refund Amount <span className="text-red-500">*</span></label>
                  <input type="number" value={refundForm.amount} onChange={(e) => setRefundForm({ ...refundForm, amount: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-purple-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="0" min="0" max={selectedPayment.totalAmount} />
                  <p className="text-[8px] sm:text-[10px] text-gray-400 mt-0.5">Max: ₹{selectedPayment.totalAmount.toLocaleString()}</p>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Refund Reason <span className="text-red-500">*</span></label>
                  <select value={refundForm.reason} onChange={(e) => setRefundForm({ ...refundForm, reason: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-purple-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="">Select Reason</option>
                    <option value="Customer requested">Customer requested</option>
                    <option value="Wrong product">Wrong product delivered</option>
                    <option value="Quality issue">Quality issue</option>
                    <option value="Delayed delivery">Delayed delivery</option>
                    <option value="Damaged product">Damaged product</option>
                    <option value="Duplicate payment">Duplicate payment</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Refund Method</label>
                  <select value={refundForm.method} onChange={(e) => setRefundForm({ ...refundForm, method: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-purple-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Wallet">Wallet</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="UPI">UPI</option>
                    <option value="Cash">Cash</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Refund Date</label>
                  <input type="date" value={refundForm.date} onChange={(e) => setRefundForm({ ...refundForm, date: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-purple-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={refundForm.notes} onChange={(e) => setRefundForm({ ...refundForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-purple-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" placeholder="Additional notes..." />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowRefundModal(false); resetRefundForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-xs sm:text-sm">Cancel</button>
              <button onClick={handleRefundPayment} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg font-medium hover:from-purple-700 hover:to-purple-800 transition-all text-xs sm:text-sm shadow-lg shadow-purple-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Process Refund'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invoice Modal - Mobile Optimized */}
      {showInvoiceModal && selectedPayment && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start sm:items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto mt-40">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-[90%] sm:max-w-[90%] lg:max-w-2xl flex flex-col border border-orange-200 dark:border-orange-800 my-4 sm:my-8 lg:my-0 max-h-[65vh]">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm"><FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                <span className="truncate">Invoice - {selectedPayment.invoiceNumber}</span>
              </h3>
              <button onClick={() => { setShowInvoiceModal(false); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all flex-shrink-0">
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
                <div className="text-center border-b border-gray-200 dark:border-gray-700 pb-2 sm:pb-3">
                  <h4 className="text-base sm:text-lg font-bold text-gray-800 dark:text-white">INVOICE</h4>
                  <p className="text-[8px] sm:text-xs text-gray-400">#{selectedPayment.invoiceNumber}</p>
                  <p className="text-[8px] sm:text-xs text-gray-400">{selectedPayment.paymentDate}</p>
                </div>

                <div className="py-2 sm:py-3 border-b border-gray-200 dark:border-gray-700 space-y-0.5 sm:space-y-1">
                  <div className="flex justify-between text-[8px] sm:text-xs">
                    <span className="text-gray-500">Order ID</span>
                    <span className="text-gray-800 dark:text-white font-medium">{selectedPayment.orderId}</span>
                  </div>
                  <div className="flex justify-between text-[8px] sm:text-xs">
                    <span className="text-gray-500">Customer</span>
                    <span className="text-gray-800 dark:text-white truncate max-w-[100px] sm:max-w-[150px]">{selectedPayment.customerName}</span>
                  </div>
                  <div className="flex justify-between text-[8px] sm:text-xs">
                    <span className="text-gray-500">Email</span>
                    <span className="text-gray-800 dark:text-white truncate max-w-[100px] sm:max-w-[150px]">{selectedPayment.customerEmail}</span>
                  </div>
                  <div className="flex justify-between text-[8px] sm:text-xs">
                    <span className="text-gray-500">Phone</span>
                    <span className="text-gray-800 dark:text-white">{selectedPayment.customerPhone}</span>
                  </div>
                </div>

                <div className="py-2 sm:py-3 border-b border-gray-200 dark:border-gray-700 space-y-0.5 sm:space-y-1">
                  <div className="flex justify-between text-[8px] sm:text-xs">
                    <span className="text-gray-500">Amount</span>
                    <span className="text-gray-800 dark:text-white">₹{selectedPayment.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[8px] sm:text-xs">
                    <span className="text-gray-500">GST ({selectedPayment.gst || 18}%)</span>
                    <span className="text-gray-800 dark:text-white">₹{selectedPayment.gstAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[8px] sm:text-xs font-bold">
                    <span className="text-gray-800 dark:text-white">Total</span>
                    <span className="text-emerald-600">₹{selectedPayment.totalAmount.toLocaleString()}</span>
                  </div>
                </div>

                <div className="py-2 sm:py-3 space-y-0.5 sm:space-y-1">
                  <div className="flex justify-between text-[8px] sm:text-xs">
                    <span className="text-gray-500">Payment Method</span>
                    <span className="text-gray-800 dark:text-white">{selectedPayment.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between text-[8px] sm:text-xs">
                    <span className="text-gray-500">Transaction ID</span>
                    <span className="text-gray-800 dark:text-white truncate max-w-[80px] sm:max-w-[150px]">{selectedPayment.transactionId}</span>
                  </div>
                  <div className="flex justify-between text-[8px] sm:text-xs">
                    <span className="text-gray-500">Status</span>
                    <StatusBadge status={selectedPayment.status} />
                  </div>
                </div>

                <div className="text-center border-t border-gray-200 dark:border-gray-700 pt-2 sm:pt-3">
                  <p className="text-[8px] sm:text-[10px] text-gray-400">Thank you for your business!</p>
                  <p className="text-[6px] sm:text-[8px] text-gray-400">This is a system generated invoice</p>
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowInvoiceModal(false); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-xs sm:text-sm">Close</button>
              <button onClick={handleGenerateInvoice} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-all text-xs sm:text-sm shadow-lg shadow-orange-500/25">
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-1" />
                Download
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal - Mobile Optimized */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-red-200 dark:border-red-800 mx-2 sm:mx-0">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center"><AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Delete Payment</h3><p className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-500">This cannot be undone</p></div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Delete this payment record?</p>
            <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
              <button onClick={() => setShowDeleteModal(null)} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-xs sm:text-sm">Cancel</button>
              <button onClick={() => handleDelete(showDeleteModal)} className="flex-1 py-1.5 sm:py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-all text-xs sm:text-sm">Delete</button>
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
      `}</style>
    </div>
  );
};

export default PaymentManagement;