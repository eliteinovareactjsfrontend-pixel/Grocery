// src/Components/admin/inventory/PricingManagement.jsx

import React, { useState, useEffect } from 'react';
import {
  Plus, Search, Edit, Trash2, Grid, List,
  Percent, Tag, DollarSign, Clock, Calendar, Gift,
  Sparkles, Zap, Star, Crown, Users, ShoppingBag,
  CheckCircle, X, ChevronDown, ChevronRight,
  ArrowUp, ArrowDown, TrendingUp, Loader,
  AlertCircle, Info, Eye, Filter, Download,
  Printer, RefreshCw, Settings, Copy, Save,
  Moon, Sun, Bell, Mail, Phone, MapPin,
  Package, Truck, ShoppingCart, Wallet, CreditCard,
  FileText, Clipboard, Layers, Award, Trophy,
  Timer, Heart, ThumbsUp, Users as UsersIcon,
  Calendar as CalendarIcon, Gift as GiftIcon,
  Star as StarIcon, PartyPopper, Rocket
} from 'lucide-react';

// Import ALL product data from your files
import { products as freshProducts } from '../../data/FreshProductsData';
import { products as kitchenProducts } from '../../data/KitchenEssentialsData';
import { products as spicesProducts } from '../../data/SpicesAndDryFruitsData';
import { products as dairyProducts } from '../../data/DairyProductsAndSnacksData';

// Combine all products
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
    <div className="fixed top-20 right-2 sm:right-4 z-[100] max-w-[90%] sm:max-w-sm w-full animate-slideInRight mt-15">
      <div className={`${colors[type]} text-white rounded-xl shadow-2xl p-3 sm:p-4 flex items-center gap-2 sm:gap-3`}>
        <div className="flex-shrink-0">{icons[type]}</div>
        <p className="text-xs sm:text-sm font-medium flex-1">{message}</p>
        <button onClick={onClose} className="hover:bg-white/20 rounded-lg p-1 transition-all">
          <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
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
    expired: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    upcoming: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    live: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    ended: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  };

  return (
    <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] font-medium ${styles[status] || styles.active}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

