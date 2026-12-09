// src/Components/admin/inventory/DeliveryManagement.jsx

import React, { useState, useEffect, useRef } from 'react';
import {
  Plus, Search, Edit, Trash2, Grid, List,
  Truck, Package, MapPin, BarChart3, Clock,
  CheckCircle, X, ChevronDown, ChevronRight,
  ArrowUp, ArrowDown, TrendingUp, Loader,
  AlertCircle, Info, Eye, Filter, Download,
  Printer, RefreshCw, Settings, Copy, Save,
  Moon, Sun, Bell, Mail, MapPin as MapPinIcon,
  Package as PackageIcon, Users, Calendar, Clock as ClockIcon,
  DollarSign, Percent, Shield, UserCog, Gift,
  Layers, Move, Box, ClipboardList, ClipboardCheck,
  ShoppingBag, CreditCard, FileText, Tag,
  Star, Crown, Zap, Sparkles, Gift as GiftIcon,
  TrendingUp as TrendingUpIcon, Calendar as CalendarIcon,
  Activity, ArrowRight, ArrowLeft, RotateCcw,
  Globe, Navigation, Compass, Target, Pin,
  Home, Map, Locate, Crosshair,
  Maximize, Minimize, User, Mail as MailIcon,
  Route, Map as MapIcon, Camera, FileCheck,
  Clipboard, UserCheck, UserX, Building, Users as UsersIcon,
  Truck as TruckIcon, Timer, Award, Medal, ThumbsUp,
  MessageCircle, Star as StarIcon, Headphones, ShieldCheck,
  Upload, Image as ImageIcon, PenTool, Signature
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

  const colors = {
    success: 'bg-emerald-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-orange-500'
  };

  return (
    <div className="fixed top-20 right-2 sm:right-4 z-[100] max-w-[90%] sm:max-sm w-full animate-slideInRight mt-15">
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
    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    assigned: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    picked_up: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    in_transit: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    out_for_delivery: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    delivered: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    failed: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    returned: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400',
    cancelled: 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400'
  };

  const icons = {
    pending: <ClockIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    assigned: <UserCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    picked_up: <Package className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    in_transit: <Truck className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    out_for_delivery: <Navigation className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    delivered: <CheckCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    failed: <AlertCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    returned: <RotateCcw className="w-2.5 h-2.5 sm:w-3 sm:h-3" />,
    cancelled: <X className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
  };

  return (
    <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-[10px] font-medium flex items-center gap-0.5 sm:gap-1 ${styles[status] || styles.pending}`}>
      {icons[status]}
      <span className="hidden sm:inline">{status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')}</span>
    </span>
  );
};

// ====== RATING STARS ======
const RatingStars = ({ rating, size = 'sm', onRate, interactive = false }) => {
  const sizes = { sm: 'w-2.5 h-2.5 sm:w-3 sm:h-3', md: 'w-3.5 h-3.5 sm:w-4 sm:h-4', lg: 'w-4 h-4 sm:w-5 sm:h-5', xl: 'w-5 h-5 sm:w-6 sm:h-6' };
  const sizeClass = sizes[size] || sizes.sm;
  
  const handleClick = (star) => {
    if (interactive && onRate) {
      onRate(star);
    }
  };

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <StarIcon 
          key={star} 
          className={`${sizeClass} ${
            star <= Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'
          } ${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : ''}`}
          onClick={() => handleClick(star)}
        />
      ))}
    </div>
  );
};

// ====== MAIN COMPONENT ======
const DeliveryManagement = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [filteredDeliveries, setFilteredDeliveries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [activeTab, setActiveTab] = useState('all');
  const [currentView, setCurrentView] = useState('list');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showTrackingModal, setShowTrackingModal] = useState(false);
  const [showProofModal, setShowProofModal] = useState(false);
  const [showRateModal, setShowRateModal] = useState(false);
  const [selectedDelivery, setSelectedDelivery] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  // Proof image state
  const [proofSignatureData, setProofSignatureData] = useState(null);
  const [proofImageData, setProofImageData] = useState(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const canvasRef = useRef(null);
  const contextRef = useRef(null);
  const fileInputRef = useRef(null);

  // Rating Form
  const [ratingForm, setRatingForm] = useState({
    deliveryId: '',
    rating: 0,
    feedback: '',
    customerName: '',
    orderId: ''
  });

  // Delivery Form
  const [deliveryForm, setDeliveryForm] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    deliveryPartner: '',
    partnerPhone: '',
    assignedDate: new Date().toISOString().split('T')[0],
    estimatedDelivery: '',
    actualDelivery: '',
    status: 'pending',
    trackingNumber: '',
    packageWeight: 0,
    packageDimensions: '',
    deliveryInstructions: '',
    notes: '',
    proofImage: null,
    proofSignature: null,
    rating: 0,
    feedback: '',
    route: []
  });

  // Assign Form
  const [assignForm, setAssignForm] = useState({
    deliveryId: '',
    partnerName: '',
    partnerPhone: '',
    vehicleNumber: '',
    vehicleType: 'bike',
    assignedDate: new Date().toISOString().split('T')[0],
    notes: ''
  });

  // Track Form
  const [trackForm, setTrackForm] = useState({
    deliveryId: '',
    status: '',
    location: '',
    timestamp: new Date().toISOString(),
    notes: ''
  });

  // Proof Form
  const [proofForm, setProofForm] = useState({
    deliveryId: '',
    signature: null,
    image: null,
    notes: '',
    receivedBy: '',
    date: new Date().toISOString().split('T')[0]
  });

  // ====== TOAST FUNCTIONS ======
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  // ====== CANVAS FUNCTIONS FOR SIGNATURE ======
  useEffect(() => {
    if (showProofModal && canvasRef.current) {
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      context.strokeStyle = '#1a1a1a';
      context.lineWidth = 2;
      context.lineCap = 'round';
      context.lineJoin = 'round';
      contextRef.current = context;
    }
  }, [showProofModal]);

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;
    
    contextRef.current.beginPath();
    contextRef.current.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;
    
    contextRef.current.lineTo(x, y);
    contextRef.current.stroke();
  };

  const stopDrawing = () => {
    contextRef.current.closePath();
    setIsDrawing(false);
    const canvas = canvasRef.current;
    const dataUrl = canvas.toDataURL('image/png');
    setProofSignatureData(dataUrl);
    setProofForm(prev => ({ ...prev, signature: dataUrl }));
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);
    setProofSignatureData(null);
    setProofForm(prev => ({ ...prev, signature: null }));
  };

  // ====== IMAGE UPLOAD FUNCTIONS ======
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please select an image file', 'error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast('Image size should be less than 5MB', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const imageData = event.target.result;
      setProofImageData(imageData);
      setProofForm(prev => ({ ...prev, image: imageData }));
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setProofImageData(null);
    setProofForm(prev => ({ ...prev, image: null }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // ====== RATING FUNCTIONS ======
  const handleRateDelivery = (delivery) => {
    setSelectedDelivery(delivery);
    setRatingForm({
      deliveryId: delivery.id,
      rating: delivery.rating || 0,
      feedback: delivery.feedback || '',
      customerName: delivery.customerName,
      orderId: delivery.orderId
    });
    setShowRateModal(true);
  };

  const handleSubmitRating = () => {
    if (!ratingForm.deliveryId) {
      showToast('Invalid delivery', 'error');
      return;
    }

    if (ratingForm.rating === 0) {
      showToast('Please select a rating', 'error');
      return;
    }

    setIsAnimating(true);

    const updated = deliveries.map(d => {
      if (d.id === ratingForm.deliveryId) {
        return {
          ...d,
          rating: ratingForm.rating,
          feedback: ratingForm.feedback,
          updatedAt: new Date().toISOString()
        };
      }
      return d;
    });

    setDeliveries(updated);
    setFilteredDeliveries(updated);
    localStorage.setItem('deliveriesData', JSON.stringify(updated));
    setShowRateModal(false);
    resetRatingForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast(`⭐ Rating submitted: ${ratingForm.rating} stars!`, 'success');
    }, 300);
  };

  // ====== GENERATE SAMPLE DELIVERIES ======
  const generateSampleDeliveries = () => {
    const customers = [
      { name: 'Rajesh Kumar', phone: '+91 98765 43210', email: 'rajesh@email.com' },
      { name: 'Priya Sharma', phone: '+91 87654 32109', email: 'priya@email.com' },
      { name: 'Suresh Singh', phone: '+91 76543 21098', email: 'suresh@email.com' },
      { name: 'Anita Patel', phone: '+91 65432 10987', email: 'anita@email.com' },
      { name: 'Vikram Reddy', phone: '+91 54321 09876', email: 'vikram@email.com' },
      { name: 'Lakshmi Narayanan', phone: '+91 43210 98765', email: 'lakshmi@email.com' },
      { name: 'Amit Kumar', phone: '+91 98765 01234', email: 'amit@email.com' },
      { name: 'Deepa Nair', phone: '+91 87654 56789', email: 'deepa@email.com' }
    ];

    const addresses = [
      '123 Main Road, Anna Nagar', '45 North Street, Andheri East', 
      '78 South Avenue, Gandhipuram', '90 East Lane, Whitefield',
      '56 West Boulevard, Connaught Place', '34 Central Road, Hitech City',
      '12 Park Street, Salt Lake', '89 Lake Road, Adyar'
    ];

    const cities = ['Chennai', 'Mumbai', 'Coimbatore', 'Bangalore', 'Delhi', 'Hyderabad', 'Kolkata', 'Chennai'];
    const states = ['Tamil Nadu', 'Maharashtra', 'Tamil Nadu', 'Karnataka', 'Delhi', 'Telangana', 'West Bengal', 'Tamil Nadu'];
    const pincodes = ['600001', '400001', '641001', '560001', '110001', '500001', '700001', '600002'];

    const partners = ['FastTrack Logistics', 'Speed Delivery', 'QuickShip', 'Rapid Transport', 'Eagle Express', 'Star Delivery'];
    const partnerPhones = ['+91 98765 11111', '+91 87654 22222', '+91 76543 33333', '+91 65432 44444', '+91 54321 55555', '+91 43210 66666'];

    const statuses = ['pending', 'assigned', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered', 'failed', 'returned'];
    const vehicleTypes = ['bike', 'car', 'van', 'truck', 'scooter'];
    const feedbackOptions = [
      'Excellent service! Very professional.',
      'On time delivery, great experience.',
      'Very fast and efficient.',
      'Package arrived in perfect condition.',
      'Good communication throughout.',
      'Delayed but good service overall.',
      'Average experience.',
      'Could be better.'
    ];

    const deliveries = [];

    for (let i = 0; i < 25; i++) {
      const customer = customers[i % customers.length];
      const status = statuses[i % statuses.length];
      const partner = partners[i % partners.length];
      const assignedDate = new Date();
      assignedDate.setDate(assignedDate.getDate() - Math.floor(Math.random() * 10));
      
      const estimatedDate = new Date(assignedDate);
      estimatedDate.setDate(estimatedDate.getDate() + Math.floor(Math.random() * 3) + 1);
      
      const actualDate = status === 'delivered' || status === 'failed' || status === 'returned'
        ? new Date(estimatedDate)
        : null;
      if (actualDate) {
        actualDate.setDate(actualDate.getDate() + Math.floor(Math.random() * 2));
      }

      const hasProof = status === 'delivered' && Math.random() > 0.3;
      const rating = status === 'delivered' ? Math.floor(Math.random() * 5) + 1 : 0;
      const feedback = status === 'delivered' && rating > 0 ? feedbackOptions[Math.floor(Math.random() * feedbackOptions.length)] : '';

      deliveries.push({
        id: Date.now() + i,
        orderId: `ORD-${String(i + 1).padStart(4, '0')}`,
        customerName: customer.name,
        customerPhone: customer.phone,
        customerEmail: customer.email,
        address: addresses[i % addresses.length],
        city: cities[i % cities.length],
        state: states[i % states.length],
        pincode: pincodes[i % pincodes.length],
        deliveryPartner: status !== 'pending' ? partner : '',
        partnerPhone: status !== 'pending' ? partnerPhones[i % partnerPhones.length] : '',
        vehicleNumber: `TN-${String(Math.floor(Math.random() * 90) + 10)}-${String(Math.floor(Math.random() * 9000) + 1000)}`,
        vehicleType: vehicleTypes[i % vehicleTypes.length],
        assignedDate: assignedDate.toISOString().split('T')[0],
        estimatedDelivery: estimatedDate.toISOString().split('T')[0],
        actualDelivery: actualDate ? actualDate.toISOString().split('T')[0] : null,
        status: status,
        trackingNumber: `TRK-${String(Math.floor(Math.random() * 90000) + 10000)}`,
        packageWeight: Math.round((Math.random() * 20 + 1) * 10) / 10,
        packageDimensions: `${Math.floor(Math.random() * 30 + 10)}x${Math.floor(Math.random() * 20 + 10)}x${Math.floor(Math.random() * 15 + 5)} cm`,
        deliveryInstructions: Math.random() > 0.5 ? 'Handle with care' : '',
        notes: '',
        proofImage: hasProof ? `/proof-${i}.jpg` : null,
        proofSignature: hasProof ? `Signature-${i}` : null,
        rating: rating,
        feedback: feedback,
        otp: Math.floor(100000 + Math.random() * 900000).toString(),
        route: [
          { lat: 13.0827 + (Math.random() - 0.5) * 0.1, lng: 80.2707 + (Math.random() - 0.5) * 0.1 },
          { lat: 13.0827 + (Math.random() - 0.5) * 0.1, lng: 80.2707 + (Math.random() - 0.5) * 0.1 },
          { lat: 13.0827 + (Math.random() - 0.5) * 0.1, lng: 80.2707 + (Math.random() - 0.5) * 0.1 }
        ],
        createdAt: assignedDate.toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    return deliveries;
  };

  const sampleDeliveries = generateSampleDeliveries();

  // ====== LOAD ======
  useEffect(() => {
    setTimeout(() => { loadDeliveries(); setIsLoading(false); }, 500);
  }, []);

  const loadDeliveries = () => {
    const saved = localStorage.getItem('deliveriesData');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data?.length) {
          setDeliveries(data);
          setFilteredDeliveries(data);
          return;
        }
      } catch (e) {}
    }
    setDeliveries(sampleDeliveries);
    setFilteredDeliveries(sampleDeliveries);
    localStorage.setItem('deliveriesData', JSON.stringify(sampleDeliveries));
  };

  useEffect(() => {
    let filtered = [...deliveries];
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(d =>
        d.orderId?.toLowerCase().includes(term) ||
        d.customerName?.toLowerCase().includes(term) ||
        d.customerPhone?.includes(term) ||
        d.deliveryPartner?.toLowerCase().includes(term) ||
        d.city?.toLowerCase().includes(term) ||
        d.trackingNumber?.toLowerCase().includes(term)
      );
    }
    if (activeTab !== 'all') {
      filtered = filtered.filter(d => d.status === activeTab);
    }
    setFilteredDeliveries(filtered);
  }, [searchTerm, deliveries, activeTab]);

  // ====== STATS ======
  const stats = {
    total: deliveries.length,
    pending: deliveries.filter(d => d.status === 'pending').length,
    assigned: deliveries.filter(d => d.status === 'assigned').length,
    inTransit: deliveries.filter(d => d.status === 'in_transit' || d.status === 'out_for_delivery').length,
    delivered: deliveries.filter(d => d.status === 'delivered').length,
    failed: deliveries.filter(d => d.status === 'failed' || d.status === 'returned').length,
    onTime: deliveries.filter(d => d.status === 'delivered' && d.actualDelivery <= d.estimatedDelivery).length,
    avgRating: deliveries.reduce((sum, d) => sum + (d.rating || 0), 0) / (deliveries.filter(d => d.rating > 0).length || 1),
    totalRatings: deliveries.filter(d => d.rating > 0).length
  };

  // ====== ADD DELIVERY ======
  const handleAddDelivery = () => {
    if (!deliveryForm.customerName || !deliveryForm.address || !deliveryForm.city) {
      showToast('Please fill all required fields', 'error');
      return;
    }

    setIsAnimating(true);

    const newDelivery = {
      id: Date.now(),
      ...deliveryForm,
      orderId: `ORD-${String(deliveries.length + 1).padStart(4, '0')}`,
      trackingNumber: `TRK-${String(Math.floor(Math.random() * 90000) + 10000)}`,
      otp: Math.floor(100000 + Math.random() * 900000).toString(),
      route: [],
      rating: 0,
      feedback: '',
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updated = [...deliveries, newDelivery];
    setDeliveries(updated);
    setFilteredDeliveries(updated);
    localStorage.setItem('deliveriesData', JSON.stringify(updated));
    setShowAddModal(false);
    resetForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Delivery added successfully!', 'success');
    }, 300);
  };

  // ====== EDIT DELIVERY ======
  const handleEditDelivery = (delivery) => {
    setSelectedDelivery(delivery);
    setDeliveryForm({
      ...delivery,
      orderId: delivery.orderId || ''
    });
    setShowEditModal(true);
  };

  const handleUpdateDelivery = () => {
    if (!selectedDelivery) return;
    
    if (!deliveryForm.customerName || !deliveryForm.address) {
      showToast('Please fill all required fields', 'error');
      return;
    }

    setIsAnimating(true);

    const updated = deliveries.map(d => {
      if (d.id === selectedDelivery.id) {
        return {
          ...d,
          ...deliveryForm,
          updatedAt: new Date().toISOString()
        };
      }
      return d;
    });

    setDeliveries(updated);
    setFilteredDeliveries(updated);
    localStorage.setItem('deliveriesData', JSON.stringify(updated));
    setShowEditModal(false);
    resetForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Delivery updated successfully!', 'success');
    }, 300);
  };

  // ====== DELETE ======
  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this delivery?')) return;
    
    const updated = deliveries.filter(d => d.id !== id);
    setDeliveries(updated);
    setFilteredDeliveries(updated);
    localStorage.setItem('deliveriesData', JSON.stringify(updated));
    setShowDeleteModal(null);
    showToast('🗑️ Delivery deleted!', 'info');
  };

  // ====== ASSIGN DELIVERY PARTNER ======
  const handleAssignPartner = () => {
    if (!assignForm.partnerName || !assignForm.partnerPhone || !assignForm.deliveryId) {
      showToast('Please fill all assignment fields', 'error');
      return;
    }

    setIsAnimating(true);

    const updated = deliveries.map(d => {
      if (d.id === assignForm.deliveryId) {
        return {
          ...d,
          deliveryPartner: assignForm.partnerName,
          partnerPhone: assignForm.partnerPhone,
          vehicleNumber: assignForm.vehicleNumber || d.vehicleNumber,
          vehicleType: assignForm.vehicleType || d.vehicleType,
          assignedDate: assignForm.assignedDate || new Date().toISOString().split('T')[0],
          status: 'assigned',
          notes: assignForm.notes || d.notes,
          updatedAt: new Date().toISOString()
        };
      }
      return d;
    });

    setDeliveries(updated);
    setFilteredDeliveries(updated);
    localStorage.setItem('deliveriesData', JSON.stringify(updated));
    setShowAssignModal(false);
    resetAssignForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Delivery partner assigned successfully!', 'success');
    }, 300);
  };

  // ====== UPDATE TRACKING ======
  const handleUpdateTracking = () => {
    if (!trackForm.deliveryId || !trackForm.status) {
      showToast('Please select status', 'error');
      return;
    }

    setIsAnimating(true);

    const updated = deliveries.map(d => {
      if (d.id === trackForm.deliveryId) {
        return {
          ...d,
          status: trackForm.status,
          notes: trackForm.notes || d.notes,
          updatedAt: new Date().toISOString()
        };
      }
      return d;
    });

    setDeliveries(updated);
    setFilteredDeliveries(updated);
    localStorage.setItem('deliveriesData', JSON.stringify(updated));
    setShowTrackingModal(false);
    resetTrackForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Tracking updated successfully!', 'success');
    }, 300);
  };

  // ====== ADD PROOF OF DELIVERY ======
  const handleAddProof = () => {
    if (!proofForm.deliveryId || !proofForm.receivedBy) {
      showToast('Please fill all proof fields', 'error');
      return;
    }

    if (!proofForm.signature && !proofForm.image) {
      showToast('Please add signature or image proof', 'error');
      return;
    }

    setIsAnimating(true);

    const updated = deliveries.map(d => {
      if (d.id === proofForm.deliveryId) {
        return {
          ...d,
          proofSignature: proofForm.signature || 'Signature captured',
          proofImage: proofForm.image || 'Image captured',
          status: 'delivered',
          actualDelivery: proofForm.date || new Date().toISOString().split('T')[0],
          receivedBy: proofForm.receivedBy,
          notes: proofForm.notes || d.notes,
          updatedAt: new Date().toISOString()
        };
      }
      return d;
    });

    setDeliveries(updated);
    setFilteredDeliveries(updated);
    localStorage.setItem('deliveriesData', JSON.stringify(updated));
    setShowProofModal(false);
    resetProofForm();
    setProofSignatureData(null);
    setProofImageData(null);
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Proof of delivery added successfully!', 'success');
    }, 300);
  };

  // ====== BULK OPERATIONS ======
  const handleBulkDelete = () => {
    if (!selectedIds.length) return;
    if (window.confirm(`Delete ${selectedIds.length} deliveries?`)) {
      const updated = deliveries.filter(d => !selectedIds.includes(d.id));
      setDeliveries(updated);
      setFilteredDeliveries(updated);
      localStorage.setItem('deliveriesData', JSON.stringify(updated));
      setSelectedIds([]);
      setIsBulkMode(false);
      showToast(`🗑️ ${selectedIds.length} deliveries deleted!`, 'info');
    }
  };

  const handleBulkStatusUpdate = (status) => {
    if (!selectedIds.length) return;
    const updated = deliveries.map(d => 
      selectedIds.includes(d.id) ? { ...d, status, updatedAt: new Date().toISOString() } : d
    );
    setDeliveries(updated);
    setFilteredDeliveries(updated);
    localStorage.setItem('deliveriesData', JSON.stringify(updated));
    setSelectedIds([]);
    showToast(`✅ ${selectedIds.length} deliveries updated!`, 'success');
  };

  // ====== RESET FORMS ======
  const resetForm = () => {
    setDeliveryForm({
      customerName: '',
      customerPhone: '',
      customerEmail: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      deliveryPartner: '',
      partnerPhone: '',
      assignedDate: new Date().toISOString().split('T')[0],
      estimatedDelivery: '',
      actualDelivery: '',
      status: 'pending',
      trackingNumber: '',
      packageWeight: 0,
      packageDimensions: '',
      deliveryInstructions: '',
      notes: '',
      proofImage: null,
      proofSignature: null,
      rating: 0,
      feedback: '',
      route: []
    });
    setSelectedDelivery(null);
  };

  const resetAssignForm = () => {
    setAssignForm({
      deliveryId: '',
      partnerName: '',
      partnerPhone: '',
      vehicleNumber: '',
      vehicleType: 'bike',
      assignedDate: new Date().toISOString().split('T')[0],
      notes: ''
    });
  };

  const resetTrackForm = () => {
    setTrackForm({
      deliveryId: '',
      status: '',
      location: '',
      timestamp: new Date().toISOString(),
      notes: ''
    });
  };

  const resetProofForm = () => {
    setProofForm({
      deliveryId: '',
      signature: null,
      image: null,
      notes: '',
      receivedBy: '',
      date: new Date().toISOString().split('T')[0]
    });
  };

  const resetRatingForm = () => {
    setRatingForm({
      deliveryId: '',
      rating: 0,
      feedback: '',
      customerName: '',
      orderId: ''
    });
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredDeliveries.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredDeliveries.map(d => d.id));
    }
  };

  // ====== RENDER REPORTS ======
  const renderReports = () => {
    const onTimeRate = stats.delivered > 0 ? Math.round((stats.onTime / stats.delivered) * 100) : 0;
    const deliveredCount = stats.delivered || 0;
    const pendingCount = stats.pending || 0;
    const failedCount = stats.failed || 0;
    
    const getMonthlyData = () => {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const data = {};
      months.forEach(m => data[m] = 0);
      
      deliveries.forEach(d => {
        if (d.actualDelivery) {
          const date = new Date(d.actualDelivery);
          const month = months[date.getMonth()];
          if (month) data[month] += 1;
        }
      });
      
      return months.map(m => ({ month: m, count: data[m] || 0 }));
    };

    const monthlyData = getMonthlyData();

    const getPartnerStats = () => {
      const partners = {};
      deliveries.forEach(d => {
        if (d.deliveryPartner) {
          if (!partners[d.deliveryPartner]) {
            partners[d.deliveryPartner] = { total: 0, delivered: 0, avgRating: 0, totalRating: 0 };
          }
          partners[d.deliveryPartner].total += 1;
          if (d.status === 'delivered') {
            partners[d.deliveryPartner].delivered += 1;
            if (d.rating) {
              partners[d.deliveryPartner].totalRating += d.rating;
            }
          }
        }
      });
      return Object.entries(partners).map(([name, data]) => ({
        name,
        total: data.total,
        delivered: data.delivered,
        avgRating: data.delivered > 0 ? Math.round((data.totalRating / data.delivered) * 10) / 10 : 0,
        rate: data.total > 0 ? Math.round((data.delivered / data.total) * 100) : 0
      })).sort((a, b) => b.total - a.total);
    };

    const partnerStats = getPartnerStats();

    const getStatusDistribution = () => {
      const statuses = ['pending', 'assigned', 'in_transit', 'out_for_delivery', 'delivered', 'failed', 'returned'];
      return statuses.map(s => ({
        label: s.replace('_', ' '),
        value: deliveries.filter(d => d.status === s).length,
        color: s === 'pending' ? '#F59E0B' :
               s === 'assigned' ? '#3B82F6' :
               s === 'in_transit' ? '#8B5CF6' :
               s === 'out_for_delivery' ? '#F97316' :
               s === 'delivered' ? '#10B981' :
               s === 'failed' ? '#EF4444' : '#6B7280'
      }));
    };

    const statusData = getStatusDistribution();

    const getDeliveryTimeDistribution = () => {
      const ranges = {
        '0-1 hour': 0,
        '1-3 hours': 0,
        '3-6 hours': 0,
        '6-12 hours': 0,
        '12-24 hours': 0,
        '24+ hours': 0
      };
      
      deliveries.forEach(d => {
        if (d.assignedDate && d.actualDelivery) {
          const assigned = new Date(d.assignedDate);
          const delivered = new Date(d.actualDelivery);
          const hours = (delivered - assigned) / (1000 * 60 * 60);
          
          if (hours <= 1) ranges['0-1 hour'] += 1;
          else if (hours <= 3) ranges['1-3 hours'] += 1;
          else if (hours <= 6) ranges['3-6 hours'] += 1;
          else if (hours <= 12) ranges['6-12 hours'] += 1;
          else if (hours <= 24) ranges['12-24 hours'] += 1;
          else ranges['24+ hours'] += 1;
        }
      });
      
      return Object.entries(ranges).map(([label, value]) => ({ label, value }));
    };

    const deliveryTimeData = getDeliveryTimeDistribution();

    // Simple Chart Components
    const DonutChart = ({ data = [], colors = [], label = '', centerText = '' }) => {
      const total = data.reduce((sum, d) => sum + (d.value || 0), 0);
      const radius = 55;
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
        
        const x1 = 80 + radius * Math.cos(startRad);
        const y1 = 80 + radius * Math.sin(startRad);
        const x2 = 80 + radius * Math.cos(endRad);
        const y2 = 80 + radius * Math.sin(endRad);
        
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
          <svg viewBox="0 0 160 160" className="w-32 h-32 sm:w-36 sm:h-36">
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
            <circle cx="80" cy="80" r="28" fill="white" className="dark:fill-gray-800" />
            <text x="80" y="75" textAnchor="middle" className="text-base sm:text-lg font-bold fill-gray-800 dark:fill-white">
              {centerText || '0'}
            </text>
            <text x="80" y="92" textAnchor="middle" className="text-[7px] sm:text-[8px] fill-gray-400">
              {label || 'Total'}
            </text>
          </svg>
          <div className="flex flex-wrap justify-center gap-1 mt-1">
            {segments.map((segment, index) => (
              <div key={index} className="flex items-center gap-0.5">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full" style={{ backgroundColor: segment.color }} />
                <span className="text-[6px] sm:text-[7px] text-gray-600 dark:text-gray-400 truncate max-w-[40px] sm:max-w-none">
                  {segment.label} ({Math.round(segment.percentage)}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    };

    const PieChart = ({ data = [], colors = [], label = '' }) => {
      const total = data.reduce((sum, d) => sum + (d.value || 0), 0);
      const radius = 55;
      
      let currentAngle = 0;
      const segments = data.map((item, index) => {
        const percentage = total > 0 ? (item.value || 0) / total * 100 : 0;
        const angle = (percentage / 100) * 360;
        const startAngle = currentAngle;
        const endAngle = currentAngle + angle;
        currentAngle = endAngle;
        
        const startRad = (startAngle - 90) * (Math.PI / 180);
        const endRad = (endAngle - 90) * (Math.PI / 180);
        
        const x1 = 80 + radius * Math.cos(startRad);
        const y1 = 80 + radius * Math.sin(startRad);
        const x2 = 80 + radius * Math.cos(endRad);
        const y2 = 80 + radius * Math.sin(endRad);
        
        const largeArc = angle > 180 ? 1 : 0;
        
        return {
          ...item,
          percentage,
          path: `M 80 80 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`,
          color: colors[index % colors.length] || '#10B981'
        };
      });

      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 160 160" className="w-32 h-32 sm:w-36 sm:h-36">
            {segments.map((segment, index) => (
              <path
                key={index}
                d={segment.path}
                fill={segment.color}
                className="transition-all duration-500 hover:opacity-80 cursor-pointer"
              />
            ))}
            <circle cx="80" cy="80" r="28" fill="white" className="dark:fill-gray-800" />
            <text x="80" y="75" textAnchor="middle" className="text-base sm:text-lg font-bold fill-gray-800 dark:fill-white">
              {total}
            </text>
            <text x="80" y="92" textAnchor="middle" className="text-[7px] sm:text-[8px] fill-gray-400">
              {label || 'Total'}
            </text>
          </svg>
          <div className="flex flex-wrap justify-center gap-1 mt-1">
            {segments.map((segment, index) => (
              <div key={index} className="flex items-center gap-0.5">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full" style={{ backgroundColor: segment.color }} />
                <span className="text-[6px] sm:text-[7px] text-gray-600 dark:text-gray-400 truncate max-w-[40px] sm:max-w-none">
                  {segment.label} ({Math.round(segment.percentage)}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    };

    const LineChart = ({ data = [], colors = [] }) => {
      const maxValue = Math.max(...data.map(d => d.count || 0), 1);
      const chartHeight = 100;
      const chartWidth = 280;
      const padding = 12;
      
      const getY = (value) => chartHeight - padding - (value / maxValue) * (chartHeight - padding * 2);
      const getX = (index) => padding + (index / (Math.max(data.length - 1, 1))) * (chartWidth - padding * 2);

      const points = data.map((d, i) => ({
        x: getX(i),
        y: getY(d.count || 0)
      }));

      const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

      return (
        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${chartWidth + padding * 2} ${chartHeight + padding * 2}`} className="w-full h-32 sm:h-36">
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
              const y = padding + (1 - ratio) * (chartHeight - padding * 2);
              return (
                <g key={index}>
                  <line x1={padding} y1={y} x2={chartWidth} y2={y} stroke="#E5E7EB" strokeWidth="0.5" className="dark:stroke-gray-700" />
                  <text x={padding - 3} y={y + 2} textAnchor="end" className="text-[5px] sm:text-[6px] fill-gray-400">
                    {Math.round(maxValue * ratio)}
                  </text>
                </g>
              );
            })}
            <polyline points={points.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke={colors[0] || '#10B981'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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
                  <span className="text-gray-700 dark:text-gray-300 truncate max-w-[80px] sm:max-w-[100px]">{item.label}</span>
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

    const GaugeChart = ({ value, max = 100, label = '', color = '#10B981' }) => {
      const percentage = Math.min((value / max) * 100, 100);
      const angle = (percentage / 100) * 180;
      const radians = (angle - 90) * (Math.PI / 180);
      
      const radius = 50;
      const centerX = 80;
      const centerY = 95;
      
      const endX = centerX + radius * Math.cos(radians);
      const endY = centerY + radius * Math.sin(radians);

      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 160 100" className="w-32 h-20 sm:w-40 sm:h-24">
            <path
              d="M 25 90 A 65 65 0 0 1 135 90"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="12"
              className="dark:stroke-gray-700"
            />
            <path
              d={`M 25 90 A 65 65 0 0 1 ${endX} ${endY}`}
              fill="none"
              stroke={color}
              strokeWidth="12"
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
            <text x="80" y="78" textAnchor="middle" className="text-base sm:text-xl font-bold fill-gray-800 dark:fill-white">
              {Math.round(percentage)}%
            </text>
            <text x="80" y="95" textAnchor="middle" className="text-[7px] sm:text-[8px] fill-gray-400">
              {label}
            </text>
          </svg>
        </div>
      );
    };

    return (
      <div className="space-y-3 sm:space-y-4">
        {/* Summary Cards */}
        <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-7 gap-1.5 sm:gap-3">
          {[
            { icon: <Truck className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Total', value: stats.total, color: 'emerald' },
            { icon: <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Delivered', value: stats.delivered, color: 'emerald' },
            { icon: <Navigation className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Transit', value: stats.inTransit, color: 'blue' },
            { icon: <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Failed', value: stats.failed, color: 'red' },
            { icon: <StarIcon className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Avg Rating', value: stats.avgRating.toFixed(1), color: 'yellow' },
            { icon: <StarIcon className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Total Ratings', value: stats.totalRatings, color: 'yellow' },
            { icon: <Shield className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'OTP', value: '1234', color: 'purple' }
          ].map((stat, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-1.5 sm:p-3 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all duration-300">
              <div className={`w-5 h-5 sm:w-7 sm:h-7 bg-${stat.color}-100 dark:bg-${stat.color}-900/30 rounded-lg flex items-center justify-center text-${stat.color}-600 dark:text-${stat.color}-400`}>
                {stat.icon}
              </div>
              <p className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white mt-0.5 sm:mt-1">{stat.value}</p>
              <p className="text-[7px] sm:text-[9px] text-gray-400 dark:text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Delivery Trend */}
        <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
            <TrendingUpIcon className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" />
            Delivery Trend
          </h3>
          <LineChart data={monthlyData} colors={['#10B981']} />
        </div>

        {/* Status & Partners */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <PieChart className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
              Delivery Status
            </h3>
            <div className="flex justify-center">
              <DonutChart 
                data={statusData}
                colors={['#F59E0B', '#3B82F6', '#8B5CF6', '#F97316', '#10B981', '#EF4444', '#6B7280']}
                label="Total Deliveries"
                centerText={stats.total}
              />
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <UsersIcon className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500" />
              Delivery Partners
            </h3>
            {partnerStats.length > 0 ? (
              <div className="space-y-2 sm:space-y-3">
                <HorizontalBarChart 
                  data={partnerStats.map(p => ({ label: p.name, value: p.total }))}
                  colors={['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444']}
                />
                <div className="mt-1 sm:mt-2 space-y-0.5 sm:space-y-1">
                  {partnerStats.map((p, index) => (
                    <div key={index} className="flex justify-between text-[8px] sm:text-[9px] text-gray-500">
                      <span className="truncate max-w-[80px] sm:max-w-none">{p.name}</span>
                      <span>⭐ {p.avgRating.toFixed(1)} • {p.rate}%</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-gray-400 text-xs sm:text-sm text-center py-3 sm:py-4">No partners assigned</p>
            )}
          </div>
        </div>

        {/* Monthly & On-Time */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <CalendarIcon className="w-3 h-3 sm:w-4 sm:h-4 text-orange-500" />
              Monthly Deliveries
            </h3>
            <LineChart data={monthlyData} colors={['#F59E0B']} />
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <Timer className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" />
              On-Time Rate
            </h3>
            <div className="flex justify-center">
              <GaugeChart value={onTimeRate} max={100} label="On-Time Delivery" color="#10B981" />
            </div>
          </div>
        </div>

        {/* Rating & Delivery Time */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <StarIcon className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
              Average Rating
            </h3>
            <div className="flex justify-center">
              <GaugeChart value={stats.avgRating * 20} max={100} label={`${stats.avgRating.toFixed(1)} / 5.0`} color="#F59E0B" />
            </div>
            <div className="mt-1 sm:mt-2 text-center text-[10px] sm:text-xs text-gray-500">
              Based on {stats.totalRatings} ratings
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <ClockIcon className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
              Delivery Time Distribution
            </h3>
            <HorizontalBarChart 
              data={deliveryTimeData}
              colors={['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#F97316', '#EF4444']}
            />
          </div>
        </div>

        {/* Recent Deliveries Table */}
        <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-2 sm:p-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <Activity className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" />
              Recent Deliveries
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full  text-xs">
              <thead className="bg-gray-50 dark:bg-gray-700/30">
                <tr>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase">Order</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase">Customer</th>
                  <th className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase">Partner</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase">Status</th>
                  <th className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase">Date</th>
                  <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase">Rating</th>
                </tr>
              </thead>
              <tbody>
                {deliveries.slice(0, 6).map((d, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30">
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[9px] font-medium text-gray-800 dark:text-white">{d.orderId}</td>
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[9px] text-gray-600 dark:text-gray-300 truncate max-w-[60px] sm:max-w-none">{d.customerName}</td>
                    <td className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[9px] text-gray-600 dark:text-gray-300 truncate max-w-[60px]">{d.deliveryPartner || '—'}</td>
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2"><StatusBadge status={d.status} /></td>
                    <td className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[9px] text-gray-500">{d.actualDelivery || d.assignedDate}</td>
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2"><RatingStars rating={d.rating || 0} size="sm" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // ====== RENDER DELIVERY GRID ======
  const renderDeliveryGrid = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
      {filteredDeliveries.length === 0 ? (
        <div className="col-span-full text-center py-8 sm:py-12">
          <div className="text-3xl sm:text-4xl mb-2">🚚</div>
          <p className="text-sm sm:text-base text-gray-400 dark:text-gray-500">No deliveries found</p>
        </div>
      ) : (
        filteredDeliveries.map((delivery) => {
          const isDelivered = delivery.status === 'delivered';
          const hasRating = delivery.rating > 0;

          return (
            <div key={delivery.id} className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-300">
              
              <div className="p-2 sm:p-3 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-gradient-to-r from-emerald-50/50 to-orange-50/50 dark:from-emerald-900/10 dark:to-orange-900/10">
                <div className="flex items-center gap-1.5 sm:gap-2 flex-1 min-w-0">
                  {isBulkMode && <input type="checkbox" checked={selectedIds.includes(delivery.id)} onChange={() => toggleSelect(delivery.id)} className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 flex-shrink-0" onClick={(e) => e.stopPropagation()} />}
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center text-emerald-600 flex-shrink-0">
                    <Truck className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-xs sm:text-sm text-gray-800 dark:text-white truncate">{delivery.orderId}</p>
                    <p className="text-[8px] sm:text-[10px] text-gray-400 dark:text-gray-500 truncate">{delivery.customerName}</p>
                  </div>
                </div>
                <StatusBadge status={delivery.status} />
              </div>

              <div className="p-2 sm:p-3 space-y-1.5 sm:space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Customer:</span>
                  <span className="font-medium text-gray-700 dark:text-gray-300 text-[8px] sm:text-xs truncate max-w-[80px] sm:max-w-[120px]">{delivery.customerName}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Location:</span>
                  <span className="text-gray-600 dark:text-gray-300 text-[8px] sm:text-xs truncate max-w-[80px] sm:max-w-[120px]">{delivery.city}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Partner:</span>
                  <span className="text-gray-600 dark:text-gray-300 text-[8px] sm:text-xs truncate max-w-[80px] sm:max-w-[120px]">{delivery.deliveryPartner || 'Not assigned'}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Delivery:</span>
                  <span className="text-gray-600 dark:text-gray-300 text-[8px] sm:text-xs">{delivery.estimatedDelivery || 'N/A'}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">OTP:</span>
                  <span className="text-gray-600 dark:text-gray-300 text-[8px] sm:text-xs font-mono">{delivery.otp || 'N/A'}</span>
                </div>

                {isDelivered && (
                  <div className="flex items-center justify-between">
                    <span className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Rating:</span>
                    <div className="flex items-center gap-1">
                      <RatingStars rating={delivery.rating || 0} size="sm" />
                      {hasRating && delivery.feedback && (
                        <span className="text-[7px] sm:text-[8px] text-gray-400 truncate max-w-[40px] sm:max-w-[60px]" title={delivery.feedback}>
                          "{delivery.feedback}"
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div className="pt-1.5 sm:pt-2 border-t border-gray-100 dark:border-gray-700 flex items-center gap-0.5 sm:gap-1 flex-wrap">
                  <button 
                    onClick={() => { setSelectedDelivery(delivery); setShowTrackingModal(true); setTrackForm({ ...trackForm, deliveryId: delivery.id, status: delivery.status }); }}
                    className="flex-1 py-1 text-center text-[7px] sm:text-[10px] bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:hover:bg-blue-900/40 rounded transition-all font-medium"
                  >
                    <Truck className="w-2 h-2 sm:w-3 sm:h-3 inline mr-0.5" />Track
                  </button>
                  
                  {delivery.status === 'pending' && (
                    <button 
                      onClick={() => { setSelectedDelivery(delivery); setShowAssignModal(true); setAssignForm({ ...assignForm, deliveryId: delivery.id }); }}
                      className="flex-1 py-1 text-center text-[7px] sm:text-[10px] bg-purple-50 text-purple-600 hover:bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400 dark:hover:bg-purple-900/40 rounded transition-all font-medium"
                    >
                      <UserCheck className="w-2 h-2 sm:w-3 sm:h-3 inline mr-0.5" />Assign
                    </button>
                  )}
                  
                  {delivery.status !== 'delivered' && delivery.status !== 'failed' && delivery.status !== 'returned' && delivery.status !== 'cancelled' && (
                    <button 
                      onClick={() => { setSelectedDelivery(delivery); setShowProofModal(true); setProofForm({ ...proofForm, deliveryId: delivery.id }); }}
                      className="flex-1 py-1 text-center text-[7px] sm:text-[10px] bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:hover:bg-emerald-900/40 rounded transition-all font-medium"
                    >
                      <Camera className="w-2 h-2 sm:w-3 sm:h-3 inline mr-0.5" />Proof
                    </button>
                  )}
                  
                  {isDelivered && !hasRating && (
                    <button 
                      onClick={() => handleRateDelivery(delivery)}
                      className="flex-1 py-1 text-center text-[7px] sm:text-[10px] bg-yellow-50 text-yellow-600 hover:bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400 dark:hover:bg-yellow-900/40 rounded transition-all font-medium"
                    >
                      <Star className="w-2 h-2 sm:w-3 sm:h-3 inline mr-0.5" />Rate
                    </button>
                  )}
                  
                  {isDelivered && hasRating && (
                    <button 
                      onClick={() => handleRateDelivery(delivery)}
                      className="flex-1 py-1 text-center text-[7px] sm:text-[10px] bg-yellow-50 text-yellow-600 hover:bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400 dark:hover:bg-yellow-900/40 rounded transition-all font-medium"
                    >
                      <Star className="w-2 h-2 sm:w-3 sm:h-3 inline mr-0.5" />Re-Rate
                    </button>
                  )}
                  
                  <button 
                    onClick={() => handleEditDelivery(delivery)} 
                    className="flex-1 py-1 text-center text-[7px] sm:text-[10px] bg-orange-50 text-orange-600 hover:bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:hover:bg-orange-900/40 rounded transition-all font-medium"
                  >
                    <Edit className="w-2 h-2 sm:w-3 sm:h-3 inline mr-0.5" />Edit
                  </button>

                  <button 
                    onClick={() => setShowDeleteModal(delivery.id)} 
                    className="py-1 px-1.5 sm:px-2 text-center text-[7px] sm:text-[10px] bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 rounded transition-all"
                  >
                    <Trash2 className="w-2 h-2 sm:w-3 sm:h-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );

  // ====== RENDER DELIVERY TABLE ======
  const renderDeliveryTable = () => (
    <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full  text-xs sm:text-sm">
          <thead className="bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 border-b border-gray-200 dark:border-gray-700">
            <tr>
              {isBulkMode && (
                <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left w-6 sm:w-8">
                  <input type="checkbox" checked={selectedIds.length === filteredDeliveries.length && filteredDeliveries.length > 0} onChange={toggleSelectAll} className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                </th>
              )}
              <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Order</th>
              <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Customer</th>
              <th className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location</th>
              <th className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Partner</th>
              <th className="hidden lg:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Delivery Date</th>
              <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">OTP</th>
              <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
              <th className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Rating</th>
              <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-right text-[7px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredDeliveries.length === 0 ? (
              <tr><td colSpan={isBulkMode ? 11 : 10} className="px-3 sm:px-4 py-6 sm:py-8 text-center text-gray-400 dark:text-gray-500 text-xs sm:text-sm">No deliveries found</td></tr>
            ) : (
              filteredDeliveries.map((delivery) => {
                const isDelivered = delivery.status === 'delivered';
                const hasRating = delivery.rating > 0;
                
                return (
                  <tr key={delivery.id} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gradient-to-r hover:from-emerald-50/30 hover:to-orange-50/30 dark:hover:from-emerald-900/10 dark:hover:to-orange-900/10 transition-all duration-200">
                    
                    {isBulkMode && (
                      <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                        <input type="checkbox" checked={selectedIds.includes(delivery.id)} onChange={() => toggleSelect(delivery.id)} className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                      </td>
                    )}
                    
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                      <span className="font-medium text-gray-800 dark:text-white text-[8px] sm:text-xs">{delivery.orderId}</span>
                      <span className="block text-[7px] sm:text-[8px] text-gray-400">{delivery.trackingNumber}</span>
                    </td>
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                      <span className="text-[8px] sm:text-[10px] text-gray-800 dark:text-white truncate max-w-[60px] sm:max-w-none">{delivery.customerName}</span>
                      <span className="block text-[7px] sm:text-[8px] text-gray-400 truncate max-w-[60px] sm:max-w-none">{delivery.customerPhone}</span>
                    </td>
                    <td className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 truncate max-w-[60px]">{delivery.city}</td>
                    <td className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 truncate max-w-[80px]">{delivery.deliveryPartner || '—'}</td>
                    <td className="hidden lg:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300">{delivery.estimatedDelivery || 'N/A'}</td>
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-[8px] sm:text-[10px] font-mono text-gray-600 dark:text-gray-300">{delivery.otp || 'N/A'}</td>
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                      <StatusBadge status={delivery.status} />
                    </td>
                    <td className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2">
                      <RatingStars rating={delivery.rating || 0} size="sm" />
                    </td>
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-right">
                      <div className="flex items-center justify-end gap-0.5 flex-wrap">
                        <button onClick={() => { setSelectedDelivery(delivery); setShowTrackingModal(true); setTrackForm({ ...trackForm, deliveryId: delivery.id, status: delivery.status }); }} className="p-0.5 sm:p-1 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-all group" title="Track">
                          <Truck className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-blue-600" />
                        </button>
                        {delivery.status === 'pending' && (
                          <button onClick={() => { setSelectedDelivery(delivery); setShowAssignModal(true); setAssignForm({ ...assignForm, deliveryId: delivery.id }); }} className="p-0.5 sm:p-1 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded transition-all group" title="Assign">
                            <UserCheck className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-purple-600" />
                          </button>
                        )}
                        {delivery.status !== 'delivered' && delivery.status !== 'failed' && delivery.status !== 'returned' && delivery.status !== 'cancelled' && (
                          <button onClick={() => { setSelectedDelivery(delivery); setShowProofModal(true); setProofForm({ ...proofForm, deliveryId: delivery.id }); }} className="p-0.5 sm:p-1 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded transition-all group" title="Proof">
                            <Camera className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-emerald-600" />
                          </button>
                        )}
                        {isDelivered && (
                          <button onClick={() => handleRateDelivery(delivery)} className="p-0.5 sm:p-1 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 rounded transition-all group" title={hasRating ? 'Re-Rate' : 'Rate'}>
                            <Star className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-yellow-600" />
                          </button>
                        )}
                        <button onClick={() => handleEditDelivery(delivery)} className="p-0.5 sm:p-1 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded transition-all group" title="Edit">
                          <Edit className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-orange-600" />
                        </button>
                        <button onClick={() => setShowDeleteModal(delivery.id)} className="p-0.5 sm:p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-all group" title="Delete">
                          <Trash2 className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-gray-400 group-hover:text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ====== RENDER ROUTE PLANNING ======
  const renderRoutePlanning = () => {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-3 sm:p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
            <Route className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" />
            Route Planning
          </h3>
          <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">Optimize delivery routes for efficiency</p>
        </div>
        <div className="p-3 sm:p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
            {deliveries.filter(d => d.status !== 'delivered' && d.status !== 'cancelled').slice(0, 6).map((d, index) => (
              <div key={d.id} className="bg-gray-50 dark:bg-gray-700/30 rounded-lg p-2 sm:p-3 border border-gray-200 dark:border-gray-700">
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-xs font-bold text-emerald-600 flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-xs sm:text-sm text-gray-800 dark:text-white">{d.orderId}</h4>
                    <p className="text-[10px] sm:text-xs text-gray-500 truncate">{d.customerName}</p>
                    <p className="text-[10px] sm:text-xs text-gray-400 truncate">{d.city}</p>
                    <div className="mt-0.5 sm:mt-1 flex items-center gap-1.5">
                      <span className="text-[8px] sm:text-[10px] text-gray-400">Status:</span>
                      <StatusBadge status={d.status} />
                    </div>
                  </div>
                  <button 
                    onClick={() => window.open(`https://www.google.com/maps?q=${encodeURIComponent(d.address)}`, '_blank')}
                    className="p-1 sm:p-1.5 hover:bg-emerald-50 rounded-lg transition-all flex-shrink-0"
                    title="View Route"
                  >
                    <Navigation className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ====== RENDER CONTENT ======
  const renderViewContent = () => {
    switch(currentView) {
      case 'list':
        return viewMode === 'grid' ? renderDeliveryGrid() : renderDeliveryTable();
      case 'reports':
        return renderReports();
      case 'route':
        return renderRoutePlanning();
      default:
        return renderDeliveryGrid();
    }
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
              Delivery Management
            </span>
          </h2>
          <p className="text-[10px] sm:text-sm text-gray-400 dark:text-gray-500 flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="hidden xs:inline">Track delivery operations in real-time</span>
          </p>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap w-full sm:w-auto">
          <button 
            onClick={() => setIsBulkMode(!isBulkMode)} 
            className={`px-2.5 sm:px-4 py-1.5 sm:py-2 border rounded-lg transition-all text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2 ${
              isBulkMode ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Bulk</span>
          </button>
          <button 
            onClick={() => setShowAddModal(true)} 
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg hover:from-emerald-700 hover:to-orange-600 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25"
          >
            <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className=" sm:inline">New Delivery</span>
          </button>
        </div>
      </div>

      {/* ====== STATS ====== */}
      <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-7 gap-1.5 sm:gap-3">
        {[
          { icon: <Truck className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Total', value: stats.total, color: 'emerald' },
          { icon: <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Delivered', value: stats.delivered, color: 'emerald' },
          { icon: <Navigation className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Transit', value: stats.inTransit, color: 'blue' },
          { icon: <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Failed', value: stats.failed, color: 'red' },
          { icon: <StarIcon className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Avg Rating', value: stats.avgRating.toFixed(1), color: 'yellow' },
          { icon: <StarIcon className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'Total Ratings', value: stats.totalRatings, color: 'yellow' },
          { icon: <Shield className="w-3 h-3 sm:w-4 sm:h-4" />, label: 'OTP', value: '1234', color: 'purple' }
        ].map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-1.5 sm:p-3 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className={`w-5 h-5 sm:w-7 sm:h-7 bg-${stat.color}-100 dark:bg-${stat.color}-900/30 rounded-lg flex items-center justify-center text-${stat.color}-600 dark:text-${stat.color}-400`}>
                {stat.icon}
              </div>
            </div>
            <div className="mt-0.5 sm:mt-1">
              <p className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white">{stat.value}</p>
              <p className="text-[7px] sm:text-[9px] text-gray-400 dark:text-gray-500">{stat.label}</p>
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
            <button onClick={() => handleBulkStatusUpdate('assigned')} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-[10px] sm:text-sm">Assign</button>
            <button onClick={() => handleBulkStatusUpdate('in_transit')} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-[10px] sm:text-sm">Transit</button>
            <button onClick={() => handleBulkStatusUpdate('delivered')} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-[10px] sm:text-sm">Deliver</button>
            <button onClick={() => handleBulkStatusUpdate('cancelled')} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-[10px] sm:text-sm">Cancel</button>
            <button onClick={handleBulkDelete} className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-[10px] sm:text-sm">Delete</button>
            <button onClick={() => { setSelectedIds([]); setIsBulkMode(false); }} className="px-2.5 sm:px-4 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-[10px] sm:text-sm">Cancel</button>
          </div>
        </div>
      )}

      {/* ====== VIEW TABS ====== */}
      <div className="flex flex-wrap gap-1 border-b border-gray-200 dark:border-gray-700 pb-2 overflow-x-auto">
        <button
          onClick={() => setCurrentView('list')}
          className={`px-2.5 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
            currentView === 'list'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <Truck className="w-3 h-3 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-1" />
          Deliveries
        </button>
        <button
          onClick={() => setCurrentView('reports')}
          className={`px-2.5 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
            currentView === 'reports'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-1" />
          Reports
        </button>
        <button
          onClick={() => setCurrentView('route')}
          className={`px-2.5 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
            currentView === 'route'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <Route className="w-3 h-3 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-1" />
          Route
        </button>
      </div>

      {/* ====== SEARCH ====== */}
      {currentView === 'list' && (
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search deliveries..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" 
            />
            {searchTerm && <button onClick={() => setSearchTerm('')} className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 p-0.5 sm:p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" /></button>}
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button 
              onClick={() => setViewMode('grid')} 
              className={`p-1.5 sm:p-2.5 border rounded-lg transition-all ${viewMode === 'grid' ? 'bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/30 dark:to-orange-900/30 border-orange-300 text-orange-600' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
              title="Grid View"
            >
              <Grid className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>
            <button 
              onClick={() => setViewMode('table')} 
              className={`p-1.5 sm:p-2.5 border rounded-lg transition-all ${viewMode === 'table' ? 'bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/30 dark:to-orange-900/30 border-orange-300 text-orange-600' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
              title="Table View"
            >
              <List className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ====== STATUS TABS ====== */}
      {currentView === 'list' && (
        <div className="flex flex-wrap gap-1 border-b border-gray-200 dark:border-gray-700 pb-2 overflow-x-auto">
          {['all', 'pending', 'assigned', 'in_transit', 'out_for_delivery', 'delivered', 'failed', 'returned'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1).replace('_', ' ')}
              {tab !== 'all' && (
                <span className="ml-0.5 sm:ml-1 px-1 py-0.5 bg-white/20 rounded-full text-[7px] sm:text-[8px]">
                  {tab === 'pending' ? stats.pending : 
                   tab === 'assigned' ? stats.assigned :
                   tab === 'in_transit' || tab === 'out_for_delivery' ? stats.inTransit :
                   tab === 'delivered' ? stats.delivered :
                   tab === 'failed' || tab === 'returned' ? stats.failed : 0}
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* ====== CONTENT ====== */}
      {renderViewContent()}

      {/* ====== FOOTER ====== */}
      {currentView === 'list' && filteredDeliveries.length > 0 && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-[10px] sm:text-xs text-gray-400 dark:text-gray-500 border-t border-gray-100 dark:border-gray-700 pt-3">
          <span className="flex items-center gap-1 sm:gap-2">
            <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-500" />
            Showing <span className="text-emerald-600 font-semibold">{filteredDeliveries.length}</span> of <span className="text-orange-500 font-semibold">{deliveries.length}</span>
          </span>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-0.5 sm:gap-1"><span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-emerald-500 rounded-full animate-pulse" />Delivered: {stats.delivered}</span>
            <span className="flex items-center gap-0.5 sm:gap-1"><span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-orange-500 rounded-full" />Pending: {stats.pending}</span>
            <span className="flex items-center gap-0.5 sm:gap-1"><span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-yellow-500 rounded-full" />⭐ {stats.totalRatings}</span>
          </div>
        </div>
      )}

      {/* ====== MODALS - Mobile Responsive ====== */}

      {/* Add Delivery Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-40 ">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[90%] sm:max-w-2xl lg:max-w-3xl  max-h-[65vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800 animate-scaleIn">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><Plus className="w-3 h-3 sm:w-4 sm:h-4" /></div>
                New Delivery
              </h3>
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all">
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Customer Name <span className="text-red-500">*</span></label>
                  <input type="text" value={deliveryForm.customerName} onChange={(e) => setDeliveryForm({ ...deliveryForm, customerName: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="Customer name" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Phone</label>
                  <input type="text" value={deliveryForm.customerPhone} onChange={(e) => setDeliveryForm({ ...deliveryForm, customerPhone: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="Phone number" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Email</label>
                  <input type="email" value={deliveryForm.customerEmail} onChange={(e) => setDeliveryForm({ ...deliveryForm, customerEmail: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="Email" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Address <span className="text-red-500">*</span></label>
                  <textarea value={deliveryForm.address} onChange={(e) => setDeliveryForm({ ...deliveryForm, address: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white resize-none" rows="1 sm:rows-2" placeholder="Address" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">City <span className="text-red-500">*</span></label>
                  <input type="text" value={deliveryForm.city} onChange={(e) => setDeliveryForm({ ...deliveryForm, city: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="City" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">State</label>
                  <input type="text" value={deliveryForm.state} onChange={(e) => setDeliveryForm({ ...deliveryForm, state: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="State" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Pincode</label>
                  <input type="text" value={deliveryForm.pincode} onChange={(e) => setDeliveryForm({ ...deliveryForm, pincode: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="Pincode" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Estimated Delivery</label>
                  <input type="date" value={deliveryForm.estimatedDelivery} onChange={(e) => setDeliveryForm({ ...deliveryForm, estimatedDelivery: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Package Weight (kg)</label>
                  <input type="number" value={deliveryForm.packageWeight} onChange={(e) => setDeliveryForm({ ...deliveryForm, packageWeight: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="0" min="0" step="0.1" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Delivery Instructions</label>
                  <textarea value={deliveryForm.deliveryInstructions} onChange={(e) => setDeliveryForm({ ...deliveryForm, deliveryInstructions: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white resize-none" rows="1 sm:rows-2" placeholder="Special instructions..." />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-[10px] sm:text-sm">Cancel</button>
              <button onClick={handleAddDelivery} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Add Delivery'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Delivery Modal */}
      {showEditModal && selectedDelivery && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-40">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[90%] sm:max-w-2xl lg:max-w-3xl max-h-[65vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800 animate-scaleIn">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><Edit className="w-3 h-3 sm:w-4 sm:h-4" /></div>
                <span className="truncate">Edit - {selectedDelivery.orderId}</span>
              </h3>
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all">
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Customer Name <span className="text-red-500">*</span></label>
                  <input type="text" value={deliveryForm.customerName} onChange={(e) => setDeliveryForm({ ...deliveryForm, customerName: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Phone</label>
                  <input type="text" value={deliveryForm.customerPhone} onChange={(e) => setDeliveryForm({ ...deliveryForm, customerPhone: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Email</label>
                  <input type="email" value={deliveryForm.customerEmail} onChange={(e) => setDeliveryForm({ ...deliveryForm, customerEmail: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Address <span className="text-red-500">*</span></label>
                  <textarea value={deliveryForm.address} onChange={(e) => setDeliveryForm({ ...deliveryForm, address: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white resize-none" rows="1 sm:rows-2" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">City <span className="text-red-500">*</span></label>
                  <input type="text" value={deliveryForm.city} onChange={(e) => setDeliveryForm({ ...deliveryForm, city: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">State</label>
                  <input type="text" value={deliveryForm.state} onChange={(e) => setDeliveryForm({ ...deliveryForm, state: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Pincode</label>
                  <input type="text" value={deliveryForm.pincode} onChange={(e) => setDeliveryForm({ ...deliveryForm, pincode: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Estimated Delivery</label>
                  <input type="date" value={deliveryForm.estimatedDelivery} onChange={(e) => setDeliveryForm({ ...deliveryForm, estimatedDelivery: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Status</label>
                  <select value={deliveryForm.status} onChange={(e) => setDeliveryForm({ ...deliveryForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                    <option value="pending">Pending</option>
                    <option value="assigned">Assigned</option>
                    <option value="picked_up">Picked Up</option>
                    <option value="in_transit">In Transit</option>
                    <option value="out_for_delivery">Out for Delivery</option>
                    <option value="delivered">Delivered</option>
                    <option value="failed">Failed</option>
                    <option value="returned">Returned</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={deliveryForm.notes} onChange={(e) => setDeliveryForm({ ...deliveryForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white resize-none" rows="1 sm:rows-2" placeholder="Notes..." />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-[10px] sm:text-sm">Cancel</button>
              <button onClick={handleUpdateDelivery} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Update'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Assign Partner Modal */}
      {showAssignModal && selectedDelivery && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-10 sm:mt-20">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[95%] sm:max-w-md max-h-[80vh] flex flex-col overflow-hidden border border-purple-200 dark:border-purple-800 animate-scaleIn">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><UserCheck className="w-3 h-3 sm:w-4 sm:h-4" /></div>
                Assign Partner
              </h3>
              <button onClick={() => { setShowAssignModal(false); resetAssignForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all">
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="space-y-2 sm:space-y-3">
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Order</label>
                  <p className="text-xs sm:text-sm font-medium text-gray-800 dark:text-white">{selectedDelivery.orderId} - {selectedDelivery.customerName}</p>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Partner Name <span className="text-red-500">*</span></label>
                  <input type="text" value={assignForm.partnerName} onChange={(e) => setAssignForm({ ...assignForm, partnerName: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-purple-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="Partner name" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Partner Phone <span className="text-red-500">*</span></label>
                  <input type="text" value={assignForm.partnerPhone} onChange={(e) => setAssignForm({ ...assignForm, partnerPhone: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-purple-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="Phone number" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Vehicle Number</label>
                  <input type="text" value={assignForm.vehicleNumber} onChange={(e) => setAssignForm({ ...assignForm, vehicleNumber: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-purple-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="Vehicle number" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Vehicle Type</label>
                  <select value={assignForm.vehicleType} onChange={(e) => setAssignForm({ ...assignForm, vehicleType: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-purple-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                    <option value="bike">Bike</option>
                    <option value="scooter">Scooter</option>
                    <option value="car">Car</option>
                    <option value="van">Van</option>
                    <option value="truck">Truck</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Assigned Date</label>
                  <input type="date" value={assignForm.assignedDate} onChange={(e) => setAssignForm({ ...assignForm, assignedDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-purple-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={assignForm.notes} onChange={(e) => setAssignForm({ ...assignForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-purple-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white resize-none" rows="1 sm:rows-2" placeholder="Notes..." />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowAssignModal(false); resetAssignForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-[10px] sm:text-sm">Cancel</button>
              <button onClick={handleAssignPartner} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg font-medium hover:from-purple-700 hover:to-purple-800 transition-all text-[10px] sm:text-sm shadow-lg shadow-purple-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Assign'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tracking Modal */}
      {showTrackingModal && selectedDelivery && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-10 sm:mt-20">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[95%] sm:max-w-md max-h-[80vh] flex flex-col overflow-hidden border border-blue-200 dark:border-blue-800 animate-scaleIn">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><Truck className="w-3 h-3 sm:w-4 sm:h-4" /></div>
                <span className="truncate">Track - {selectedDelivery.orderId}</span>
              </h3>
              <button onClick={() => { setShowTrackingModal(false); resetTrackForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all">
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="space-y-2 sm:space-y-3">
                <div className="bg-gray-50 dark:bg-gray-700/30 rounded-lg p-2 sm:p-3">
                  <p className="text-[10px] sm:text-xs text-gray-500">Tracking Number</p>
                  <p className="font-semibold text-gray-800 dark:text-white text-xs sm:text-sm">{selectedDelivery.trackingNumber}</p>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Status <span className="text-red-500">*</span></label>
                  <select value={trackForm.status} onChange={(e) => setTrackForm({ ...trackForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                    <option value="pending">Pending</option>
                    <option value="assigned">Assigned</option>
                    <option value="picked_up">Picked Up</option>
                    <option value="in_transit">In Transit</option>
                    <option value="out_for_delivery">Out for Delivery</option>
                    <option value="delivered">Delivered</option>
                    <option value="failed">Failed</option>
                    <option value="returned">Returned</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Location</label>
                  <input type="text" value={trackForm.location} onChange={(e) => setTrackForm({ ...trackForm, location: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="Current location" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={trackForm.notes} onChange={(e) => setTrackForm({ ...trackForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white resize-none" rows="1 sm:rows-2" placeholder="Tracking notes..." />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowTrackingModal(false); resetTrackForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-[10px] sm:text-sm">Cancel</button>
              <button onClick={handleUpdateTracking} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all text-[10px] sm:text-sm shadow-lg shadow-blue-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Update'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Proof of Delivery Modal */}
      {showProofModal && selectedDelivery && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-10 sm:mt-35">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[95%] sm:max-w-md max-h-[75vh] flex flex-col overflow-hidden border border-emerald-200 dark:border-emerald-800 animate-scaleIn">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><Camera className="w-3 h-3 sm:w-4 sm:h-4" /></div>
                <span className="truncate">Proof - {selectedDelivery.orderId}</span>
              </h3>
              <button onClick={() => { setShowProofModal(false); resetProofForm(); setProofSignatureData(null); setProofImageData(null); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all">
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="space-y-2 sm:space-y-3">
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Received By <span className="text-red-500">*</span></label>
                  <input type="text" value={proofForm.receivedBy} onChange={(e) => setProofForm({ ...proofForm, receivedBy: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-emerald-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" placeholder="Person who received" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Date</label>
                  <input type="date" value={proofForm.date} onChange={(e) => setProofForm({ ...proofForm, date: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-emerald-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white" />
                </div>

                {/* Signature Canvas */}
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Signature <span className="text-red-500">*</span></label>
                  <div className="border-2 border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden bg-white dark:bg-gray-900">
                    <canvas
                      ref={canvasRef}
                      width={400}
                      height={120}
                      className="w-full h-[120px] touch-none cursor-crosshair"
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                    />
                  </div>
                  <div className="flex gap-2 mt-1.5 sm:mt-2">
                    <button
                      onClick={clearSignature}
                      className="px-2 sm:px-3 py-1 text-[10px] sm:text-xs bg-red-100 text-red-600 hover:bg-red-200 rounded-lg transition-all"
                    >
                      Clear
                    </button>
                    {proofSignatureData && (
                      <span className="text-[10px] sm:text-xs text-emerald-600 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> Captured
                      </span>
                    )}
                  </div>
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Delivery Image</label>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-3 text-center hover:border-emerald-500 transition-all cursor-pointer relative">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    {proofImageData ? (
                      <div className="relative">
                        <img 
                          src={proofImageData} 
                          alt="Delivery Proof"
                          className="max-h-28 mx-auto rounded-lg object-contain"
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeImage();
                          }}
                          className="absolute top-0.5 right-0.5 p-0.5 sm:p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all"
                        >
                          <X className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 mx-auto mb-0.5 sm:mb-1" />
                        <p className="text-[10px] sm:text-xs text-gray-400">Click to upload image</p>
                        <p className="text-[8px] sm:text-[9px] text-gray-400 mt-0.5">JPG, PNG, GIF (Max 5MB)</p>
                      </>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={proofForm.notes} onChange={(e) => setProofForm({ ...proofForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-emerald-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white resize-none" rows="1 sm:rows-2" placeholder="Additional notes..." />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowProofModal(false); resetProofForm(); setProofSignatureData(null); setProofImageData(null); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-[10px] sm:text-sm">Cancel</button>
              <button onClick={handleAddProof} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-emerald-800 transition-all text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Confirm'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====== RATING MODAL ====== */}
      {showRateModal && selectedDelivery && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 mt-10 sm:mt-20">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl w-full max-w-[95%] sm:max-w-md max-h-[80vh] flex flex-col overflow-hidden border border-yellow-200 dark:border-yellow-800 animate-scaleIn">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xs sm:text-sm"><Star className="w-3 h-3 sm:w-4 sm:h-4" /></div>
                <span className="truncate">Rate - {selectedDelivery.orderId}</span>
              </h3>
              <button onClick={() => { setShowRateModal(false); resetRatingForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all">
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="space-y-3 sm:space-y-4">
                <div className="bg-gray-50 dark:bg-gray-700/30 rounded-lg p-2 sm:p-3">
                  <p className="text-[10px] sm:text-xs text-gray-500">Customer</p>
                  <p className="font-semibold text-gray-800 dark:text-white text-xs sm:text-sm">{selectedDelivery.customerName}</p>
                </div>
                
                <div className="text-center">
                  <p className="text-[10px] sm:text-sm text-gray-600 dark:text-gray-300 mb-1.5 sm:mb-2">How would you rate this delivery?</p>
                  <div className="flex justify-center">
                    <RatingStars 
                      rating={ratingForm.rating} 
                      size="xl" 
                      interactive={true}
                      onRate={(star) => setRatingForm({ ...ratingForm, rating: star })}
                    />
                  </div>
                  <p className="text-[10px] sm:text-xs text-gray-400 mt-1.5 sm:mt-2">
                    {ratingForm.rating === 0 ? 'Select a rating' : `${ratingForm.rating} / 5 stars`}
                  </p>
                </div>

                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Feedback (Optional)</label>
                  <textarea 
                    value={ratingForm.feedback} 
                    onChange={(e) => setRatingForm({ ...ratingForm, feedback: e.target.value })} 
                    className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-yellow-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white resize-none" 
                    rows="2 sm:rows-3" 
                    placeholder="Share your experience..."
                  />
                </div>

                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {['Great service!', 'On time delivery', 'Professional', 'Good communication', 'Delayed'].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setRatingForm({ ...ratingForm, feedback: suggestion })}
                      className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-[8px] sm:text-[9px] bg-gray-100 dark:bg-gray-700 hover:bg-yellow-100 dark:hover:bg-yellow-900/30 rounded-lg transition-all text-gray-600 dark:text-gray-300"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowRateModal(false); resetRatingForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-[10px] sm:text-sm">Cancel</button>
              <button onClick={handleSubmitRating} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-lg font-medium hover:from-yellow-600 hover:to-yellow-700 transition-all text-[10px] sm:text-sm shadow-lg shadow-yellow-500/25" disabled={isAnimating || ratingForm.rating === 0}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : (
                  <>
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-1" />
                    Submit
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl max-w-sm w-full p-4 sm:p-5 border border-red-200 dark:border-red-800 animate-scaleIn">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center"><AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" /></div>
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Delete Delivery</h3><p className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-500">This cannot be undone</p></div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Delete this delivery?</p>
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

export default DeliveryManagement;