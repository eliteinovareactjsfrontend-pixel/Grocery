// src/Components/admin/inventory/WarehouseManagement.jsx

import React, { useState, useEffect } from 'react';
import {
  Plus, Search, Edit, Trash2, Grid, List,
  Warehouse, Package, Truck, MapPin, BarChart3,
  CheckCircle, X, ChevronDown, ChevronRight,
  ArrowUp, ArrowDown, TrendingUp, Loader,
  AlertCircle, Info, Eye, Filter, Download,
  Printer, RefreshCw, Settings, Copy, Save,
  Moon, Sun, Bell, Mail, Phone, MapPin as MapPinIcon,
  Package as PackageIcon, Users, Calendar, Clock,
  DollarSign, Percent, Shield, UserCog, Gift,
  Layers, Move, Box, ClipboardList, ClipboardCheck,
  ShoppingBag, CreditCard, FileText, Tag,
  Star, Crown, Zap, Sparkles, Gift as GiftIcon,
  TrendingUp as TrendingUpIcon, Calendar as CalendarIcon,
  Activity, ArrowRight, ArrowLeft, RotateCcw,
  Globe, Navigation, Compass, Target, Pin,
  Home, Building, Map, Locate, Crosshair
} from 'lucide-react';

// Import product data
import { products as freshProducts } from '../../data/FreshProductsData';
import { products as kitchenProducts } from '../../data/KitchenEssentialsData';
import { products as spicesProducts } from '../../data/SpicesAndDryFruitsData';
import { products as dairyProducts } from '../../data/DairyProductsAndSnacksData';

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
    active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    inactive: 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400',
    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    completed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    in_transit: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    failed: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${styles[status] || styles.active}`}>
      <span className="hidden xs:inline">{status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')}</span>
      <span className="xs:hidden">{status.charAt(0).toUpperCase()}</span>
    </span>
  );
};

// ====== MAIN COMPONENT ======
const WarehouseManagement = () => {
  const [warehouses, setWarehouses] = useState([]);
  const [filteredWarehouses, setFilteredWarehouses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [activeTab, setActiveTab] = useState('all');
  const [currentView, setCurrentView] = useState('list');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showStockModal, setShowStockModal] = useState(false);
  const [showMovementModal, setShowMovementModal] = useState(false);
  const [selectedWarehouse, setSelectedWarehouse] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedMovement, setSelectedMovement] = useState(null);

  // Warehouse Form
  const [warehouseForm, setWarehouseForm] = useState({
    name: '',
    code: '',
    location: '',
    city: '',
    state: '',
    pincode: '',
    address: '',
    manager: '',
    phone: '',
    email: '',
    capacity: 0,
    usedCapacity: 0,
    status: 'active',
    type: 'main',
    products: [],
    coordinates: { lat: 0, lng: 0 }
  });

  // Transfer Form
  const [transferForm, setTransferForm] = useState({
    fromWarehouse: '',
    toWarehouse: '',
    productId: '',
    productName: '',
    quantity: 0,
    transferDate: new Date().toISOString().split('T')[0],
    status: 'pending',
    notes: ''
  });

  // Stock Form
  const [stockForm, setStockForm] = useState({
    productId: '',
    productName: '',
    quantity: 0,
    type: 'add',
    warehouseId: '',
    notes: ''
  });

  // Movement Form
  const [movementForm, setMovementForm] = useState({
    warehouseId: '',
    productName: '',
    quantity: 0,
    type: 'in',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });

  // ====== TOAST FUNCTIONS ======
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  // ====== GENERATE SAMPLE WAREHOUSES ======
  const generateSampleWarehouses = () => {
    const locations = [
      { 
        name: 'Main Warehouse', 
        code: 'WH-001', 
        city: 'Chennai', 
        state: 'Tamil Nadu', 
        pincode: '600001', 
        type: 'main',
        lat: 13.0827,
        lng: 80.2707
      },
      { 
        name: 'North Distribution Center', 
        code: 'WH-002', 
        city: 'Mumbai', 
        state: 'Maharashtra', 
        pincode: '400001', 
        type: 'distribution',
        lat: 19.0760,
        lng: 72.8777
      },
      { 
        name: 'South Warehouse', 
        code: 'WH-003', 
        city: 'Coimbatore', 
        state: 'Tamil Nadu', 
        pincode: '641001', 
        type: 'secondary',
        lat: 11.0168,
        lng: 76.9558
      },
      { 
        name: 'East Storage Hub', 
        code: 'WH-004', 
        city: 'Bangalore', 
        state: 'Karnataka', 
        pincode: '560001', 
        type: 'distribution',
        lat: 12.9716,
        lng: 77.5946
      },
      { 
        name: 'West Fulfillment Center', 
        code: 'WH-005', 
        city: 'Delhi', 
        state: 'Delhi', 
        pincode: '110001', 
        type: 'fulfillment',
        lat: 28.7041,
        lng: 77.1025
      },
      { 
        name: 'Central Warehouse', 
        code: 'WH-006', 
        city: 'Hyderabad', 
        state: 'Telangana', 
        pincode: '500001', 
        type: 'main',
        lat: 17.3850,
        lng: 78.4867
      }
    ];

    const managers = [
      'Rajesh Kumar', 'Priya Sharma', 'Suresh Singh', 'Anita Patel', 
      'Vikram Reddy', 'Lakshmi Narayanan'
    ];

    const phones = [
      '+91 98765 43210', '+91 87654 32109', '+91 76543 21098', 
      '+91 65432 10987', '+91 54321 09876', '+91 43210 98765'
    ];

    const emails = [
      'rajesh@warehouse.com', 'priya@warehouse.com', 'suresh@warehouse.com',
      'anita@warehouse.com', 'vikram@warehouse.com', 'lakshmi@warehouse.com'
    ];

    const addresses = [
      '123 Main Road, Industrial Area', '45 North Street, Business Park',
      '78 South Avenue, Industrial Estate', '90 East Lane, Tech Hub',
      '56 West Boulevard, Logistics Park', '34 Central Road, Commercial Area'
    ];

    const warehouses = [];

    locations.forEach((loc, index) => {
      const capacity = Math.floor(Math.random() * 5000) + 1000;
      const usedCapacity = Math.floor(Math.random() * capacity * 0.7);
      const statuses = ['active', 'active', 'active', 'inactive'];
      const status = statuses[index % statuses.length];

      const warehouseProducts = [];
      const numProducts = Math.floor(Math.random() * 15) + 5;
      const categories = ['Fresh Produce', 'Kitchen Essentials', 'Spices & Dry Fruits', 'Dairy & Snacks'];
      
      for (let i = 0; i < numProducts && i < allProducts.length; i++) {
        const product = allProducts[i % allProducts.length];
        warehouseProducts.push({
          productId: product.id || i,
          productName: product.name,
          quantity: Math.floor(Math.random() * 500) + 10,
          unit: product.unit || 'kg',
          price: product.price || Math.floor(Math.random() * 500) + 50,
          category: categories[i % categories.length],
          lastUpdated: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        });
      }

      const movements = [];
      const numMovements = Math.floor(Math.random() * 10) + 3;
      const movementTypes = ['in', 'out', 'transfer'];
      for (let i = 0; i < numMovements; i++) {
        const type = movementTypes[i % movementTypes.length];
        const product = warehouseProducts[i % warehouseProducts.length];
        movements.push({
          id: `MOV-${String(i + 1).padStart(3, '0')}`,
          productName: product?.productName || 'Unknown Product',
          quantity: Math.floor(Math.random() * 100) + 1,
          type: type,
          from: type === 'transfer' ? `WH-00${Math.floor(Math.random() * 3) + 1}` : null,
          to: type === 'transfer' ? `WH-00${Math.floor(Math.random() * 3) + 4}` : null,
          date: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          notes: type === 'in' ? 'Received from supplier' : type === 'out' ? 'Shipped to customer' : 'Transferred to other warehouse',
          status: ['completed', 'pending', 'in_transit'][Math.floor(Math.random() * 3)]
        });
      }

      warehouses.push({
        id: Date.now() + index,
        name: loc.name,
        code: loc.code,
        location: `${loc.city}, ${loc.state}`,
        city: loc.city,
        state: loc.state,
        pincode: loc.pincode,
        address: addresses[index % addresses.length],
        manager: managers[index % managers.length],
        phone: phones[index % phones.length],
        email: emails[index % emails.length],
        capacity: capacity,
        usedCapacity: usedCapacity,
        status: status,
        type: loc.type,
        products: warehouseProducts,
        movements: movements,
        coordinates: { lat: loc.lat, lng: loc.lng },
        createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      });
    });

    return warehouses;
  };

  const sampleWarehouses = generateSampleWarehouses();

  // ====== LOAD ======
  useEffect(() => {
    setTimeout(() => { loadWarehouses(); setIsLoading(false); }, 500);
  }, []);

  const loadWarehouses = () => {
    const saved = localStorage.getItem('warehousesData');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data?.length) {
          setWarehouses(data);
          setFilteredWarehouses(data);
          return;
        }
      } catch (e) {}
    }
    setWarehouses(sampleWarehouses);
    setFilteredWarehouses(sampleWarehouses);
    localStorage.setItem('warehousesData', JSON.stringify(sampleWarehouses));
  };

  useEffect(() => {
    let filtered = [...warehouses];
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(w =>
        w.name.toLowerCase().includes(term) ||
        w.code.toLowerCase().includes(term) ||
        w.location.toLowerCase().includes(term) ||
        w.manager.toLowerCase().includes(term) ||
        w.city.toLowerCase().includes(term) ||
        w.state.toLowerCase().includes(term)
      );
    }
    if (activeTab !== 'all') {
      filtered = filtered.filter(w => w.status === activeTab);
    }
    setFilteredWarehouses(filtered);
  }, [searchTerm, warehouses, activeTab]);

  // ====== STATS ======
  const stats = {
    total: warehouses.length,
    active: warehouses.filter(w => w.status === 'active').length,
    inactive: warehouses.filter(w => w.status === 'inactive').length,
    totalCapacity: warehouses.reduce((sum, w) => sum + w.capacity, 0),
    usedCapacity: warehouses.reduce((sum, w) => sum + w.usedCapacity, 0),
    totalProducts: warehouses.reduce((sum, w) => sum + (w.products?.length || 0), 0),
    totalMovements: warehouses.reduce((sum, w) => sum + (w.movements?.length || 0), 0)
  };

  // ====== ADD WAREHOUSE ======
  const handleAddWarehouse = () => {
    if (!warehouseForm.name || !warehouseForm.code || !warehouseForm.location) {
      showToast('Please fill all required fields', 'error');
      return;
    }

    setIsAnimating(true);

    const newWarehouse = {
      id: Date.now(),
      ...warehouseForm,
      products: warehouseForm.products || [],
      movements: [],
      coordinates: warehouseForm.coordinates || { lat: 0, lng: 0 },
      location: warehouseForm.location || `${warehouseForm.city}, ${warehouseForm.state}`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    const updated = [...warehouses, newWarehouse];
    setWarehouses(updated);
    setFilteredWarehouses(updated);
    localStorage.setItem('warehousesData', JSON.stringify(updated));
    setShowAddModal(false);
    resetForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Warehouse added successfully!', 'success');
    }, 300);
  };

  // ====== EDIT WAREHOUSE ======
  const handleEditWarehouse = (warehouse) => {
    setSelectedWarehouse(warehouse);
    setWarehouseForm({
      ...warehouse,
      location: warehouse.location || ''
    });
    setShowEditModal(true);
  };

  const handleUpdateWarehouse = () => {
    if (!selectedWarehouse) return;
    
    if (!warehouseForm.name || !warehouseForm.code) {
      showToast('Please fill all required fields', 'error');
      return;
    }

    setIsAnimating(true);

    const updated = warehouses.map(w => {
      if (w.id === selectedWarehouse.id) {
        return {
          ...w,
          ...warehouseForm,
          location: warehouseForm.location || `${warehouseForm.city}, ${warehouseForm.state}`,
          updatedAt: new Date().toISOString().split('T')[0]
        };
      }
      return w;
    });

    setWarehouses(updated);
    setFilteredWarehouses(updated);
    localStorage.setItem('warehousesData', JSON.stringify(updated));
    setShowEditModal(false);
    resetForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Warehouse updated successfully!', 'success');
    }, 300);
  };

  // ====== DELETE ======
  const handleDelete = (id) => {
    const warehouse = warehouses.find(w => w.id === id);
    if (!window.confirm(`Are you sure you want to delete "${warehouse?.name}"?`)) return;
    
    const updated = warehouses.filter(w => w.id !== id);
    setWarehouses(updated);
    setFilteredWarehouses(updated);
    localStorage.setItem('warehousesData', JSON.stringify(updated));
    setShowDeleteModal(null);
    showToast('🗑️ Warehouse deleted!', 'info');
  };

  // ====== TOGGLE STATUS ======
  const handleToggleStatus = (id) => {
    const warehouse = warehouses.find(w => w.id === id);
    if (!warehouse) return;
    
    const newStatus = warehouse.status === 'active' ? 'inactive' : 'active';
    const updated = warehouses.map(w => 
      w.id === id ? { ...w, status: newStatus, updatedAt: new Date().toISOString().split('T')[0] } : w
    );
    setWarehouses(updated);
    setFilteredWarehouses(updated);
    localStorage.setItem('warehousesData', JSON.stringify(updated));
    showToast(`✅ Status updated to ${newStatus}!`, 'success');
  };

  // ====== TRANSFER STOCK ======
  const handleTransfer = () => {
    if (!transferForm.fromWarehouse || !transferForm.toWarehouse || !transferForm.productName || !transferForm.quantity) {
      showToast('Please fill all transfer fields', 'error');
      return;
    }

    if (transferForm.fromWarehouse === transferForm.toWarehouse) {
      showToast('Source and destination cannot be same', 'error');
      return;
    }

    if (transferForm.quantity <= 0) {
      showToast('Quantity must be greater than 0', 'error');
      return;
    }

    setIsAnimating(true);

    let updatedWarehouses = [...warehouses];
    
    // Check if source has enough stock
    const sourceWarehouse = updatedWarehouses.find(w => w.id === transferForm.fromWarehouse);
    const sourceProduct = sourceWarehouse?.products?.find(p => p.productName === transferForm.productName);
    
    if (!sourceProduct || sourceProduct.quantity < transferForm.quantity) {
      showToast('Insufficient stock in source warehouse', 'error');
      setIsAnimating(false);
      return;
    }
    
    // Remove from source warehouse
    updatedWarehouses = updatedWarehouses.map(w => {
      if (w.id === transferForm.fromWarehouse) {
        const products = w.products.map(p => {
          if (p.productName === transferForm.productName) {
            return { ...p, quantity: p.quantity - transferForm.quantity, lastUpdated: new Date().toISOString().split('T')[0] };
          }
          return p;
        }).filter(p => p.quantity > 0);
        return { ...w, products, updatedAt: new Date().toISOString().split('T')[0] };
      }
      return w;
    });

    // Add to destination warehouse
    updatedWarehouses = updatedWarehouses.map(w => {
      if (w.id === transferForm.toWarehouse) {
        const existingProduct = w.products?.find(p => p.productName === transferForm.productName);
        let products;
        if (existingProduct) {
          products = w.products.map(p => {
            if (p.productName === transferForm.productName) {
              return { ...p, quantity: p.quantity + transferForm.quantity, lastUpdated: new Date().toISOString().split('T')[0] };
            }
            return p;
          });
        } else {
          const newProduct = {
            productId: Date.now(),
            productName: transferForm.productName,
            quantity: transferForm.quantity,
            unit: 'kg',
            price: Math.floor(Math.random() * 500) + 50,
            category: 'Uncategorized',
            lastUpdated: new Date().toISOString().split('T')[0]
          };
          products = [...(w.products || []), newProduct];
        }
        return { ...w, products, updatedAt: new Date().toISOString().split('T')[0] };
      }
      return w;
    });

    // Add movement record
    const movement = {
      id: `MOV-${String(Date.now()).slice(-6)}`,
      productName: transferForm.productName,
      quantity: transferForm.quantity,
      type: 'transfer',
      from: sourceWarehouse?.name || '',
      fromCode: sourceWarehouse?.code || '',
      to: updatedWarehouses.find(w => w.id === transferForm.toWarehouse)?.name || '',
      toCode: updatedWarehouses.find(w => w.id === transferForm.toWarehouse)?.code || '',
      date: transferForm.transferDate || new Date().toISOString().split('T')[0],
      status: 'completed',
      notes: transferForm.notes || 'Stock transferred'
    };

    // Add movement to both warehouses
    updatedWarehouses = updatedWarehouses.map(w => {
      if (w.id === transferForm.fromWarehouse || w.id === transferForm.toWarehouse) {
        const currentMovements = w.movements || [];
        return { ...w, movements: [...currentMovements, movement] };
      }
      return w;
    });

    setWarehouses(updatedWarehouses);
    setFilteredWarehouses(updatedWarehouses);
    localStorage.setItem('warehousesData', JSON.stringify(updatedWarehouses));
    setShowTransferModal(false);
    resetTransferForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Stock transferred successfully!', 'success');
    }, 300);
  };

  // ====== UPDATE STOCK ======
  const handleUpdateStock = () => {
    if (!stockForm.productName || !stockForm.quantity || !stockForm.warehouseId) {
      showToast('Please fill all stock fields', 'error');
      return;
    }

    if (stockForm.quantity <= 0) {
      showToast('Quantity must be greater than 0', 'error');
      return;
    }

    setIsAnimating(true);

    let updated = warehouses.map(w => {
      if (w.id === stockForm.warehouseId) {
        const existingProduct = w.products?.find(p => p.productName === stockForm.productName);
        let products;
        
        if (existingProduct) {
          products = w.products.map(p => {
            if (p.productName === stockForm.productName) {
              const newQty = stockForm.type === 'add' 
                ? p.quantity + stockForm.quantity 
                : Math.max(0, p.quantity - stockForm.quantity);
              return { ...p, quantity: newQty, lastUpdated: new Date().toISOString().split('T')[0] };
            }
            return p;
          });
        } else {
          if (stockForm.type === 'add') {
            const newProduct = {
              productId: Date.now(),
              productName: stockForm.productName,
              quantity: stockForm.quantity,
              unit: 'kg',
              price: Math.floor(Math.random() * 500) + 50,
              category: 'Uncategorized',
              lastUpdated: new Date().toISOString().split('T')[0]
            };
            products = [...(w.products || []), newProduct];
          } else {
            products = w.products || [];
            showToast('Product not found in this warehouse', 'error');
            setIsAnimating(false);
            return w;
          }
        }
        
        const movement = {
          id: `MOV-${String(Date.now()).slice(-6)}`,
          productName: stockForm.productName,
          quantity: stockForm.quantity,
          type: stockForm.type === 'add' ? 'in' : 'out',
          date: new Date().toISOString().split('T')[0],
          notes: stockForm.notes || `${stockForm.type === 'add' ? 'Added' : 'Removed'} stock`,
          status: 'completed'
        };
        
        const currentMovements = w.movements || [];
        return { ...w, products, movements: [...currentMovements, movement], updatedAt: new Date().toISOString().split('T')[0] };
      }
      return w;
    });

    setWarehouses(updated);
    setFilteredWarehouses(updated);
    localStorage.setItem('warehousesData', JSON.stringify(updated));
    setShowStockModal(false);
    resetStockForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Stock updated successfully!', 'success');
    }, 300);
  };

  // ====== ADD MOVEMENT ======
  const handleAddMovement = () => {
    if (!movementForm.warehouseId || !movementForm.productName || !movementForm.quantity) {
      showToast('Please fill all movement fields', 'error');
      return;
    }

    if (movementForm.quantity <= 0) {
      showToast('Quantity must be greater than 0', 'error');
      return;
    }

    setIsAnimating(true);

    const updated = warehouses.map(w => {
      if (w.id === movementForm.warehouseId) {
        const movement = {
          id: `MOV-${String(Date.now()).slice(-6)}`,
          productName: movementForm.productName,
          quantity: movementForm.quantity,
          type: movementForm.type,
          date: movementForm.date || new Date().toISOString().split('T')[0],
          notes: movementForm.notes || '',
          status: 'completed'
        };
        const currentMovements = w.movements || [];
        return { ...w, movements: [...currentMovements, movement], updatedAt: new Date().toISOString().split('T')[0] };
      }
      return w;
    });

    setWarehouses(updated);
    setFilteredWarehouses(updated);
    localStorage.setItem('warehousesData', JSON.stringify(updated));
    setShowMovementModal(false);
    resetMovementForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast('✅ Movement added successfully!', 'success');
    }, 300);
  };

  // ====== BULK OPERATIONS ======
  const handleBulkDelete = () => {
    if (!selectedIds.length) return;
    if (window.confirm(`Delete ${selectedIds.length} warehouses?`)) {
      const updated = warehouses.filter(w => !selectedIds.includes(w.id));
      setWarehouses(updated);
      setFilteredWarehouses(updated);
      localStorage.setItem('warehousesData', JSON.stringify(updated));
      setSelectedIds([]);
      setIsBulkMode(false);
      showToast(`🗑️ ${selectedIds.length} warehouses deleted!`, 'info');
    }
  };

  const handleBulkStatusUpdate = (status) => {
    if (!selectedIds.length) return;
    const updated = warehouses.map(w => 
      selectedIds.includes(w.id) ? { ...w, status, updatedAt: new Date().toISOString().split('T')[0] } : w
    );
    setWarehouses(updated);
    setFilteredWarehouses(updated);
    localStorage.setItem('warehousesData', JSON.stringify(updated));
    setSelectedIds([]);
    showToast(`✅ ${selectedIds.length} warehouses updated!`, 'success');
  };

  // ====== RESET FORMS ======
  const resetForm = () => {
    setWarehouseForm({
      name: '',
      code: '',
      location: '',
      city: '',
      state: '',
      pincode: '',
      address: '',
      manager: '',
      phone: '',
      email: '',
      capacity: 0,
      usedCapacity: 0,
      status: 'active',
      type: 'main',
      products: [],
      coordinates: { lat: 0, lng: 0 }
    });
    setSelectedWarehouse(null);
  };

  const resetTransferForm = () => {
    setTransferForm({
      fromWarehouse: '',
      toWarehouse: '',
      productId: '',
      productName: '',
      quantity: 0,
      transferDate: new Date().toISOString().split('T')[0],
      status: 'pending',
      notes: ''
    });
  };

  const resetStockForm = () => {
    setStockForm({
      productId: '',
      productName: '',
      quantity: 0,
      type: 'add',
      warehouseId: '',
      notes: ''
    });
  };

  const resetMovementForm = () => {
    setMovementForm({
      warehouseId: '',
      productName: '',
      quantity: 0,
      type: 'in',
      date: new Date().toISOString().split('T')[0],
      notes: ''
    });
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredWarehouses.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredWarehouses.map(w => w.id));
    }
  };

  // Get unique product names for dropdown
  const getProductNames = () => {
    const names = new Set();
    warehouses.forEach(w => {
      if (w.products) {
        w.products.forEach(p => names.add(p.productName));
      }
    });
    return Array.from(names);
  };

  // Get all movements across warehouses
  const getAllMovements = () => {
    const allMovements = [];
    warehouses.forEach(w => {
      if (w.movements) {
        w.movements.forEach(m => {
          allMovements.push({
            ...m,
            warehouseName: w.name,
            warehouseCode: w.code
          });
        });
      }
    });
    return allMovements.sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  // Get all transfers
  const getAllTransfers = () => {
    const transfers = [];
    warehouses.forEach(w => {
      if (w.movements) {
        w.movements.forEach(m => {
          if (m.type === 'transfer') {
            transfers.push({
              ...m,
              fromWarehouse: m.from || w.name,
              toWarehouse: m.to || 'Unknown',
              warehouseName: w.name
            });
          }
        });
      }
    });
    return transfers.sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  // ====== RENDER WAREHOUSE LIST (GRID VIEW) ======
  const renderWarehouseGrid = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
      {filteredWarehouses.length === 0 ? (
        <div className="col-span-full text-center py-8 sm:py-12">
          <div className="text-3xl sm:text-4xl mb-2">🏭</div>
          <p className="text-gray-400 dark:text-gray-500 text-sm sm:text-base">No warehouses found</p>
        </div>
      ) : (
        filteredWarehouses.map((warehouse) => {
          const utilization = warehouse.capacity > 0 ? Math.round((warehouse.usedCapacity / warehouse.capacity) * 100) : 0;
          const isActive = warehouse.status === 'active';

          return (
            <div key={warehouse.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-300">
              
              {/* Header */}
              <div className="p-2.5 sm:p-3 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-gradient-to-r from-emerald-50/50 to-orange-50/50 dark:from-emerald-900/10 dark:to-orange-900/10">
                <div className="flex items-center gap-1.5 sm:gap-2 flex-1 min-w-0">
                  {isBulkMode && (
                    <input 
                      type="checkbox" 
                      checked={selectedIds.includes(warehouse.id)} 
                      onChange={() => toggleSelect(warehouse.id)} 
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 flex-shrink-0" 
                      onClick={(e) => e.stopPropagation()} 
                    />
                  )}
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">
                    <Warehouse className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-xs sm:text-sm text-gray-800 dark:text-white truncate">{warehouse.name}</p>
                    <p className="text-[8px] sm:text-[10px] text-gray-400 dark:text-gray-500 truncate">{warehouse.code} • {warehouse.city}</p>
                  </div>
                </div>
                <StatusBadge status={warehouse.status} />
              </div>

              {/* Body */}
              <div className="p-2.5 sm:p-3 space-y-1.5 sm:space-y-2 text-[10px] sm:text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Manager:</span>
                  <span className="font-medium text-gray-700 dark:text-gray-300 truncate max-w-[50%]">{warehouse.manager}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Location:</span>
                  <span className="text-gray-600 dark:text-gray-300 truncate max-w-[50%]">{warehouse.location}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Capacity:</span>
                  <span className="text-gray-600 dark:text-gray-300">{warehouse.usedCapacity} / {warehouse.capacity}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Products:</span>
                  <span className="text-gray-600 dark:text-gray-300">{warehouse.products?.length || 0}</span>
                </div>

                {/* Capacity Bar */}
                <div className="mt-0.5 sm:mt-1">
                  <div className="flex justify-between text-[7px] sm:text-[9px] text-gray-400">
                    <span>Utilization</span>
                    <span>{utilization}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        utilization > 80 ? 'bg-red-500' : 
                        utilization > 60 ? 'bg-orange-500' : 
                        'bg-emerald-500'
                      }`}
                      style={{ width: `${Math.min(utilization, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-1.5 sm:pt-2 border-t border-gray-100 dark:border-gray-700 flex items-center gap-0.5 sm:gap-1">
                  <button 
                    onClick={() => handleEditWarehouse(warehouse)} 
                    className="flex-1 py-0.5 sm:py-1 text-center text-[8px] sm:text-[10px] bg-orange-50 text-orange-600 hover:bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:hover:bg-orange-900/40 rounded transition-all font-medium"
                  >
                    <Edit className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5" />Edit
                  </button>
                  
                  <button 
                    onClick={() => handleToggleStatus(warehouse.id)}
                    className={`flex-1 py-0.5 sm:py-1 text-center text-[8px] sm:text-[10px] transition-all rounded font-medium ${
                      isActive 
                        ? 'bg-gray-50 text-gray-600 hover:bg-gray-100 dark:bg-gray-700/30 dark:text-gray-400 dark:hover:bg-gray-700/50' 
                        : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:hover:bg-emerald-900/40'
                    }`}
                  >
                    {isActive ? '⛔' : '✅'}
                    <span className="hidden xs:inline ml-0.5">{isActive ? 'Inactive' : 'Active'}</span>
                  </button>
                  
                  <button 
                    onClick={() => setShowDeleteModal(warehouse.id)} 
                    className="py-0.5 sm:py-1 px-1.5 sm:px-2 text-center text-[8px] sm:text-[10px] bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/40 rounded transition-all"
                  >
                    <Trash2 className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  </button>
                </div>

                {/* Quick Actions */}
                <div className="flex items-center gap-0.5 sm:gap-1">
                  <button 
                    onClick={() => { setSelectedWarehouse(warehouse); setShowStockModal(true); }}
                    className="flex-1 py-0.5 text-center text-[7px] sm:text-[9px] transition-all rounded font-medium bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:hover:bg-blue-900/40"
                  >
                    <Package className="w-2 h-2 sm:w-2.5 sm:h-2.5 inline mr-0.5" />Stock
                  </button>
                  <button 
                    onClick={() => { setTransferForm({ ...transferForm, fromWarehouse: warehouse.id }); setShowTransferModal(true); }}
                    className="flex-1 py-0.5 text-center text-[7px] sm:text-[9px] transition-all rounded font-medium bg-purple-50 text-purple-600 hover:bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400 dark:hover:bg-purple-900/40"
                  >
                    <Move className="w-2 h-2 sm:w-2.5 sm:h-2.5 inline mr-0.5" />Transfer
                  </button>
                  <button 
                    onClick={() => { setShowMovementModal(true); setMovementForm({ ...movementForm, warehouseId: warehouse.id }); }}
                    className="flex-1 py-0.5 text-center text-[7px] sm:text-[9px] transition-all rounded font-medium bg-green-50 text-green-600 hover:bg-green-100 dark:bg-green-900/20 dark:text-green-400 dark:hover:bg-green-900/40"
                  >
                    <Activity className="w-2 h-2 sm:w-2.5 sm:h-2.5 inline mr-0.5" />Move
                  </button>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );

  // ====== RENDER WAREHOUSE LIST (TABLE VIEW - MOBILE OPTIMIZED) ======
  const renderWarehouseTableView = () => (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-x-auto">
      <table className="w-full text-xs sm:text-sm">
        <thead className="bg-gray-50 dark:bg-gray-700/30">
          <tr>
            {isBulkMode && (
              <th className="px-1 sm:px-2 py-1.5 sm:py-2 w-6 sm:w-8">
                <input 
                  type="checkbox" 
                  checked={selectedIds.length === filteredWarehouses.length && filteredWarehouses.length > 0} 
                  onChange={toggleSelectAll} 
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" 
                />
              </th>
            )}
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 uppercase">Warehouse</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 uppercase hidden xs:table-cell">Code</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 uppercase hidden sm:table-cell">Location</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 uppercase hidden md:table-cell">Manager</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 uppercase hidden lg:table-cell">Capacity</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 uppercase hidden xl:table-cell">Products</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-left text-[7px] sm:text-[10px] font-semibold text-gray-500 uppercase">Status</th>
            <th className="px-1 sm:px-2 py-1.5 sm:py-2 text-center text-[7px] sm:text-[10px] font-semibold text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredWarehouses.length === 0 ? (
            <tr>
              <td colSpan={isBulkMode ? 9 : 8} className="px-2 sm:px-4 py-6 sm:py-8 text-center text-gray-400 text-sm">
                <div className="text-3xl sm:text-4xl mb-2">🏭</div>
                No warehouses found
              </td>
            </tr>
          ) : (
            filteredWarehouses.map((warehouse) => {
              const utilization = warehouse.capacity > 0 ? Math.round((warehouse.usedCapacity / warehouse.capacity) * 100) : 0;
              
              return (
                <tr key={warehouse.id} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all">
                  {isBulkMode && (
                    <td className="px-1 sm:px-2 py-1.5 sm:py-2">
                      <input 
                        type="checkbox" 
                        checked={selectedIds.includes(warehouse.id)} 
                        onChange={() => toggleSelect(warehouse.id)} 
                        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" 
                      />
                    </td>
                  )}
                  <td className="px-1 sm:px-2 py-1.5 sm:py-2">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">
                        <Warehouse className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                      </div>
                      <span className="font-medium text-gray-800 dark:text-white text-[8px] sm:text-[10px] truncate max-w-[50px] sm:max-w-[100px]">{warehouse.name}</span>
                    </div>
                    <span className="text-[6px] sm:text-[8px] text-gray-400 xs:hidden">{warehouse.code}</span>
                  </td>
                  <td className="px-1 sm:px-2 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-500 dark:text-gray-400 hidden xs:table-cell">{warehouse.code}</td>
                  <td className="px-1 sm:px-2 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 truncate max-w-[60px] sm:max-w-[120px] hidden sm:table-cell">{warehouse.location}</td>
                  <td className="px-1 sm:px-2 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 truncate max-w-[60px] hidden md:table-cell">{warehouse.manager}</td>
                  <td className="px-1 sm:px-2 py-1.5 sm:py-2 hidden lg:table-cell">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300">{warehouse.usedCapacity} / {warehouse.capacity}</span>
                      <div className="w-12 sm:w-16 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            utilization > 80 ? 'bg-red-500' : 
                            utilization > 60 ? 'bg-orange-500' : 
                            'bg-emerald-500'
                          }`}
                          style={{ width: `${Math.min(utilization, 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-1 sm:px-2 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 text-center hidden xl:table-cell">{warehouse.products?.length || 0}</td>
                  <td className="px-1 sm:px-2 py-1.5 sm:py-2"><StatusBadge status={warehouse.status} /></td>
                  <td className="px-1 sm:px-2 py-1.5 sm:py-2">
                    <div className="flex items-center justify-center gap-0.5 sm:gap-1">
                      <button 
                        onClick={() => handleEditWarehouse(warehouse)} 
                        className="p-0.5 sm:p-1 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded transition-all"
                        title="Edit"
                      >
                        <Edit className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </button>
                      <button 
                        onClick={() => handleToggleStatus(warehouse.id)} 
                        className={`p-0.5 sm:p-1 rounded transition-all ${
                          warehouse.status === 'active' 
                            ? 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700' 
                            : 'text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20'
                        }`}
                        title={warehouse.status === 'active' ? 'Deactivate' : 'Activate'}
                      >
                        {warehouse.status === 'active' ? <X className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
                      </button>
                      <button 
                        onClick={() => setShowDeleteModal(warehouse.id)} 
                        className="p-0.5 sm:p-1 text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-all"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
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
  );

  // ====== RENDER STOCK MOVEMENTS ======
  const renderStockMovements = () => {
    const movements = getAllMovements();
    
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-3 sm:p-4 border-b border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <h3 className="font-semibold text-gray-800 dark:text-white text-sm sm:text-base">Stock Movements</h3>
          <button 
            onClick={() => { setShowMovementModal(true); }}
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg text-[10px] sm:text-xs font-medium hover:from-emerald-700 hover:to-orange-600 transition-all"
          >
            <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5 inline mr-1" />Add Movement
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full  text-xs sm:text-sm">
            <thead className="bg-gray-50 dark:bg-gray-700/30">
              <tr>
                <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase">ID</th>
                <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase">Product</th>
                <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-center text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase">Qty</th>
                <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase">Type</th>
                <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase hidden xs:table-cell">Warehouse</th>
                <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase hidden sm:table-cell">Date</th>
                <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {movements.length === 0 ? (
                <tr><td colSpan="7" className="px-2 sm:px-4 py-6 sm:py-8 text-center text-gray-400 text-sm">No movements recorded</td></tr>
              ) : (
                movements.slice(0, 20).map((m, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all">
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-[10px] font-medium text-gray-600 dark:text-gray-300">{m.id}</td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-800 dark:text-white truncate max-w-[50px] sm:max-w-[100px]">{m.productName}</td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-center font-semibold text-gray-800 dark:text-white">{m.quantity}</td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2">
                      <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[6px] sm:text-[8px] font-medium ${
                        m.type === 'in' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                        m.type === 'out' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                        'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                      }`}>
                        {m.type.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 truncate max-w-[40px] sm:max-w-[80px] hidden xs:table-cell">{m.warehouseName || m.warehouseCode}</td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-500 hidden sm:table-cell">{m.date}</td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2">
                      <StatusBadge status={m.status || 'completed'} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {movements.length > 20 && (
          <div className="p-2 sm:p-3 text-center text-[8px] sm:text-xs text-gray-400 border-t border-gray-100 dark:border-gray-700">
            Showing 20 of {movements.length} movements
          </div>
        )}
      </div>
    );
  };

  // ====== RENDER WAREHOUSE TRANSFERS ======
  const renderWarehouseTransfers = () => {
    const transfers = getAllTransfers();
    
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-3 sm:p-4 border-b border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <h3 className="font-semibold text-gray-800 dark:text-white text-sm sm:text-base">Warehouse Transfers</h3>
          <button 
            onClick={() => { setShowTransferModal(true); }}
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg text-[10px] sm:text-xs font-medium hover:from-purple-700 hover:to-purple-800 transition-all"
          >
            <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5 inline mr-1" />New Transfer
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead className="bg-gray-50 dark:bg-gray-700/30">
              <tr>
                <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase">ID</th>
                <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase">Product</th>
                <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-center text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase">Qty</th>
                <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase hidden xs:table-cell">From</th>
                <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase hidden sm:table-cell">To</th>
                <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase hidden md:table-cell">Date</th>
                <th className="px-2 sm:px-4 py-1.5 sm:py-2 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {transfers.length === 0 ? (
                <tr><td colSpan="7" className="px-2 sm:px-4 py-6 sm:py-8 text-center text-gray-400 text-sm">No transfers recorded</td></tr>
              ) : (
                transfers.slice(0, 20).map((t, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all">
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-[10px] font-medium text-gray-600 dark:text-gray-300">{t.id}</td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-800 dark:text-white truncate max-w-[50px] sm:max-w-[100px]">{t.productName}</td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-center font-semibold text-gray-800 dark:text-white">{t.quantity}</td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 truncate max-w-[40px] sm:max-w-[80px] hidden xs:table-cell">{t.fromWarehouse}</td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 truncate max-w-[40px] sm:max-w-[80px] hidden sm:table-cell">{t.toWarehouse}</td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-[10px] text-gray-500 hidden md:table-cell">{t.date}</td>
                    <td className="px-2 sm:px-4 py-1.5 sm:py-2">
                      <StatusBadge status={t.status || 'completed'} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {transfers.length > 20 && (
          <div className="p-2 sm:p-3 text-center text-[8px] sm:text-xs text-gray-400 border-t border-gray-100 dark:border-gray-700">
            Showing 20 of {transfers.length} transfers
          </div>
        )}
      </div>
    );
  };

  // ====== REPORTS WITH CHARTS - Mobile Optimized ======
  const renderReports = () => {
    const totalCapacity = warehouses.reduce((sum, w) => sum + (w.capacity || 0), 0);
    const usedCapacity = warehouses.reduce((sum, w) => sum + (w.usedCapacity || 0), 0);
    const totalProducts = warehouses.reduce((sum, w) => sum + (w.products?.length || 0), 0);
    const totalMovements = warehouses.reduce((sum, w) => sum + (w.movements?.length || 0), 0);

    // Calculate warehouse capacity data for donut chart
    const warehouseCapacityData = warehouses.map(w => ({
      name: w.name,
      used: w.usedCapacity || 0,
      available: (w.capacity || 0) - (w.usedCapacity || 0),
      total: w.capacity || 0,
      utilization: w.capacity > 0 ? Math.round((w.usedCapacity / w.capacity) * 100) : 0
    }));

    // Calculate monthly stock movement data
    const getMonthlyMovements = () => {
      const monthlyData = {};
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      
      months.forEach(month => {
        monthlyData[month] = { in: 0, out: 0, transfer: 0 };
      });

      warehouses.forEach(w => {
        if (w.movements && Array.isArray(w.movements)) {
          w.movements.forEach(m => {
            if (m.date) {
              const date = new Date(m.date);
              const month = months[date.getMonth()];
              if (month && monthlyData[month]) {
                const qty = m.quantity || 0;
                if (m.type === 'in') monthlyData[month].in += qty;
                else if (m.type === 'out') monthlyData[month].out += qty;
                else if (m.type === 'transfer') monthlyData[month].transfer += qty;
              }
            }
          });
        }
      });

      return months.map(month => ({
        month,
        in: monthlyData[month]?.in || 0,
        out: monthlyData[month]?.out || 0,
        transfer: monthlyData[month]?.transfer || 0
      }));
    };

    const monthlyData = getMonthlyMovements();

    // Calculate stock distribution by warehouse
    const stockDistribution = warehouses.map(w => ({
      name: w.name || 'Unknown',
      code: w.code || 'N/A',
      products: w.products?.length || 0,
      totalItems: w.products?.reduce((sum, p) => sum + (p.quantity || 0), 0) || 0
    })).sort((a, b) => b.totalItems - a.totalItems);

    // Calculate product category distribution
    const getCategoryDistribution = () => {
      const categories = {};
      warehouses.forEach(w => {
        if (w.products && Array.isArray(w.products)) {
          w.products.forEach(p => {
            const category = p.category || 'Uncategorized';
            if (!categories[category]) {
              categories[category] = { count: 0, items: 0 };
            }
            categories[category].count += 1;
            categories[category].items += p.quantity || 0;
          });
        }
      });
      return Object.entries(categories).map(([name, data]) => ({
        name,
        count: data.count,
        items: data.items
      })).sort((a, b) => b.items - a.items);
    };

    const categoryData = getCategoryDistribution();

    // Calculate Fast Moving Products (Top 5 by quantity)
    const getFastMovingProducts = () => {
      const productMap = {};
      warehouses.forEach(w => {
        if (w.products && Array.isArray(w.products)) {
          w.products.forEach(p => {
            if (!productMap[p.productName]) {
              productMap[p.productName] = {
                name: p.productName,
                totalQuantity: 0,
                warehouses: [],
                category: p.category || 'Uncategorized'
              };
            }
            productMap[p.productName].totalQuantity += p.quantity || 0;
            productMap[p.productName].warehouses.push(w.name);
          });
        }
      });
      return Object.values(productMap)
        .sort((a, b) => b.totalQuantity - a.totalQuantity)
        .slice(0, 5);
    };

    const fastMovingProducts = getFastMovingProducts();

    // Get recent movements
    const getRecentMovements = () => {
      const allMovements = [];
      warehouses.forEach(w => {
        if (w.movements && Array.isArray(w.movements)) {
          w.movements.forEach(m => {
            allMovements.push({
              ...m,
              warehouse: w.name,
              warehouseCode: w.code
            });
          });
        }
      });
      return allMovements.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
    };

    const recentMovements = getRecentMovements();

    // Chart Colors
    const chartColors = [
      '#10B981', '#F59E0B', '#3B82F6', '#8B5CF6', 
      '#EF4444', '#EC4899', '#14B8A6', '#F97316'
    ];

    // Donut Chart Component - Mobile optimized
    const DonutChart = ({ data = [], total = 0, colors = [], label = '', centerText = '' }) => {
      const radius = 60;
      const strokeWidth = 25;
      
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
          <div className="relative">
            <svg viewBox="0 0 200 200" className="w-36 h-36 sm:w-44 sm:h-44">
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
              <circle cx="100" cy="100" r="40" fill="white" className="dark:fill-gray-800" />
              <text 
                x="100" 
                y="95" 
                textAnchor="middle" 
                className="text-base sm:text-lg font-bold fill-gray-800 dark:fill-white"
              >
                {centerText || '0%'}
              </text>
              <text 
                x="100" 
                y="115" 
                textAnchor="middle" 
                className="text-[7px] sm:text-[8px] fill-gray-400"
              >
                {label || 'Total'}
              </text>
            </svg>
          </div>
          <div className="flex flex-wrap justify-center gap-1 sm:gap-2 mt-1">
            {segments.map((segment, index) => (
              <div key={index} className="flex items-center gap-0.5 sm:gap-1">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full" style={{ backgroundColor: segment.color }} />
                <span className="text-[7px] sm:text-[8px] text-gray-600 dark:text-gray-400 truncate max-w-[40px] sm:max-w-[60px]">
                  {segment.label || 'Unknown'} ({Math.round(segment.percentage)}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    };

    // Line Chart Component - Mobile optimized
    const LineChart = ({ data = [], colors = [] }) => {
      const maxValue = Math.max(
        ...data.map(d => Math.max(d.in || 0, d.out || 0, d.transfer || 0)),
        1
      );
      
      const chartHeight = 120;
      const chartWidth = 300;
      const padding = 15;
      
      const getY = (value) => {
        return chartHeight - padding - (value / maxValue) * (chartHeight - padding * 2);
      };
      
      const getX = (index) => {
        return padding + (index / (Math.max(data.length - 1, 1))) * (chartWidth - padding * 2);
      };

      const lines = [
        { key: 'in', color: colors[0] || '#10B981', label: 'Stock In' },
        { key: 'out', color: colors[1] || '#EF4444', label: 'Stock Out' },
        { key: 'transfer', color: colors[2] || '#8B5CF6', label: 'Transfer' }
      ];

      return (
        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${chartWidth + padding * 2} ${chartHeight + padding * 2}`} className="w-full h-40 sm:h-48">
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
              const y = padding + (1 - ratio) * (chartHeight - padding * 2);
              return (
                <g key={index}>
                  <line
                    x1={padding}
                    y1={y}
                    x2={chartWidth}
                    y2={y}
                    stroke="#E5E7EB"
                    strokeWidth="0.5"
                    className="dark:stroke-gray-700"
                  />
                  <text
                    x={padding - 3}
                    y={y + 2}
                    textAnchor="end"
                    className="text-[5px] sm:text-[6px] fill-gray-400"
                  >
                    {Math.round(maxValue * ratio)}
                  </text>
                </g>
              );
            })}

            {/* Lines */}
            {lines.map((line, lineIndex) => {
              const points = data.map((d, i) => ({
                x: getX(i),
                y: getY(d[line.key] || 0)
              }));

              return (
                <g key={lineIndex}>
                  <polyline
                    points={points.map(p => `${p.x},${p.y}`).join(' ')}
                    fill="none"
                    stroke={line.color}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {points.map((p, i) => (
                    <circle
                      key={i}
                      cx={p.x}
                      cy={p.y}
                      r="2.5"
                      fill={line.color}
                      className="cursor-pointer hover:r-4 transition-all"
                    />
                  ))}
                </g>
              );
            })}

            {/* X-axis labels */}
            {data.map((d, i) => {
              const x = getX(i);
              return (
                <text
                  key={i}
                  x={x}
                  y={chartHeight + padding + 8}
                  textAnchor="middle"
                  className="text-[5px] sm:text-[6px] fill-gray-400"
                >
                  {d.month || ''}
                </text>
              );
            })}
          </svg>
          
          {/* Legend */}
          <div className="flex justify-center gap-2 sm:gap-4 mt-0.5 sm:mt-1">
            {lines.map((line, index) => (
              <div key={index} className="flex items-center gap-0.5 sm:gap-1">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full" style={{ backgroundColor: line.color }} />
                <span className="text-[7px] sm:text-[8px] text-gray-600 dark:text-gray-400">{line.label}</span>
              </div>
            ))}
          </div>
        </div>
      );
    };

    // Horizontal Bar Chart - Mobile optimized
    const HorizontalBarChart = ({ data = [], colors = [] }) => {
      const maxValue = Math.max(...data.map(d => d.value || 0), 1);
      
      return (
        <div className="space-y-1.5 sm:space-y-2">
          {data.map((item, index) => {
            const percentage = ((item.value || 0) / maxValue) * 100;
            const color = colors[index % colors.length] || '#10B981';
            
            return (
              <div key={index} className="space-y-0.5">
                <div className="flex justify-between text-[8px] sm:text-[10px]">
                  <span className="text-gray-700 dark:text-gray-300 truncate max-w-[40%] sm:max-w-[60%]">{item.label || 'Unknown'}</span>
                  <span className="text-gray-500">{item.value || 0}</span>
                </div>
                <div className="w-full h-2 sm:h-2.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-700 ease-out"
                    style={{ 
                      width: `${Math.min(percentage, 100)}%`,
                      backgroundColor: color
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      );
    };

    // Pie Chart Component - Mobile optimized
    const PieChart = ({ data = [], colors = [], label = '' }) => {
      const total = data.reduce((sum, d) => sum + (d.value || 0), 0);
      const radius = 60;
      
      let currentAngle = 0;
      const segments = data.map((item, index) => {
        const percentage = total > 0 ? ((item.value || 0) / total) * 100 : 0;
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
          path: `M 100 100 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`,
          color: colors[index % colors.length] || '#10B981'
        };
      });

      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 200 200" className="w-36 h-36 sm:w-44 sm:h-44">
            {segments.map((segment, index) => (
              <path
                key={index}
                d={segment.path}
                fill={segment.color}
                className="transition-all duration-500 hover:opacity-80 cursor-pointer"
              />
            ))}
            <circle cx="100" cy="100" r="30" fill="white" className="dark:fill-gray-800" />
            <text 
              x="100" 
              y="95" 
              textAnchor="middle" 
              className="text-sm sm:text-base font-bold fill-gray-800 dark:text-white"
            >
              {total}
            </text>
            <text 
              x="100" 
              y="115" 
              textAnchor="middle" 
              className="text-[7px] sm:text-[8px] fill-gray-400"
            >
              {label || 'Total Items'}
            </text>
          </svg>
          <div className="flex flex-wrap justify-center gap-1 sm:gap-2 mt-1">
            {segments.map((segment, index) => (
              <div key={index} className="flex items-center gap-0.5 sm:gap-1">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full" style={{ backgroundColor: segment.color }} />
                <span className="text-[7px] sm:text-[8px] text-gray-600 dark:text-gray-400 truncate max-w-[40px] sm:max-w-[60px]">
                  {segment.label || 'Unknown'} ({Math.round(segment.percentage)}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    };

    // If no data, show empty state
    if (warehouses.length === 0) {
      return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 sm:p-8 text-center">
          <div className="text-3xl sm:text-4xl mb-2">📊</div>
          <p className="text-gray-400 dark:text-gray-500 text-sm sm:text-base">No warehouse data available for reports</p>
          <p className="text-xs text-gray-400 mt-1">Add warehouses to see analytics</p>
        </div>
      );
    }

    return (
      <div className="space-y-3 sm:space-y-4">
        {/* Summary Cards */}
        <div className="grid grid-cols-4 sm:grid-cols-4 gap-2 sm:gap-3">
          {[
            { icon: <Warehouse className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Total Warehouses', value: warehouses.length, color: 'emerald' },
            { icon: <Box className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Total Capacity', value: `${totalCapacity} units`, color: 'blue' },
            { icon: <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Total Products', value: totalProducts, color: 'orange' },
            { icon: <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Total Movements', value: totalMovements, color: 'purple' }
          ].map((stat, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-2.5 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className={`w-6 h-6 sm:w-8 sm:h-8 bg-${stat.color}-100 dark:bg-${stat.color}-900/30 rounded-lg flex items-center justify-center text-${stat.color}-600 dark:text-${stat.color}-400`}>
                {stat.icon}
              </div>
              <p className="text-sm sm:text-xl font-bold text-gray-800 dark:text-white mt-1 sm:mt-2">{stat.value}</p>
              <p className="text-[8px] sm:text-xs text-gray-400 dark:text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Chart Grid - Row 1: Warehouse Capacity & Monthly Stock Movement */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          {/* 1. Warehouse Capacity Donut Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                  <BarChart3 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500" />
                  Warehouse Capacity
                </h3>
                <p className="text-[8px] sm:text-[10px] text-gray-400">Occupied vs Available</p>
              </div>
              <span className="text-[8px] sm:text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                {totalCapacity > 0 ? Math.round((usedCapacity / totalCapacity) * 100) : 0}% Used
              </span>
            </div>
            <div className="flex justify-center">
              <DonutChart 
                data={[
                  { label: 'Used', value: usedCapacity },
                  { label: 'Available', value: Math.max(0, totalCapacity - usedCapacity) }
                ]}
                total={totalCapacity || 1}
                colors={['#10B981', '#E5E7EB']}
                label="Total Capacity"
                centerText={totalCapacity > 0 ? `${Math.round((usedCapacity / totalCapacity) * 100)}%` : '0%'}
              />
            </div>
          </div>

          {/* 2. Monthly Stock Movement Line Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                  <TrendingUpIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500" />
                  Monthly Movement
                </h3>
                <p className="text-[8px] sm:text-[10px] text-gray-400">Inventory trends</p>
              </div>
            </div>
            <LineChart 
              data={monthlyData} 
              colors={['#10B981', '#EF4444', '#8B5CF6']}
            />
          </div>
        </div>

        {/* Chart Grid - Row 2: Stock Distribution & Product Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          {/* 3. Stock Distribution by Warehouse */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                  <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500" />
                  Stock Distribution
                </h3>
                <p className="text-[8px] sm:text-[10px] text-gray-400">Across warehouses</p>
              </div>
            </div>
            <HorizontalBarChart 
              data={stockDistribution.map(w => ({
                label: `${w.name} (${w.code})`,
                value: w.totalItems
              }))}
              colors={['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EF4444', '#EC4899']}
            />
          </div>

          {/* 4. Product Category Distribution */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                  <PieChart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-500" />
                  Product Categories
                </h3>
                <p className="text-[8px] sm:text-[10px] text-gray-400">Inventory by category</p>
              </div>
            </div>
            <div className="flex justify-center">
              {categoryData.length > 0 ? (
                <PieChart 
                  data={categoryData.map(c => ({
                    label: c.name,
                    value: c.items
                  }))}
                  colors={['#10B981', '#F59E0B', '#3B82F6', '#8B5CF6', '#EF4444', '#EC4899', '#14B8A6', '#F97316']}
                  label="Total Items"
                />
              ) : (
                <p className="text-gray-400 text-xs sm:text-sm py-4 sm:py-8">No category data available</p>
              )}
            </div>
          </div>
        </div>

        {/* Chart Grid - Row 3: Fast Moving Products & Recent Movements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          {/* 5. Fast Moving Products */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                  <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-500" />
                  Fast Moving Products
                </h3>
                <p className="text-[8px] sm:text-[10px] text-gray-400">Top 5 by quantity</p>
              </div>
            </div>
            {fastMovingProducts.length > 0 ? (
              <HorizontalBarChart 
                data={fastMovingProducts.map(p => ({
                  label: `${p.name} (${p.category})`,
                  value: p.totalQuantity
                }))}
                colors={['#F59E0B', '#F97316', '#EF4444', '#EC4899', '#8B5CF6']}
              />
            ) : (
              <p className="text-gray-400 text-xs sm:text-sm py-4 text-center">No product data available</p>
            )}
          </div>

          {/* 6. Recent Movements */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                  <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500" />
                  Recent Movements
                </h3>
                <p className="text-[8px] sm:text-[10px] text-gray-400">Latest inventory movements</p>
              </div>
            </div>
            {recentMovements.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-[8px] sm:text-xs">
                  <thead className="bg-gray-50 dark:bg-gray-700/30">
                    <tr>
                      <th className="px-1.5 sm:px-2 py-1 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase">Product</th>
                      <th className="px-1.5 sm:px-2 py-1 text-center text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase">Qty</th>
                      <th className="px-1.5 sm:px-2 py-1 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase hidden xs:table-cell">Type</th>
                      <th className="px-1.5 sm:px-2 py-1 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase hidden sm:table-cell">Warehouse</th>
                      <th className="px-1.5 sm:px-2 py-1 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase hidden md:table-cell">Date</th>
                      <th className="px-1.5 sm:px-2 py-1 text-left text-[7px] sm:text-[8px] font-semibold text-gray-500 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentMovements.map((m, index) => (
                      <tr key={index} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30">
                        <td className="px-1.5 sm:px-2 py-1 text-[8px] sm:text-[9px] text-gray-800 dark:text-white truncate max-w-[30px] sm:max-w-[60px]">{m.productName}</td>
                        <td className="px-1.5 sm:px-2 py-1 text-[8px] sm:text-[9px] text-center font-semibold text-gray-800 dark:text-white">{m.quantity}</td>
                        <td className="px-1.5 sm:px-2 py-1 hidden xs:table-cell">
                          <span className={`px-1 sm:px-1.5 py-0.5 rounded-full text-[6px] sm:text-[7px] font-medium ${
                            m.type === 'in' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                            m.type === 'out' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                            'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                          }`}>
                            {m.type.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-1.5 sm:px-2 py-1 text-[8px] sm:text-[9px] text-gray-600 dark:text-gray-300 truncate max-w-[30px] sm:max-w-[50px] hidden sm:table-cell">{m.warehouse}</td>
                        <td className="px-1.5 sm:px-2 py-1 text-[8px] sm:text-[9px] text-gray-500 hidden md:table-cell">{m.date}</td>
                        <td className="px-1.5 sm:px-2 py-1">
                          <StatusBadge status={m.status || 'completed'} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-400 text-xs sm:text-sm py-4 text-center">No movements recorded</p>
            )}
          </div>
        </div>

        {/* Warehouse Performance Summary */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-3 sm:p-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500" />
              Warehouse Performance Summary
            </h3>
          </div>
          <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
            {warehouses.map(w => {
              const utilization = w.capacity > 0 ? Math.round((w.usedCapacity / w.capacity) * 100) : 0;
              return (
                <div key={w.id} className="space-y-0.5 sm:space-y-1">
                  <div className="flex justify-between text-[8px] sm:text-xs">
                    <span className="font-medium text-gray-700 dark:text-gray-300 truncate max-w-[40%] sm:max-w-[60%]">{w.name} ({w.code})</span>
                    <span className="text-gray-500">{w.products?.length || 0} products • {utilization}% used</span>
                  </div>
                  <div className="w-full h-1.5 sm:h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        utilization > 80 ? 'bg-red-500' : 
                        utilization > 60 ? 'bg-orange-500' : 
                        'bg-emerald-500'
                      }`}
                      style={{ width: `${Math.min(utilization, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // ====== RENDER LOCATION MAPPING - Mobile Optimized ======
  const renderLocationMapping = () => {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-3 sm:p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base">
            <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
            Warehouse Locations
          </h3>
          <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">Geographic distribution of all warehouses</p>
        </div>
        <div className="p-3 sm:p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {warehouses.map(w => (
              <div key={w.id} className="bg-gray-50 dark:bg-gray-700/30 rounded-lg p-3 sm:p-4 border border-gray-200 dark:border-gray-700">
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-xs sm:text-sm text-gray-800 dark:text-white truncate">{w.name}</h4>
                    <p className="text-[8px] sm:text-xs text-gray-500">{w.code}</p>
                    <p className="text-[8px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1 break-words">{w.address}</p>
                    <p className="text-[8px] sm:text-xs text-gray-400">{w.city}, {w.state} - {w.pincode}</p>
                    <div className="mt-1.5 sm:mt-2 flex items-center gap-1.5 sm:gap-2 text-[8px] sm:text-[10px] text-gray-500">
                      <Compass className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                      <span className="truncate">Lat: {w.coordinates?.lat || 'N/A'}, Lng: {w.coordinates?.lng || 'N/A'}</span>
                    </div>
                    <div className="mt-1.5 sm:mt-2 flex flex-wrap items-center gap-1 sm:gap-2">
                      <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[7px] sm:text-[8px] font-medium ${
                        w.status === 'active' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-gray-100 text-gray-500'
                      }`}>
                        {w.status}
                      </span>
                      <span className="px-1.5 sm:px-2 py-0.5 rounded-full text-[7px] sm:text-[8px] font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                        {w.type}
                      </span>
                      <span className="px-1.5 sm:px-2 py-0.5 rounded-full text-[7px] sm:text-[8px] font-medium bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
                        {w.products?.length || 0} products
                      </span>
                    </div>
                    <div className="mt-1.5 sm:mt-2">
                      <button 
                        onClick={() => window.open(`https://www.google.com/maps?q=${w.coordinates?.lat || 0},${w.coordinates?.lng || 0}`, '_blank')}
                        className="text-[8px] sm:text-xs text-emerald-600 hover:underline flex items-center gap-0.5 sm:gap-1"
                      >
                        <Navigation className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                        View on Map
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // ====== RENDER CONTENT BASED ON VIEW ======
  const renderViewContent = () => {
    switch(currentView) {
      case 'list':
        return viewMode === 'grid' ? renderWarehouseGrid() : renderWarehouseTableView();
      case 'movements':
        return renderStockMovements();
      case 'transfers':
        return renderWarehouseTransfers();
      case 'reports':
        return renderReports();
      case 'mapping':
        return renderLocationMapping();
      default:
        return renderWarehouseGrid();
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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 -mt-15 sm:-mt-15">
        <div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-orange-500">
              Warehouse Management
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 dark:text-gray-500 flex items-center gap-2 mt-0.5 sm:mt-1">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-gray-400 truncate">Manage inventory across multiple warehouses</span>
          </p>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <button 
            onClick={() => setIsBulkMode(!isBulkMode)} 
            className={`px-3 sm:px-4 py-1.5 sm:py-2 border rounded-lg transition-all text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 whitespace-nowrap ${
              isBulkMode 
                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600' 
                : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">Bulk</span>
          </button>
          <button 
            onClick={() => setShowTransferModal(true)} 
            className="px-2 sm:px-3 py-1.5 sm:py-2 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2 whitespace-nowrap"
          >
            <Move className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">Transfer Stock</span>
            <span className="xs:hidden">Transfer</span>
          </button>
          <button 
            onClick={() => setShowStockModal(true)} 
            className="px-2 sm:px-3 py-1.5 sm:py-2 border border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-all text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2 whitespace-nowrap"
          >
            <Package className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">Update Stock</span>
            <span className="xs:hidden">Stock</span>
          </button>
          <button 
            onClick={() => setShowAddModal(true)} 
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg hover:from-emerald-700 hover:to-orange-600 transition-all flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className=" xs:inline">Add Warehouse</span>
            
          </button>
        </div>
      </div>

      {/* ====== STATS ====== */}
      <div className="grid grid-cols-5 sm:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3">
        {[
          { icon: <Warehouse className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Total', value: stats.total, color: 'emerald' },
          { icon: <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Active', value: stats.active, color: 'emerald' },
          { icon: <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Products', value: stats.totalProducts, color: 'orange' },
          { icon: <Box className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Capacity', value: stats.totalCapacity > 0 ? `${Math.round((stats.usedCapacity / stats.totalCapacity) * 100)}%` : '0%', color: 'blue' },
          { icon: <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, label: 'Movements', value: stats.totalMovements, color: 'purple' }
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
        <div className="bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-xl p-3 sm:p-4 border border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 flex-shrink-0" />
            <span className="font-medium text-gray-700 dark:text-gray-300 text-sm sm:text-base">{selectedIds.length} selected</span>
          </div>
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 w-full sm:w-auto">
            <button onClick={() => handleBulkStatusUpdate('active')} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-[10px] sm:text-xs flex-1 sm:flex-none">✅ Activate</button>
            <button onClick={() => handleBulkStatusUpdate('inactive')} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 text-[10px] sm:text-xs flex-1 sm:flex-none">⛔ Deactivate</button>
            <button onClick={handleBulkDelete} className="px-2 sm:px-3 py-1 sm:py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 text-[10px] sm:text-xs flex-1 sm:flex-none">🗑️ Delete</button>
            <button onClick={() => { setSelectedIds([]); setIsBulkMode(false); }} className="px-2 sm:px-3 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-[10px] sm:text-xs flex-1 sm:flex-none">Cancel</button>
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
          <Warehouse className="w-3 h-3 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-1" />
          <span className="hidden xs:inline">Warehouse List</span>
          <span className="xs:hidden">List</span>
        </button>
        <button
          onClick={() => setCurrentView('movements')}
          className={`px-2.5 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
            currentView === 'movements'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <Activity className="w-3 h-3 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-1" />
          <span className="hidden xs:inline">Stock Movements</span>
          <span className="xs:hidden">Movements</span>
        </button>
        <button
          onClick={() => setCurrentView('transfers')}
          className={`px-2.5 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
            currentView === 'transfers'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <Move className="w-3 h-3 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-1" />
          <span className="hidden xs:inline">Warehouse Transfers</span>
          <span className="xs:hidden">Transfers</span>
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
        <button
          onClick={() => setCurrentView('mapping')}
          className={`px-2.5 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
            currentView === 'mapping'
              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <MapPin className="w-3 h-3 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-1" />
          <span className="hidden xs:inline">Location Mapping</span>
          <span className="xs:hidden">Mapping</span>
        </button>
      </div>

      {/* ====== SEARCH & VIEW TOGGLE ====== */}
      {currentView === 'list' && (
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search warehouses..." 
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
          {['all', 'active', 'inactive'].map(tab => (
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
                  {tab === 'active' ? stats.active : stats.inactive}
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* ====== CONTENT ====== */}
      {renderViewContent()}

      {/* ====== FOOTER ====== */}
      {filteredWarehouses.length > 0 && currentView === 'list' && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-[10px] sm:text-xs text-gray-400 dark:text-gray-500 border-t border-gray-100 dark:border-gray-700 pt-2 sm:pt-3">
          <span className="flex items-center gap-1.5 sm:gap-2">
            <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-500" />
            Showing <span className="text-emerald-600 font-semibold">{filteredWarehouses.length}</span> of <span className="text-orange-500 font-semibold">{warehouses.length}</span>
          </span>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />Active: {stats.active}</span>
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-gray-400 rounded-full" />Inactive: {stats.inactive}</span>
          </div>
        </div>
      )}

      {/* ====== MODALS - Mobile Optimized ====== */}
      {/* Add Warehouse Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start sm:items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto mt-40 sm:mt-20 lg:mt-40">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full lg:max-w-2xl max-w-[90%] sm:max-w-[90%] lg:w-3xl flex flex-col border border-orange-200 dark:border-orange-800 my-4 sm:my-8 lg:my-0 max-h-[65vh] sm:max-h-[90vh] lg:max-h-[70vh]">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm"><Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                Add Warehouse
              </h3>
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all flex-shrink-0">
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3">
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Warehouse Name <span className="text-red-500">*</span></label>
                  <input type="text" value={warehouseForm.name} onChange={(e) => setWarehouseForm({ ...warehouseForm, name: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Enter warehouse name" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Warehouse Code <span className="text-red-500">*</span></label>
                  <input type="text" value={warehouseForm.code} onChange={(e) => setWarehouseForm({ ...warehouseForm, code: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="WH-001" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Type</label>
                  <select value={warehouseForm.type} onChange={(e) => setWarehouseForm({ ...warehouseForm, type: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="main">Main</option>
                    <option value="distribution">Distribution</option>
                    <option value="secondary">Secondary</option>
                    <option value="fulfillment">Fulfillment</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Location <span className="text-red-500">*</span></label>
                  <input type="text" value={warehouseForm.location} onChange={(e) => setWarehouseForm({ ...warehouseForm, location: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="City, State" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">City</label>
                  <input type="text" value={warehouseForm.city} onChange={(e) => setWarehouseForm({ ...warehouseForm, city: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="City" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">State</label>
                  <input type="text" value={warehouseForm.state} onChange={(e) => setWarehouseForm({ ...warehouseForm, state: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="State" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Pincode</label>
                  <input type="text" value={warehouseForm.pincode} onChange={(e) => setWarehouseForm({ ...warehouseForm, pincode: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Pincode" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Address</label>
                  <textarea value={warehouseForm.address} onChange={(e) => setWarehouseForm({ ...warehouseForm, address: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" placeholder="Address" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Manager</label>
                  <input type="text" value={warehouseForm.manager} onChange={(e) => setWarehouseForm({ ...warehouseForm, manager: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Manager name" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Phone</label>
                  <input type="text" value={warehouseForm.phone} onChange={(e) => setWarehouseForm({ ...warehouseForm, phone: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Phone number" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Email</label>
                  <input type="email" value={warehouseForm.email} onChange={(e) => setWarehouseForm({ ...warehouseForm, email: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Email" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Capacity (units)</label>
                  <input type="number" value={warehouseForm.capacity} onChange={(e) => setWarehouseForm({ ...warehouseForm, capacity: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="1000" min="0" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Status</label>
                  <select value={warehouseForm.status} onChange={(e) => setWarehouseForm({ ...warehouseForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-xs sm:text-sm">Cancel</button>
              <button onClick={handleAddWarehouse} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-xs sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Add Warehouse'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Warehouse Modal */}
      {showEditModal && selectedWarehouse && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start sm:items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto mt-40">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full lg:max-w-2xl max-w-[95%] sm:max-w-[90%] flex flex-col border border-orange-200 dark:border-orange-800 my-4 sm:my-8 lg:my-0 max-h-[65vh]">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm"><Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                <span className="truncate">Edit Warehouse - {selectedWarehouse.name}</span>
              </h3>
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all flex-shrink-0">
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3">
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Warehouse Name <span className="text-red-500">*</span></label>
                  <input type="text" value={warehouseForm.name} onChange={(e) => setWarehouseForm({ ...warehouseForm, name: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Warehouse Code <span className="text-red-500">*</span></label>
                  <input type="text" value={warehouseForm.code} onChange={(e) => setWarehouseForm({ ...warehouseForm, code: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Type</label>
                  <select value={warehouseForm.type} onChange={(e) => setWarehouseForm({ ...warehouseForm, type: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="main">Main</option>
                    <option value="distribution">Distribution</option>
                    <option value="secondary">Secondary</option>
                    <option value="fulfillment">Fulfillment</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Location <span className="text-red-500">*</span></label>
                  <input type="text" value={warehouseForm.location} onChange={(e) => setWarehouseForm({ ...warehouseForm, location: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">City</label>
                  <input type="text" value={warehouseForm.city} onChange={(e) => setWarehouseForm({ ...warehouseForm, city: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">State</label>
                  <input type="text" value={warehouseForm.state} onChange={(e) => setWarehouseForm({ ...warehouseForm, state: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Pincode</label>
                  <input type="text" value={warehouseForm.pincode} onChange={(e) => setWarehouseForm({ ...warehouseForm, pincode: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Address</label>
                  <textarea value={warehouseForm.address} onChange={(e) => setWarehouseForm({ ...warehouseForm, address: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Manager</label>
                  <input type="text" value={warehouseForm.manager} onChange={(e) => setWarehouseForm({ ...warehouseForm, manager: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Phone</label>
                  <input type="text" value={warehouseForm.phone} onChange={(e) => setWarehouseForm({ ...warehouseForm, phone: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Email</label>
                  <input type="email" value={warehouseForm.email} onChange={(e) => setWarehouseForm({ ...warehouseForm, email: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Capacity (units)</label>
                  <input type="number" value={warehouseForm.capacity} onChange={(e) => setWarehouseForm({ ...warehouseForm, capacity: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" min="0" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Status</label>
                  <select value={warehouseForm.status} onChange={(e) => setWarehouseForm({ ...warehouseForm, status: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-xs sm:text-sm">Cancel</button>
              <button onClick={handleUpdateWarehouse} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-xs sm:text-sm shadow-lg shadow-emerald-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Update Warehouse'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transfer Stock Modal - Mobile Optimized */}
      {showTransferModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start sm:items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto mt-40">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full  max-w-[90%] sm:max-w-[90%] lg:max-w-2xl flex flex-col border border-blue-200 dark:border-blue-800 my-4 sm:my-8 lg:my-0 max-h-[85vh] sm:max-h-[90vh]">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm"><Move className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                Transfer Stock
              </h3>
              <button onClick={() => { setShowTransferModal(false); resetTransferForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all flex-shrink-0">
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="space-y-2.5 sm:space-y-3">
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">From Warehouse <span className="text-red-500">*</span></label>
                  <select value={transferForm.fromWarehouse} onChange={(e) => setTransferForm({ ...transferForm, fromWarehouse: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="">Select Source</option>
                    {warehouses.filter(w => w.status === 'active').map(w => (
                      <option key={w.id} value={w.id}>{w.name} ({w.code})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">To Warehouse <span className="text-red-500">*</span></label>
                  <select value={transferForm.toWarehouse} onChange={(e) => setTransferForm({ ...transferForm, toWarehouse: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="">Select Destination</option>
                    {warehouses.filter(w => w.status === 'active' && w.id !== transferForm.fromWarehouse).map(w => (
                      <option key={w.id} value={w.id}>{w.name} ({w.code})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Product <span className="text-red-500">*</span></label>
                  <input type="text" list="productNames" value={transferForm.productName} onChange={(e) => setTransferForm({ ...transferForm, productName: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Product name" />
                  <datalist id="productNames">
                    {getProductNames().map(name => (
                      <option key={name} value={name} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Quantity <span className="text-red-500">*</span></label>
                  <input type="number" value={transferForm.quantity} onChange={(e) => setTransferForm({ ...transferForm, quantity: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="0" min="1" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Transfer Date</label>
                  <input type="date" value={transferForm.transferDate} onChange={(e) => setTransferForm({ ...transferForm, transferDate: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={transferForm.notes} onChange={(e) => setTransferForm({ ...transferForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-blue-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" placeholder="Transfer notes..." />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowTransferModal(false); resetTransferForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-xs sm:text-sm">Cancel</button>
              <button onClick={handleTransfer} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all text-xs sm:text-sm shadow-lg shadow-blue-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Transfer Stock'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Update Stock Modal - Mobile Optimized */}
      {showStockModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start sm:items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto mt-40">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full  max-w-[90%] sm:max-w-[90%] lg:max-w-2xl flex flex-col border border-orange-200 dark:border-orange-800 my-4 sm:my-8 lg:my-0 max-h-[85vh] sm:max-h-[90vh]">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm"><Package className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                Update Stock
              </h3>
              <button onClick={() => { setShowStockModal(false); resetStockForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all flex-shrink-0">
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="space-y-2.5 sm:space-y-3">
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Warehouse <span className="text-red-500">*</span></label>
                  <select value={stockForm.warehouseId} onChange={(e) => setStockForm({ ...stockForm, warehouseId: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="">Select Warehouse</option>
                    {warehouses.filter(w => w.status === 'active').map(w => (
                      <option key={w.id} value={w.id}>{w.name} ({w.code})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Product <span className="text-red-500">*</span></label>
                  <input type="text" list="productNames" value={stockForm.productName} onChange={(e) => setStockForm({ ...stockForm, productName: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Product name" />
                  <datalist id="productNames">
                    {getProductNames().map(name => (
                      <option key={name} value={name} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Quantity <span className="text-red-500">*</span></label>
                  <input type="number" value={stockForm.quantity} onChange={(e) => setStockForm({ ...stockForm, quantity: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="0" min="1" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Operation Type</label>
                  <select value={stockForm.type} onChange={(e) => setStockForm({ ...stockForm, type: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="add">Add Stock</option>
                    <option value="remove">Remove Stock</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={stockForm.notes} onChange={(e) => setStockForm({ ...stockForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-orange-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" placeholder="Stock notes..." />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowStockModal(false); resetStockForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-xs sm:text-sm">Cancel</button>
              <button onClick={handleUpdateStock} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-medium hover:from-orange-600 hover:to-orange-700 transition-all text-xs sm:text-sm shadow-lg shadow-orange-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Update Stock'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Movement Modal - Mobile Optimized */}
      {showMovementModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start sm:items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto mt-40">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full  max-w-[90%] sm:max-w-[90%] lg:max-w-2xl flex flex-col border border-green-200 dark:border-green-800 my-4 sm:my-8 lg:my-0 max-h-[65vh] ">
            <div className="flex items-center justify-between p-3 sm:p-4 pb-2 sm:pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white text-[10px] sm:text-sm"><Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4" /></div>
                Add Stock Movement
              </h3>
              <button onClick={() => { setShowMovementModal(false); resetMovementForm(); }} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all flex-shrink-0">
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto flex-1">
              <div className="space-y-2.5 sm:space-y-3">
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Warehouse <span className="text-red-500">*</span></label>
                  <select value={movementForm.warehouseId} onChange={(e) => setMovementForm({ ...movementForm, warehouseId: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-green-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="">Select Warehouse</option>
                    {warehouses.filter(w => w.status === 'active').map(w => (
                      <option key={w.id} value={w.id}>{w.name} ({w.code})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Product <span className="text-red-500">*</span></label>
                  <input type="text" list="productNames" value={movementForm.productName} onChange={(e) => setMovementForm({ ...movementForm, productName: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-green-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="Product name" />
                  <datalist id="productNames">
                    {getProductNames().map(name => (
                      <option key={name} value={name} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Quantity <span className="text-red-500">*</span></label>
                  <input type="number" value={movementForm.quantity} onChange={(e) => setMovementForm({ ...movementForm, quantity: Number(e.target.value) })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-green-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" placeholder="0" min="1" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Movement Type</label>
                  <select value={movementForm.type} onChange={(e) => setMovementForm({ ...movementForm, type: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-green-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm">
                    <option value="in">Stock In</option>
                    <option value="out">Stock Out</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Date</label>
                  <input type="date" value={movementForm.date} onChange={(e) => setMovementForm({ ...movementForm, date: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-green-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300 mb-0.5">Notes</label>
                  <textarea value={movementForm.notes} onChange={(e) => setMovementForm({ ...movementForm, notes: e.target.value })} className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:border-green-400 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm resize-none" rows="2" placeholder="Movement notes..." />
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-3 sm:p-4 pt-2 sm:pt-3 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => { setShowMovementModal(false); resetMovementForm(); }} className="flex-1 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-xs sm:text-sm">Cancel</button>
              <button onClick={handleAddMovement} className="flex-1 py-1.5 sm:py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-medium hover:from-green-700 hover:to-green-800 transition-all text-xs sm:text-sm shadow-lg shadow-green-500/25" disabled={isAnimating}>
                {isAnimating ? <Loader className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin mx-auto" /> : 'Add Movement'}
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
              <div><h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white">Delete Warehouse</h3><p className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-500">This cannot be undone</p></div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">Are you sure you want to delete this warehouse?</p>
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

export default WarehouseManagement;