// ====== OFFER TYPE BADGE ======
const OfferTypeBadge = ({ type }) => {
  const styles = {
    regular: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300',
    discount: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    festival: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    combo: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    bogo: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
    flash_sale: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    membership: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
  };

  const icons = {
    regular: <Tag className="w-2 h-2 sm:w-3 sm:h-3" />,
    discount: <Percent className="w-2 h-2 sm:w-3 sm:h-3" />,
    festival: <Gift className="w-2 h-2 sm:w-3 sm:h-3" />,
    combo: <Layers className="w-2 h-2 sm:w-3 sm:h-3" />,
    bogo: <GiftIcon className="w-2 h-2 sm:w-3 sm:h-3" />,
    flash_sale: <Zap className="w-2 h-2 sm:w-3 sm:h-3" />,
    membership: <Crown className="w-2 h-2 sm:w-3 sm:h-3" />
  };

  return (
    <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] font-medium flex items-center gap-0.5 sm:gap-1 ${styles[type] || styles.regular}`}>
      {icons[type]}
      <span className="hidden sm:inline">{type.charAt(0).toUpperCase() + type.slice(1).replace('_', ' ')}</span>
    </span>
  );
};

// ====== PRICE DISPLAY ======
const PriceDisplay = ({ amount, originalAmount, currency = '₹' }) => {
  const hasDiscount = originalAmount && originalAmount > amount;
  
  return (
    <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
      <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm">
        {currency}{amount.toLocaleString()}
      </span>
      {hasDiscount && (
        <span className="text-[10px] sm:text-sm text-gray-400 line-through">
          {currency}{originalAmount.toLocaleString()}
        </span>
      )}
      {hasDiscount && (
        <span className="text-[8px] sm:text-[10px] bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 px-1 sm:px-1.5 py-0.5 rounded-full">
          -{Math.round(((originalAmount - amount) / originalAmount) * 100)}%
        </span>
      )}
    </div>
  );
};

// ====== MAIN COMPONENT ======
const PricingManagement = () => {
  const [pricing, setPricing] = useState([]);
  const [filteredPricing, setFilteredPricing] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [selectedPricing, setSelectedPricing] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  
  // Filter states
  const [activeTab, setActiveTab] = useState('all');
  const [activeOfferType, setActiveOfferType] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
  const [sortBy, setSortBy] = useState('newest');

  // Pricing Form
  const [pricingForm, setPricingForm] = useState({
    productId: '',
    productName: '',
    basePrice: 0,
    sellingPrice: 0,
    discountType: 'percentage',
    discountValue: 0,
    discountPrice: 0,
    offerType: 'regular',
    offerName: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    status: 'active',
    minQuantity: 1,
    maxQuantity: 100,
    category: '',
    tags: [],
    description: '',
    isFeatured: false,
    isBOGO: false,
    bogoType: 'buy_one_get_one',
    flashSale: false,
    flashSaleEnd: '',
    membershipPricing: false,
    memberPrice: 0,
    tierPricing: [],
    couponCode: '',
    couponDiscount: 0,
    couponType: 'percentage',
    couponUsageLimit: 100,
    couponUsed: 0
  });

  // Discount Form
  const [discountForm, setDiscountForm] = useState({
    type: 'percentage',
    value: 0,
    applyTo: 'all',
    productIds: [],
    categoryIds: [],
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    description: ''
  });

  // Coupon Form
  const [couponForm, setCouponForm] = useState({
    code: '',
    type: 'percentage',
    value: 0,
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    usageLimit: 100,
    used: 0,
    minOrderAmount: 0,
    description: '',
    applicableProducts: 'all'
  });

  // ====== TOAST FUNCTIONS ======
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  // ====== GENERATE SAMPLE PRICING FROM YOUR PRODUCT DATA ======
  const generateSamplePricing = () => {
    const samplePricing = [];
    const offerTypes = ['regular', 'discount', 'festival', 'combo', 'bogo', 'flash_sale', 'membership'];
    const offerNames = [
      'Summer Sale', 'Festival Offer', 'Combo Deal', 'Buy One Get One',
      'Flash Sale', 'Member Exclusive', 'Weekend Special', 'Clearance Sale',
      'New Year Offer', 'Diwali Special', 'Christmas Offer', 'Eid Mubarak'
    ];

    const categories = [...new Set(allProducts.map(p => p.category))];
    const productsToPrice = allProducts.slice(0, 50);

    productsToPrice.forEach((product, index) => {
      const basePrice = product.originalPrice || product.price || Math.floor(Math.random() * 500) + 50;
      
      const hasDiscount = Math.random() > 0.3;
      const discountType = ['percentage', 'fixed'][Math.floor(Math.random() * 2)];
      const discountValue = hasDiscount ? (discountType === 'percentage' 
        ? Math.floor(Math.random() * 30) + 10 
        : Math.floor(Math.random() * 100) + 20) : 0;
      
      let sellingPrice = basePrice;
      if (hasDiscount && discountValue > 0) {
        if (discountType === 'percentage') {
          sellingPrice = Math.round(basePrice * (1 - discountValue / 100));
        } else {
          sellingPrice = basePrice - discountValue;
        }
      }
      sellingPrice = Math.max(sellingPrice, 1);

      const statuses = ['active', 'inactive', 'expired', 'upcoming'];
      const status = statuses[Math.floor(Math.random() * statuses.length)];

      const startDate = new Date();
      startDate.setDate(startDate.getDate() - Math.floor(Math.random() * 30));
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + Math.floor(Math.random() * 60) + 15);

      const isFeatured = Math.random() > 0.7;
      const isBOGO = Math.random() > 0.8;
      const flashSale = Math.random() > 0.85;
      const membershipPricing = Math.random() > 0.7;

      const categoryName = product.category || categories[index % categories.length] || 'General';
      const displayCategory = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);

      samplePricing.push({
        id: Date.now() + index + Math.floor(Math.random() * 1000),
        productId: product.id || `prod-${index}`,
        productName: product.name,
        category: displayCategory,
        basePrice: basePrice,
        sellingPrice: sellingPrice,
        discountType: discountType,
        discountValue: discountValue,
        discountPrice: hasDiscount ? basePrice - sellingPrice : 0,
        offerType: offerTypes[index % offerTypes.length],
        offerName: offerNames[index % offerNames.length],
        startDate: startDate.toISOString().split('T')[0],
        endDate: endDate.toISOString().split('T')[0],
        status: status,
        minQuantity: 1,
        maxQuantity: 100,
        tags: ['popular', 'sale', 'featured'].slice(0, Math.floor(Math.random() * 3) + 1),
        description: `${product.name} - Special pricing offer`,
        isFeatured: isFeatured,
        isBOGO: isBOGO,
        bogoType: isBOGO ? ['buy_one_get_one', 'buy_two_get_one', 'buy_one_get_one_free'][Math.floor(Math.random() * 3)] : null,
        flashSale: flashSale,
        flashSaleEnd: flashSale ? new Date(Date.now() + 3600000 * 24).toISOString().split('T')[0] : null,
        membershipPricing: membershipPricing,
        memberPrice: membershipPricing ? Math.round(sellingPrice * 0.85) : 0,
        tierPricing: [
          { minQty: 5, price: Math.round(sellingPrice * 0.9) },
          { minQty: 10, price: Math.round(sellingPrice * 0.8) },
          { minQty: 25, price: Math.round(sellingPrice * 0.7) }
        ],
        couponCode: Math.random() > 0.7 ? `SAVE${Math.floor(Math.random() * 100)}` : null,
        couponDiscount: Math.floor(Math.random() * 20) + 5,
        couponType: 'percentage',
        couponUsageLimit: 100,
        couponUsed: Math.floor(Math.random() * 30),
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date().toISOString()
      });
    });

    return samplePricing;
  };

  const samplePricing = generateSamplePricing();

  // ====== LOAD ======
  useEffect(() => {
    setTimeout(() => { loadPricing(); setIsLoading(false); }, 500);
  }, []);

  const loadPricing = () => {
    const saved = localStorage.getItem('pricingData');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data?.length) {
          setPricing(data);
          setFilteredPricing(data);
          return;
        }
      } catch (e) {}
    }
    setPricing(samplePricing);
    setFilteredPricing(samplePricing);
    localStorage.setItem('pricingData', JSON.stringify(samplePricing));
  };

  // ====== APPLY FILTERS ======
  useEffect(() => {
    let filtered = [...pricing];
    
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(p =>
        p.productName.toLowerCase().includes(term) ||
        p.offerName.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.tags.some(tag => tag.toLowerCase().includes(term)) ||
        (p.couponCode && p.couponCode.toLowerCase().includes(term))
      );
    }

    if (activeTab !== 'all') {
      if (activeTab === 'featured') {
        filtered = filtered.filter(p => p.isFeatured);
      } else if (activeTab === 'bogo') {
        filtered = filtered.filter(p => p.isBOGO);
      } else if (activeTab === 'flash_sale') {
        filtered = filtered.filter(p => p.flashSale);
      } else {
        filtered = filtered.filter(p => p.status === activeTab);
      }
    }

    if (activeOfferType !== 'all') {
      filtered = filtered.filter(p => p.offerType === activeOfferType);
    }

    if (filterCategory !== 'all') {
      filtered = filtered.filter(p => p.category === filterCategory);
    }

    filtered = filtered.filter(p => 
      p.sellingPrice >= priceRange.min && p.sellingPrice <= priceRange.max
    );

    switch(sortBy) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'oldest':
        filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'price_high':
        filtered.sort((a, b) => b.sellingPrice - a.sellingPrice);
        break;
      case 'price_low':
        filtered.sort((a, b) => a.sellingPrice - b.sellingPrice);
        break;
      case 'discount_high':
        filtered.sort((a, b) => (b.discountValue || 0) - (a.discountValue || 0));
        break;
      default:
        break;
    }

    setFilteredPricing(filtered);
  }, [searchTerm, pricing, activeTab, activeOfferType, filterCategory, priceRange, sortBy]);

  // ====== STATS ======
  const stats = {
    total: pricing.length,
    active: pricing.filter(p => p.status === 'active').length,
    expired: pricing.filter(p => p.status === 'expired').length,
    upcoming: pricing.filter(p => p.status === 'upcoming').length,
    featured: pricing.filter(p => p.isFeatured).length,
    bogo: pricing.filter(p => p.isBOGO).length,
    flashSales: pricing.filter(p => p.flashSale).length,
    membershipPricing: pricing.filter(p => p.membershipPricing).length,
    discount: pricing.filter(p => p.offerType === 'discount').length,
    festival: pricing.filter(p => p.offerType === 'festival').length,
    combo: pricing.filter(p => p.offerType === 'combo').length
  };

  // ====== ADD PRICING ======
  const handleAddPricing = () => {
    if (!pricingForm.productName || !pricingForm.basePrice || !pricingForm.sellingPrice) {
      showToast('Please fill all required fields', 'error');
      return;
    }

    setIsAnimating(true);

    const newPricing = {
      id: Date.now(),
      ...pricingForm,
      discountPrice: pricingForm.basePrice - pricingForm.sellingPrice,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updated = [...pricing, newPricing];
    setPricing(updated);
    setFilteredPricing(updated);
    localStorage.setItem('pricingData', JSON.stringify(updated));
    setShowAddModal(false);
    resetForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Pricing added successfully!', 'success');
    }, 300);
  };

  // ====== EDIT PRICING ======
  const handleEditPricing = (item) => {
    setSelectedPricing(item);
    setPricingForm(item);
    setShowEditModal(true);
  };

  const handleUpdatePricing = () => {
    if (!selectedPricing) return;
    
    setIsAnimating(true);

    const updated = pricing.map(p => {
      if (p.id === selectedPricing.id) {
        return {
          ...p,
          ...pricingForm,
          discountPrice: pricingForm.basePrice - pricingForm.sellingPrice,
          updatedAt: new Date().toISOString()
        };
      }
      return p;
    });

    setPricing(updated);
    setFilteredPricing(updated);
    localStorage.setItem('pricingData', JSON.stringify(updated));
    setShowEditModal(false);
    resetForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Pricing updated successfully!', 'success');
    }, 300);
  };

  // ====== DELETE ======
  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this pricing?')) return;
    
    const updated = pricing.filter(p => p.id !== id);
    setPricing(updated);
    setFilteredPricing(updated);
    localStorage.setItem('pricingData', JSON.stringify(updated));
    setShowDeleteModal(null);
    showToast('🗑️ Pricing deleted!', 'info');
  };

  // ====== BULK OPERATIONS ======
  const handleBulkDelete = () => {
    if (!selectedIds.length) return;
    if (window.confirm(`Delete ${selectedIds.length} items?`)) {
      const updated = pricing.filter(p => !selectedIds.includes(p.id));
      setPricing(updated);
      setFilteredPricing(updated);
      localStorage.setItem('pricingData', JSON.stringify(updated));
      setSelectedIds([]);
      setIsBulkMode(false);
      showToast(`🗑️ ${selectedIds.length} items deleted!`, 'info');
    }
  };

  const handleBulkStatusUpdate = (status) => {
    if (!selectedIds.length) return;
    const updated = pricing.map(p => 
      selectedIds.includes(p.id) ? { ...p, status, updatedAt: new Date().toISOString() } : p
    );
    setPricing(updated);
    setFilteredPricing(updated);
    localStorage.setItem('pricingData', JSON.stringify(updated));
    setSelectedIds([]);
    showToast(`✅ ${selectedIds.length} items updated!`, 'success');
  };

  // ====== TOGGLE FUNCTIONS ======
  const handleToggleStatus = (id) => {
    const item = pricing.find(p => p.id === id);
    if (!item) return;
    
    const newStatus = item.status === 'active' ? 'inactive' : 'active';
    const updated = pricing.map(p => 
      p.id === id ? { ...p, status: newStatus, updatedAt: new Date().toISOString() } : p
    );
    setPricing(updated);
    setFilteredPricing(updated);
    localStorage.setItem('pricingData', JSON.stringify(updated));
    showToast(`✅ Status updated to ${newStatus}!`, 'success');
  };

  const handleToggleFeatured = (id) => {
    const updated = pricing.map(p => 
      p.id === id ? { ...p, isFeatured: !p.isFeatured, updatedAt: new Date().toISOString() } : p
    );
    setPricing(updated);
    setFilteredPricing(updated);
    localStorage.setItem('pricingData', JSON.stringify(updated));
    showToast('✅ Featured status updated!', 'success');
  };

  const handleToggleBOGO = (id) => {
    const updated = pricing.map(p => 
      p.id === id ? { ...p, isBOGO: !p.isBOGO, updatedAt: new Date().toISOString() } : p
    );
    setPricing(updated);
    setFilteredPricing(updated);
    localStorage.setItem('pricingData', JSON.stringify(updated));
    showToast('✅ BOGO status updated!', 'success');
  };

  const handleToggleFlashSale = (id) => {
    const updated = pricing.map(p => 
      p.id === id ? { ...p, flashSale: !p.flashSale, updatedAt: new Date().toISOString() } : p
    );
    setPricing(updated);
    setFilteredPricing(updated);
    localStorage.setItem('pricingData', JSON.stringify(updated));
    showToast('✅ Flash sale status updated!', 'success');
  };

  const handleToggleMembership = (id) => {
    const updated = pricing.map(p => 
      p.id === id ? { ...p, membershipPricing: !p.membershipPricing, updatedAt: new Date().toISOString() } : p
    );
    setPricing(updated);
    setFilteredPricing(updated);
    localStorage.setItem('pricingData', JSON.stringify(updated));
    showToast('✅ Membership pricing updated!', 'success');
  };

  // ====== COUPON FUNCTIONS ======
  const handleGenerateCoupon = () => {
    if (!couponForm.code || !couponForm.value) {
      showToast('Please enter coupon code and value', 'error');
      return;
    }

    setIsAnimating(true);

    const updated = pricing.map(p => {
      if (selectedIds.includes(p.id) || selectedIds.length === 0) {
        return {
          ...p,
          couponCode: couponForm.code,
          couponDiscount: couponForm.value,
          couponType: couponForm.type,
          couponUsageLimit: couponForm.usageLimit,
          couponUsed: 0,
          updatedAt: new Date().toISOString()
        };
      }
      return p;
    });

    setPricing(updated);
    setFilteredPricing(updated);
    localStorage.setItem('pricingData', JSON.stringify(updated));
    setShowCouponModal(false);
    resetCouponForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast(`✅ Coupon ${couponForm.code} generated!`, 'success');
    }, 300);
  };

  // ====== APPLY DISCOUNT ======
  const applyDiscount = () => {
    if (!discountForm.value || !discountForm.startDate || !discountForm.endDate) {
      showToast('Please fill all discount fields', 'error');
      return;
    }

    setIsAnimating(true);

    let updatedPricing = [...pricing];
    
    if (discountForm.applyTo === 'all') {
      updatedPricing = updatedPricing.map(p => {
        let newPrice = p.basePrice;
        if (discountForm.type === 'percentage') {
          newPrice = Math.round(p.basePrice * (1 - discountForm.value / 100));
        } else {
          newPrice = p.basePrice - discountForm.value;
        }
        newPrice = Math.max(newPrice, 1);
        
        return {
          ...p,
          sellingPrice: newPrice,
          discountType: discountForm.type,
          discountValue: discountForm.value,
          discountPrice: p.basePrice - newPrice,
          startDate: discountForm.startDate,
          endDate: discountForm.endDate,
          offerType: 'discount',
          offerName: discountForm.description || 'Discount Offer',
          updatedAt: new Date().toISOString()
        };
      });
    }

    setPricing(updatedPricing);
    setFilteredPricing(updatedPricing);
    localStorage.setItem('pricingData', JSON.stringify(updatedPricing));
    setShowDiscountModal(false);
    resetDiscountForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Discount applied successfully!', 'success');
    }, 300);
  };

  // ====== APPLY FESTIVAL OFFER ======
  const applyFestivalOffer = () => {
    if (!discountForm.value || !discountForm.startDate || !discountForm.endDate) {
      showToast('Please fill all festival offer fields', 'error');
      return;
    }

    setIsAnimating(true);

    const updatedPricing = pricing.map(p => {
      let newPrice = p.basePrice;
      if (discountForm.type === 'percentage') {
        newPrice = Math.round(p.basePrice * (1 - discountForm.value / 100));
      } else {
        newPrice = p.basePrice - discountForm.value;
      }
      newPrice = Math.max(newPrice, 1);
      
      return {
        ...p,
        sellingPrice: newPrice,
        discountType: discountForm.type,
        discountValue: discountForm.value,
        discountPrice: p.basePrice - newPrice,
        startDate: discountForm.startDate,
        endDate: discountForm.endDate,
        offerType: 'festival',
        offerName: discountForm.description || 'Festival Offer',
        updatedAt: new Date().toISOString()
      };
    });

    setPricing(updatedPricing);
    setFilteredPricing(updatedPricing);
    localStorage.setItem('pricingData', JSON.stringify(updatedPricing));
    setShowDiscountModal(false);
    resetDiscountForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('🎉 Festival offer applied successfully!', 'success');
    }, 300);
  };

  // ====== APPLY COMBO OFFER ======
  const applyComboOffer = () => {
    if (!discountForm.value || !discountForm.startDate || !discountForm.endDate) {
      showToast('Please fill all combo offer fields', 'error');
      return;
    }

    setIsAnimating(true);

    const updatedPricing = pricing.map(p => {
      let newPrice = p.basePrice;
      if (discountForm.type === 'percentage') {
        newPrice = Math.round(p.basePrice * (1 - discountForm.value / 100));
      } else {
        newPrice = p.basePrice - discountForm.value;
      }
      newPrice = Math.max(newPrice, 1);
      
      return {
        ...p,
        sellingPrice: newPrice,
        discountType: discountForm.type,
        discountValue: discountForm.value,
        discountPrice: p.basePrice - newPrice,
        startDate: discountForm.startDate,
        endDate: discountForm.endDate,
        offerType: 'combo',
        offerName: discountForm.description || 'Combo Offer',
        updatedAt: new Date().toISOString()
      };
    });

    setPricing(updatedPricing);
    setFilteredPricing(updatedPricing);
    localStorage.setItem('pricingData', JSON.stringify(updatedPricing));
    setShowDiscountModal(false);
    resetDiscountForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('🔄 Combo offer applied successfully!', 'success');
    }, 300);
  };

  // ====== RESET FORMS ======
  const resetForm = () => {
    setPricingForm({
      productId: '',
      productName: '',
      basePrice: 0,
      sellingPrice: 0,
      discountType: 'percentage',
      discountValue: 0,
      discountPrice: 0,
      offerType: 'regular',
      offerName: '',
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      status: 'active',
      minQuantity: 1,
      maxQuantity: 100,
      category: '',
      tags: [],
      description: '',
      isFeatured: false,
      isBOGO: false,
      bogoType: 'buy_one_get_one',
      flashSale: false,
      flashSaleEnd: '',
      membershipPricing: false,
      memberPrice: 0,
      tierPricing: [],
      couponCode: '',
      couponDiscount: 0,
      couponType: 'percentage',
      couponUsageLimit: 100,
      couponUsed: 0
    });
    setSelectedPricing(null);
  };

  const resetDiscountForm = () => {
    setDiscountForm({
      type: 'percentage',
      value: 0,
      applyTo: 'all',
      productIds: [],
      categoryIds: [],
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      description: ''
    });
  };

  const resetCouponForm = () => {
    setCouponForm({
      code: '',
      type: 'percentage',
      value: 0,
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      usageLimit: 100,
      used: 0,
      minOrderAmount: 0,
      description: '',
      applicableProducts: 'all'
    });
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredPricing.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredPricing.map(p => p.id));
    }
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setActiveTab('all');
    setActiveOfferType('all');
    setFilterCategory('all');
    setPriceRange({ min: 0, max: 10000 });
    setSortBy('newest');
  };

  const categories = [...new Set(pricing.map(p => p.category))];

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
              Pricing & Discount
            </span>
          </h2>
          <p className="text-[10px] sm:text-sm text-gray-400 dark:text-gray-500 flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="hidden xs:inline">Manage product pricing, offers, and promotions</span>
          </p>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap w-full sm:w-auto">
          <button 
            onClick={() => setShowFilters(!showFilters)} 
            className={`px-2.5 sm:px-4 py-1.5 sm:py-2 border rounded-lg transition-all text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2 ${
              showFilters ? 'bg-orange-50 border-orange-300 text-orange-600 dark:bg-orange-900/20 dark:border-orange-700 dark:text-orange-400' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <Filter className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Filters</span>
            {(activeTab !== 'all' || activeOfferType !== 'all' || filterCategory !== 'all') && (
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></span>
            )}
          </button>
          <button 
            onClick={() => setIsBulkMode(!isBulkMode)} 
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2"
          >
            <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600" />
            <span className="hidden sm:inline">Bulk</span>
          </button>
          <button 
            onClick={() => setShowCouponModal(true)} 
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2"
          >
            <Tag className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Coupon</span>
          </button>
          <button 
            onClick={() => setShowDiscountModal(true)} 
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 border border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-all text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2"
          >
            <Percent className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Discount</span>
          </button>
          <button 
            onClick={() => setShowAddModal(true)} 
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg hover:from-emerald-700 hover:to-orange-600 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25"
          >
            <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="sm:inline">Add Pricing</span>
          </button>
        </div>
      </div>

      {/* ====== STATS ====== */}
      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3">
        {[
          { icon: <Tag className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Total', value: stats.total, color: 'emerald' },
          { icon: <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Active', value: stats.active, color: 'emerald' },
          { icon: <Star className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Featured', value: stats.featured, color: 'yellow' },
          { icon: <Gift className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'BOGO', value: stats.bogo, color: 'purple' },
          { icon: <Zap className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Flash', value: stats.flashSales, color: 'orange' }
        ].map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:scale-105 transition-all duration-300">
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
        <div className="bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-xl p-3 sm:p-4 border border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-center gap-2 sm:gap-3">
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
            <span className="font-medium text-xs sm:text-sm text-gray-700 dark:text-gray-300">{selectedIds.length} selected</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap w-full sm:w-auto">
            <button onClick={() => handleBulkStatusUpdate('active')} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-[10px] sm:text-sm">Activate</button>
            <button onClick={() => handleBulkStatusUpdate('inactive')} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 text-[10px] sm:text-sm">Deactivate</button>
            <button onClick={() => handleBulkStatusUpdate('expired')} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-[10px] sm:text-sm">Expire</button>
            <button onClick={handleBulkDelete} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-[10px] sm:text-sm">Delete</button>
            <button onClick={() => { setSelectedIds([]); setIsBulkMode(false); }} className="px-2.5 sm:px-4 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-[10px] sm:text-sm">Cancel</button>
          </div>
        </div>
      )}

      {/* ====== FILTERS PANEL ====== */}
      {showFilters && (
        <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-3 sm:p-4 animate-fadeIn">
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <h4 className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1.5 sm:gap-2">
              <Filter className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Filters
            </h4>
            <button onClick={clearAllFilters} className="text-[10px] sm:text-xs text-emerald-600 dark:text-emerald-400 hover:underline">
              Clear All
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
            <div>
              <label className="block text-[8px] sm:text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5">Offer Type</label>
              <select 
                value={activeOfferType} 
                onChange={(e) => setActiveOfferType(e.target.value)}
                className="w-full px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
              >
                <option value="all">All Offers</option>
                <option value="regular">Regular</option>
                <option value="discount">Discount</option>
                <option value="festival">Festival</option>
                <option value="combo">Combo</option>
                <option value="bogo">BOGO</option>
                <option value="flash_sale">Flash Sale</option>
                <option value="membership">Membership</option>
              </select>
            </div>

            <div>
              <label className="block text-[8px] sm:text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5">Category</label>
              <select 
                value={filterCategory} 
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
              >
                <option value="all">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[8px] sm:text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5">Sort By</label>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="price_high">Price High</option>
                <option value="price_low">Price Low</option>
                <option value="discount_high">Discount High</option>
              </select>
            </div>

            <div>
              <label className="block text-[8px] sm:text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5">Min Price</label>
              <input 
                type="number" 
                value={priceRange.min} 
                onChange={(e) => setPriceRange({ ...priceRange, min: Number(e.target.value) })}
                className="w-full px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
                placeholder="0"
                min="0"
              />
            </div>

            <div>
              <label className="block text-[8px] sm:text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5">Max Price</label>
              <input 
                type="number" 
                value={priceRange.max} 
                onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                className="w-full px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
                placeholder="10000"
                min="0"
              />
            </div>
          </div>
        </div>
      )}

      {/* ====== SEARCH & VIEW ====== */}
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
            className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" 
          />
          {searchTerm && <button onClick={() => setSearchTerm('')} className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 p-0.5 sm:p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" /></button>}
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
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

      {/* ====== TABS ====== */}
      <div className="flex flex-wrap gap-1 border-b border-gray-200 dark:border-gray-700 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'all'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          All ({stats.total})
        </button>
        <button
          onClick={() => setActiveTab('active')}
          className={`px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'active'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          ✅ Active ({stats.active})
        </button>
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'upcoming'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          📅 Upcoming ({stats.upcoming})
        </button>
        <button
          onClick={() => setActiveTab('expired')}
          className={`px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'expired'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          ⏰ Expired ({stats.expired})
        </button>
        <button
          onClick={() => setActiveTab('featured')}
          className={`px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'featured'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          ⭐ Featured ({stats.featured})
        </button>
        <button
          onClick={() => setActiveTab('bogo')}
          className={`px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'bogo'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          🎁 BOGO ({stats.bogo})
        </button>
        <button
          onClick={() => setActiveTab('flash_sale')}
          className={`px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
            activeTab === 'flash_sale'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          ⚡ Flash ({stats.flashSales})
        </button>
      </div>

      {/* ====== GRID VIEW ====== */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {filteredPricing.length === 0 ? (
            <div className="col-span-full text-center py-8 sm:py-12">
              <div className="text-3xl sm:text-4xl mb-2">💰</div>
              <p className="text-sm sm:text-base text-gray-400 dark:text-gray-500">No pricing found matching your filters</p>
              <button onClick={clearAllFilters} className="mt-2 text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 hover:underline">
                Clear all filters
              </button>
            </div>
          ) : (
            filteredPricing.map((item) => (
              <div key={item.id} className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-300">
                
                {/* Header */}
                <div className="p-2 sm:p-3 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-gradient-to-r from-emerald-50/50 to-orange-50/50 dark:from-emerald-900/10 dark:to-orange-900/10">
                  <div className="flex items-center gap-1.5 sm:gap-2 flex-1 min-w-0">
                    {isBulkMode && <input type="checkbox" checked={selectedIds.includes(item.id)} onChange={() => toggleSelect(item.id)} className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 flex-shrink-0" onClick={(e) => e.stopPropagation()} />}
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center text-orange-600 flex-shrink-0">
                      <Percent className="w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-xs sm:text-sm text-gray-800 dark:text-white truncate">{item.productName}</p>
                      <p className="text-[8px] sm:text-[10px] text-gray-400 dark:text-gray-500 truncate">{item.category}</p>
                    </div>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                {/* Body */}
                <div className="p-2 sm:p-3 space-y-1.5 sm:space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Price:</span>
                    <PriceDisplay amount={item.sellingPrice} originalAmount={item.basePrice} />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Offer:</span>
                    <OfferTypeBadge type={item.offerType} />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Period:</span>
                    <span className="text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300">{item.startDate} → {item.endDate}</span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-0.5 sm:gap-1">
                    {item.isFeatured && (
                      <span className="px-1 sm:px-1.5 py-0.5 bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-full text-[7px] sm:text-[8px] flex items-center gap-0.5">
                        <Star className="w-2 h-2 sm:w-2.5 sm:h-2.5" /> Featured
                      </span>
                    )}
                    {item.isBOGO && (
                      <span className="px-1 sm:px-1.5 py-0.5 bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 rounded-full text-[7px] sm:text-[8px] flex items-center gap-0.5">
                        <Gift className="w-2 h-2 sm:w-2.5 sm:h-2.5" /> BOGO
                      </span>
                    )}
                    {item.flashSale && (
                      <span className="px-1 sm:px-1.5 py-0.5 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-full text-[7px] sm:text-[8px] flex items-center gap-0.5 animate-pulse">
                        <Zap className="w-2 h-2 sm:w-2.5 sm:h-2.5" /> Flash
                      </span>
                    )}
                    {item.membershipPricing && (
                      <span className="px-1 sm:px-1.5 py-0.5 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-[7px] sm:text-[8px] flex items-center gap-0.5">
                        <Crown className="w-2 h-2 sm:w-2.5 sm:h-2.5" /> Member
                      </span>
                    )}
                    {item.couponCode && (
                      <span className="px-1 sm:px-1.5 py-0.5 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-full text-[7px] sm:text-[8px] flex items-center gap-0.5">
                        <Tag className="w-2 h-2 sm:w-2.5 sm:h-2.5" /> {item.couponCode}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="pt-1.5 sm:pt-2 border-t border-gray-100 dark:border-gray-700 flex items-center gap-0.5 sm:gap-1">
                    <button 
                      onClick={() => handleEditPricing(item)} 
                      className="flex-1 py-1 text-center text-[8px] sm:text-[10px] bg-orange-50 text-orange-600 hover:bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:hover:bg-orange-900/40 rounded transition-all font-medium"
                    >
                      <Edit className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Edit
                    </button>
                    
                    <button 
                      onClick={() => handleToggleStatus(item.id)}
                      className={`flex-1 py-1 text-center text-[8px] sm:text-[10px] transition-all rounded font-medium ${
                        item.status === 'active' 
                          ? 'bg-gray-50 text-gray-600 hover:bg-gray-100 dark:bg-gray-700/30 dark:text-gray-400 dark:hover:bg-gray-700/50' 
                          : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:hover:bg-emerald-900/40'
                      }`}
                    >
                      {item.status === 'active' ? '⛔ Inactive' : '✅ Active'}
                    </button>
                    
                    <button 
                      onClick={() => setShowDeleteModal(item.id)} 
                      className="py-1 px-1.5 sm:px-2 text-center text-[8px] sm:text-[10px] bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 rounded transition-all"
                    >
                      <Trash2 className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    </button>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex items-center gap-0.5 sm:gap-1">
                    <button 
                      onClick={() => handleToggleFeatured(item.id)}
                      className={`flex-1 py-0.5 text-center text-[8px] sm:text-[9px] transition-all rounded font-medium ${
                        item.isFeatured ? 'bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400' : 'bg-gray-50 text-gray-500 dark:bg-gray-700/30 dark:text-gray-400'
                      }`}
                    >
                      <Star className="w-2 h-2 sm:w-2.5 sm:h-2.5 inline mr-0.5" />Star
                    </button>
                    <button 
                      onClick={() => handleToggleBOGO(item.id)}
                      className={`flex-1 py-0.5 text-center text-[8px] sm:text-[9px] transition-all rounded font-medium ${
                        item.isBOGO ? 'bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400' : 'bg-gray-50 text-gray-500 dark:bg-gray-700/30 dark:text-gray-400'
                      }`}
                    >
                      <Gift className="w-2 h-2 sm:w-2.5 sm:h-2.5 inline mr-0.5" />Gift
                    </button>
                    <button 
                      onClick={() => handleToggleFlashSale(item.id)}
                      className={`flex-1 py-0.5 text-center text-[8px] sm:text-[9px] transition-all rounded font-medium ${
                        item.flashSale ? 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' : 'bg-gray-50 text-gray-500 dark:bg-gray-700/30 dark:text-gray-400'
                      }`}
                    >
                      <Zap className="w-2 h-2 sm:w-2.5 sm:h-2.5 inline mr-0.5" />Flash
                    </button>
                    <button 
                      onClick={() => handleToggleMembership(item.id)}
                      className={`flex-1 py-0.5 text-center text-[8px] sm:text-[9px] transition-all rounded font-medium ${
                        item.membershipPricing ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' : 'bg-gray-50 text-gray-500 dark:bg-gray-700/30 dark:text-gray-400'
                      }`}
                    >
                      <Crown className="w-2 h-2 sm:w-2.5 sm:h-2.5 inline mr-0.5" />Crown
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
                      <input type="checkbox" checked={selectedIds.length === filteredPricing.length && filteredPricing.length > 0} onChange={toggleSelectAll} className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                    </th>
                  )}
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Product</th>
                  <th className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
                  <th className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Base</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Sell</th>
                  <th className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Offer</th>
                  <th className="hidden lg:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Period</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Tags</th>
                  <th className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-right text-[8px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPricing.length === 0 ? (
                  <tr><td colSpan={isBulkMode ? 10 : 9} className="px-3 sm:px-4 py-6 sm:py-8 text-center text-gray-400 dark:text-gray-500 text-xs sm:text-sm">No pricing found</td></tr>
                ) : (
                  filteredPricing.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gradient-to-r hover:from-emerald-50/30 hover:to-orange-50/30 dark:hover:from-emerald-900/10 dark:hover:to-orange-900/10 transition-all duration-200">
                      
                      {isBulkMode && (
                        <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                          <input type="checkbox" checked={selectedIds.includes(item.id)} onChange={() => toggleSelect(item.id)} className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                        </td>
                      )}
                      
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                        <span className="font-medium text-gray-800 dark:text-white text-[9px] sm:text-xs">{item.productName}</span>
                        {item.couponCode && (
                          <span className="block text-[7px] sm:text-[8px] text-emerald-600 dark:text-emerald-400">Coupon: {item.couponCode}</span>
                        )}
                      </td>
                      <td className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 truncate max-w-[60px] sm:max-w-none">{item.category}</td>
                      <td className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-500 line-through">₹{item.basePrice.toLocaleString()}</td>
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">₹{item.sellingPrice.toLocaleString()}</td>
                      <td className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2">
                        <OfferTypeBadge type={item.offerType} />
                      </td>
                      <td className="hidden lg:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300">{item.startDate} → {item.endDate}</td>
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                        <div className="flex flex-wrap gap-0.5">
                          {item.isFeatured && <span className="px-1 py-0.5 bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 rounded text-[6px] sm:text-[7px]">⭐</span>}
                          {item.isBOGO && <span className="px-1 py-0.5 bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 rounded text-[6px] sm:text-[7px]">🎁</span>}
                          {item.flashSale && <span className="px-1 py-0.5 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded text-[6px] sm:text-[7px]">⚡</span>}
                          {item.membershipPricing && <span className="px-1 py-0.5 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded text-[6px] sm:text-[7px]">👑</span>}
                        </div>
                      </td>
                      <td className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right">
                        <div className="flex items-center justify-end gap-0.5 sm:gap-1">
                          <button onClick={() => handleEditPricing(item)} className="p-0.5 sm:p-1 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded transition-all group" title="Edit">
                            <Edit className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-orange-600" />
                          </button>
                          <button onClick={() => handleToggleStatus(item.id)} className="p-0.5 sm:p-1 hover:bg-gray-50 dark:hover:bg-gray-700 rounded transition-all group" title="Toggle Status">
                            <RefreshCw className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-emerald-600" />
                          </button>
                          <button onClick={() => setShowDeleteModal(item.id)} className="p-0.5 sm:p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-all group" title="Delete">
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
      {filteredPricing.length > 0 && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-[10px] sm:text-xs text-gray-400 dark:text-gray-500 border-t border-gray-100 dark:border-gray-700 pt-3">
          <span className="flex items-center gap-1 sm:gap-2">
            <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-500" />
            Showing <span className="text-emerald-600 font-semibold">{filteredPricing.length}</span> of <span className="text-orange-500 font-semibold">{pricing.length}</span>
          </span>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-0.5 sm:gap-1"><span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-emerald-500 rounded-full animate-pulse" />Active: {stats.active}</span>
            <span className="flex items-center gap-0.5 sm:gap-1"><span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-orange-500 rounded-full" />Expired: {stats.expired}</span>
            {filteredPricing.length !== pricing.length && (
              <span className="flex items-center gap-0.5 sm:gap-1"><span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-blue-500 rounded-full" />Filtered: {filteredPricing.length}</span>
            )}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* ====== ADD PRICING MODAL - MOBILE RESPONSIVE ====== */}
      {/* ============================================================ */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-40 sm:mt-20">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[90%] lg:max-w-3xl sm:max-w-2xl max-h-[65vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800 animate-scaleIn">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><Plus className="w-3 h-3 sm:w-4 sm:h-4" /></div>
                Add Pricing
              </h3>
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all">
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Product Name <span className="text-red-500">*</span></label>
                  <input type="text" value={pricingForm.productName} onChange={(e) => setPricingForm({ ...pricingForm, productName: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="Enter product name" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Category</label>
                  <input type="text" value={pricingForm.category} onChange={(e) => setPricingForm({ ...pricingForm, category: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="Category" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Offer Type</label>
                  <select value={pricingForm.offerType} onChange={(e) => setPricingForm({ ...pricingForm, offerType: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                    <option value="regular">Regular</option>
                    <option value="discount">Discount</option>
                    <option value="festival">Festival</option>
                    <option value="combo">Combo</option>
                    <option value="bogo">BOGO</option>
                    <option value="flash_sale">Flash Sale</option>
                    <option value="membership">Membership</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Offer Name</label>
                  <input type="text" value={pricingForm.offerName} onChange={(e) => setPricingForm({ ...pricingForm, offerName: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="Offer name" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Base Price <span className="text-red-500">*</span></label>
                  <input type="number" value={pricingForm.basePrice} onChange={(e) => setPricingForm({ ...pricingForm, basePrice: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="0" min="0" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Selling Price <span className="text-red-500">*</span></label>
                  <input type="number" value={pricingForm.sellingPrice} onChange={(e) => setPricingForm({ ...pricingForm, sellingPrice: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="0" min="0" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Start Date</label>
                  <input type="date" value={pricingForm.startDate} onChange={(e) => setPricingForm({ ...pricingForm, startDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">End Date</label>
                  <input type="date" value={pricingForm.endDate} onChange={(e) => setPricingForm({ ...pricingForm, endDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Status</label>
                  <select value={pricingForm.status} onChange={(e) => setPricingForm({ ...pricingForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="upcoming">Upcoming</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Description</label>
                  <textarea value={pricingForm.description} onChange={(e) => setPricingForm({ ...pricingForm, description: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white resize-none" rows="1 sm:rows-2" placeholder="Description..." />
                </div>
                <div className="sm:col-span-2 flex flex-wrap gap-2 sm:gap-3">
                  <label className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                    <input type="checkbox" checked={pricingForm.isFeatured} onChange={(e) => setPricingForm({ ...pricingForm, isFeatured: e.target.checked })} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                    Featured
                  </label>
                  <label className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                    <input type="checkbox" checked={pricingForm.isBOGO} onChange={(e) => setPricingForm({ ...pricingForm, isBOGO: e.target.checked })} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                    BOGO
                  </label>
                  <label className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                    <input type="checkbox" checked={pricingForm.flashSale} onChange={(e) => setPricingForm({ ...pricingForm, flashSale: e.target.checked })} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                    Flash Sale
                  </label>
                  <label className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                    <input type="checkbox" checked={pricingForm.membershipPricing} onChange={(e) => setPricingForm({ ...pricingForm, membershipPricing: e.target.checked })} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                    Membership
                  </label>
                </div>
                {pricingForm.membershipPricing && (
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Member Price</label>
                    <input type="number" value={pricingForm.memberPrice} onChange={(e) => setPricingForm({ ...pricingForm, memberPrice: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="0" min="0" />
                  </div>
                )}
                {pricingForm.isBOGO && (
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">BOGO Type</label>
                    <select value={pricingForm.bogoType} onChange={(e) => setPricingForm({ ...pricingForm, bogoType: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                      <option value="buy_one_get_one">Buy One Get One</option>
                      <option value="buy_two_get_one">Buy Two Get One</option>
                      <option value="buy_one_get_one_free">Buy One Get One Free</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-[10px] sm:text-sm">Cancel</button>
              <button onClick={handleAddPricing} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Add Pricing'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====== EDIT PRICING MODAL ====== */}
      {showEditModal && selectedPricing && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-40 sm:mt-30">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[90%] sm:max-w-2xl lg:max-w-2xl max-h-[65vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800 animate-scaleIn">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><Edit className="w-3 h-3 sm:w-4 sm:h-4" /></div>
                <span className="truncate">Edit - {selectedPricing.productName}</span>
              </h3>
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all">
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Product Name <span className="text-red-500">*</span></label>
                  <input type="text" value={pricingForm.productName} onChange={(e) => setPricingForm({ ...pricingForm, productName: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Category</label>
                  <input type="text" value={pricingForm.category} onChange={(e) => setPricingForm({ ...pricingForm, category: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Offer Type</label>
                  <select value={pricingForm.offerType} onChange={(e) => setPricingForm({ ...pricingForm, offerType: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                    <option value="regular">Regular</option>
                    <option value="discount">Discount</option>
                    <option value="festival">Festival</option>
                    <option value="combo">Combo</option>
                    <option value="bogo">BOGO</option>
                    <option value="flash_sale">Flash Sale</option>
                    <option value="membership">Membership</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Offer Name</label>
                  <input type="text" value={pricingForm.offerName} onChange={(e) => setPricingForm({ ...pricingForm, offerName: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Base Price <span className="text-red-500">*</span></label>
                  <input type="number" value={pricingForm.basePrice} onChange={(e) => setPricingForm({ ...pricingForm, basePrice: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" min="0" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Selling Price <span className="text-red-500">*</span></label>
                  <input type="number" value={pricingForm.sellingPrice} onChange={(e) => setPricingForm({ ...pricingForm, sellingPrice: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" min="0" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Start Date</label>
                  <input type="date" value={pricingForm.startDate} onChange={(e) => setPricingForm({ ...pricingForm, startDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">End Date</label>
                  <input type="date" value={pricingForm.endDate} onChange={(e) => setPricingForm({ ...pricingForm, endDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Status</label>
                  <select value={pricingForm.status} onChange={(e) => setPricingForm({ ...pricingForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="expired">Expired</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Description</label>
                  <textarea value={pricingForm.description} onChange={(e) => setPricingForm({ ...pricingForm, description: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white resize-none" rows="1 sm:rows-2" />
                </div>
                <div className="sm:col-span-2 flex flex-wrap gap-2 sm:gap-3">
                  <label className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                    <input type="checkbox" checked={pricingForm.isFeatured} onChange={(e) => setPricingForm({ ...pricingForm, isFeatured: e.target.checked })} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                    Featured
                  </label>
                  <label className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                    <input type="checkbox" checked={pricingForm.isBOGO} onChange={(e) => setPricingForm({ ...pricingForm, isBOGO: e.target.checked })} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                    BOGO
                  </label>
                  <label className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                    <input type="checkbox" checked={pricingForm.flashSale} onChange={(e) => setPricingForm({ ...pricingForm, flashSale: e.target.checked })} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                    Flash Sale
                  </label>
                  <label className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-gray-700 dark:text-gray-300">
                    <input type="checkbox" checked={pricingForm.membershipPricing} onChange={(e) => setPricingForm({ ...pricingForm, membershipPricing: e.target.checked })} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                    Membership
                  </label>
                </div>
                {pricingForm.membershipPricing && (
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Member Price</label>
                    <input type="number" value={pricingForm.memberPrice} onChange={(e) => setPricingForm({ ...pricingForm, memberPrice: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" min="0" />
                  </div>
                )}
                {pricingForm.isBOGO && (
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">BOGO Type</label>
                    <select value={pricingForm.bogoType} onChange={(e) => setPricingForm({ ...pricingForm, bogoType: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                      <option value="buy_one_get_one">Buy One Get One</option>
                      <option value="buy_two_get_one">Buy Two Get One</option>
                      <option value="buy_one_get_one_free">Buy One Get One Free</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-[10px] sm:text-sm">Cancel</button>
              <button onClick={handleUpdatePricing} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Update'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====== APPLY DISCOUNT / FESTIVAL / COMBO MODAL ====== */}
      {showDiscountModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-40 sm:mt-25">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[90%] sm:max-w-md max-h-[65vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800 animate-scaleIn">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><Percent className="w-3 h-3 sm:w-4 sm:h-4" /></div>
                Apply Offer
              </h3>
              <button onClick={() => { setShowDiscountModal(false); resetDiscountForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all">
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="space-y-2 sm:space-y-3">
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Offer Type</label>
                  <div className="flex gap-1.5 sm:gap-2">
                    <button onClick={() => setDiscountForm({ ...discountForm, description: 'Discount Offer' })} className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-all">Discount</button>
                    <button onClick={() => setDiscountForm({ ...discountForm, description: 'Festival Offer' })} className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all">Festival</button>
                    <button onClick={() => setDiscountForm({ ...discountForm, description: 'Combo Offer' })} className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all">Combo</button>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Discount Type</label>
                  <select value={discountForm.type} onChange={(e) => setDiscountForm({ ...discountForm, type: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Discount Value <span className="text-red-500">*</span></label>
                  <input type="number" value={discountForm.value} onChange={(e) => setDiscountForm({ ...discountForm, value: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="0" min="0" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Apply To</label>
                  <select value={discountForm.applyTo} onChange={(e) => setDiscountForm({ ...discountForm, applyTo: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                    <option value="all">All Products</option>
                    <option value="selected">Selected Products</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Start Date</label>
                  <input type="date" value={discountForm.startDate} onChange={(e) => setDiscountForm({ ...discountForm, startDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">End Date</label>
                  <input type="date" value={discountForm.endDate} onChange={(e) => setDiscountForm({ ...discountForm, endDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Description</label>
                  <textarea value={discountForm.description} onChange={(e) => setDiscountForm({ ...discountForm, description: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white resize-none" rows="1 sm:rows-2" placeholder="Offer description..." />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowDiscountModal(false); resetDiscountForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-[10px] sm:text-sm">Cancel</button>
              <button 
                onClick={() => {
                  if (discountForm.description.includes('Festival')) {
                    applyFestivalOffer();
                  } else if (discountForm.description.includes('Combo')) {
                    applyComboOffer();
                  } else {
                    applyDiscount();
                  }
                }} 
                className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25" 
                disabled={isAnimating}
              >
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Apply Offer'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====== GENERATE COUPON MODAL ====== */}
      {showCouponModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-40 sm:mt-30">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[90%] sm:max-w-md max-h-[70vh] flex flex-col overflow-hidden border border-blue-200 dark:border-blue-800 animate-scaleIn">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><Tag className="w-3 h-3 sm:w-4 sm:h-4" /></div>
                Generate Coupon
              </h3>
              <button onClick={() => { setShowCouponModal(false); resetCouponForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all">
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="space-y-2 sm:space-y-3">
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Coupon Code <span className="text-red-500">*</span></label>
                  <input type="text" value={couponForm.code} onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white uppercase" placeholder="SAVE10" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Discount Type</label>
                  <select value={couponForm.type} onChange={(e) => setCouponForm({ ...couponForm, type: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Discount Value <span className="text-red-500">*</span></label>
                  <input type="number" value={couponForm.value} onChange={(e) => setCouponForm({ ...couponForm, value: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="0" min="0" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Start Date</label>
                  <input type="date" value={couponForm.startDate} onChange={(e) => setCouponForm({ ...couponForm, startDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">End Date</label>
                  <input type="date" value={couponForm.endDate} onChange={(e) => setCouponForm({ ...couponForm, endDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Usage Limit</label>
                  <input type="number" value={couponForm.usageLimit} onChange={(e) => setCouponForm({ ...couponForm, usageLimit: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="100" min="1" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Min Order Amount</label>
                  <input type="number" value={couponForm.minOrderAmount} onChange={(e) => setCouponForm({ ...couponForm, minOrderAmount: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="0" min="0" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Description</label>
                  <textarea value={couponForm.description} onChange={(e) => setCouponForm({ ...couponForm, description: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white resize-none" rows="1 sm:rows-2" placeholder="Coupon description..." />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowCouponModal(false); resetCouponForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-[10px] sm:text-sm">Cancel</button>
              <button onClick={handleGenerateCoupon} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all text-[10px] sm:text-sm shadow-lg shadow-blue-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Generate'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====== DELETE MODAL ====== */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-red-200 dark:border-red-800 animate-scaleIn">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center"><AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Delete Pricing</h3><p className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-500">This cannot be undone</p></div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Delete this pricing item?</p>
            <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
              <button onClick={() => setShowDeleteModal(null)} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-[10px] sm:text-sm">Cancel</button>
              <button onClick={() => handleDelete(showDeleteModal)} className="flex-1 py-1.5 sm:py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-all text-[10px] sm:text-sm">Delete</button>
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

export default PricingManagement;