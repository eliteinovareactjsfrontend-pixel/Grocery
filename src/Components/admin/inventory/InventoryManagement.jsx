// src/Components/admin/inventory/InventoryManagement.jsx

import React, { useState, useEffect, useRef } from 'react';
import {
  Package, Search, Plus, Edit, Trash2, Eye, Download, Upload,
  Filter, RefreshCw, AlertCircle, CheckCircle, XCircle,
  TrendingUp, TrendingDown, BarChart3, Layers, Box,
  Warehouse, Truck, Clock, Calendar, DollarSign,
  Archive, X, ChevronDown, MoreVertical, Printer,
  FileSpreadsheet, FileJson, Hash, Tag, Copy,
  Move, Split, Merge, Scissors, GitBranch,
  TrendingUp as TrendUp, TrendingDown as TrendDown,
  Activity, Zap, Bell, BellRing, ShoppingBag,
  ArrowUpCircle, ArrowDownCircle, Repeat, Settings,
  Eye as ViewIcon, Pencil, Trash, Grid, List,
  ArrowUpRight, ArrowDownRight, Minus, Plus as PlusIcon,
  AlertTriangle, Shield, ShieldAlert, ShieldCheck,
  Building2, MapPin, Layers as LayersIcon, Boxes,
  PackageOpen, PackageCheck, PackageX, PackageSearch,
  PlusCircle
} from 'lucide-react';

// Import product data
import { products as freshProducts } from '../../data/FreshProductsData';
import { products as kitchenProducts } from '../../data/KitchenEssentialsData';
import { products as spicesProducts } from '../../data/SpicesAndDryFruitsData';
import { products as dairyProducts } from '../../data/DairyProductsAndSnacksData';

const InventoryManagement = () => {
  const [inventory, setInventory] = useState([]);
  const [filteredInventory, setFilteredInventory] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedWarehouse, setSelectedWarehouse] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const fileInputRef = useRef(null);
  
  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showAdjustModal, setShowAdjustModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showBulkImport, setShowBulkImport] = useState(false);
  const [showStockInModal, setShowStockInModal] = useState(false);
  const [showStockOutModal, setShowStockOutModal] = useState(false);
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [showExpiryModal, setShowExpiryModal] = useState(false);
  const [showValuationModal, setShowValuationModal] = useState(false);
  const [showAlertsModal, setShowAlertsModal] = useState(false);
  const [showWarehouseModal, setShowWarehouseModal] = useState(false);
  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showAddWarehouseModal, setShowAddWarehouseModal] = useState(false);
  
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [stockHistory, setStockHistory] = useState([]);
  const [batches, setBatches] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [warehouses, setWarehouses] = useState([
    { id: 'WH-001', name: 'Warehouse A - Main', location: 'Mumbai', capacity: 10000, used: 6500 },
    { id: 'WH-002', name: 'Warehouse B - North', location: 'Delhi', capacity: 8000, used: 4200 },
    { id: 'WH-003', name: 'Warehouse C - South', location: 'Chennai', capacity: 6000, used: 3800 },
    { id: 'WH-004', name: 'Warehouse D - East', location: 'Kolkata', capacity: 5000, used: 2900 },
    { id: 'WH-005', name: 'Warehouse E - West', location: 'Ahmedabad', capacity: 4000, used: 2100 }
  ]);
  const [newWarehouse, setNewWarehouse] = useState({
    name: '',
    location: '',
    capacity: 1000,
    used: 0
  });
  const [valuation, setValuation] = useState({
    totalValue: 0,
    totalCost: 0,
    totalRetail: 0,
    potentialProfit: 0,
    byCategory: {},
    byWarehouse: {}
  });

  // Form data for add/edit
  const [formData, setFormData] = useState({
    productId: '',
    productName: '',
    category: '',
    quantity: 0,
    minStock: 10,
    maxStock: 100,
    location: 'Warehouse A - Main',
    aisle: 'A1',
    shelf: 'S1',
    unit: 'kg',
    status: 'in-stock',
    batchNumber: '',
    expiryDate: '',
    supplier: '',
    costPrice: 0,
    sellingPrice: 0,
    notes: '',
    reorderLevel: 10,
    reorderQuantity: 50,
    lastStockIn: '',
    lastStockOut: '',
    totalStockIn: 0,
    totalStockOut: 0
  });

  // Stock In/Out form data
  const [stockTransaction, setStockTransaction] = useState({
    productId: '',
    quantity: 0,
    batchNumber: '',
    expiryDate: '',
    reason: 'sale'
  });

  // Transfer form data
  const [transferData, setTransferData] = useState({
    productId: '',
    fromWarehouse: '',
    toWarehouse: '',
    quantity: 0
  });

  // Adjustment form data
  const [adjustmentData, setAdjustmentData] = useState({
    productId: '',
    amount: 0,
    reason: ''
  });

  const locations = ['Aisle A', 'Aisle B', 'Aisle C', 'Aisle D', 'Aisle E'];
  const statuses = ['in-stock', 'low-stock', 'out-of-stock', 'overstock', 'discontinued'];
  const units = ['kg', 'g', 'lb', 'oz', 'piece', 'packet', 'box', 'bottle', 'litre', 'ml'];
  const categories = ['Fresh Vegetables', 'Fresh Fruits', 'Dairy & Eggs', 'Spices & Dry Fruits'];

  useEffect(() => {
    loadInventory();
    generateAlerts();
  }, []);

  const loadInventory = () => {
    const allProducts = getAllProducts();
    const purchaseData = JSON.parse(localStorage.getItem('purchaseData') || '[]');
    const saleData = JSON.parse(localStorage.getItem('saleData') || '[]');

    const inventoryData = allProducts.map(product => {
      const totalPurchased = purchaseData
        .filter(p => p.productId === product.id)
        .reduce((sum, p) => sum + p.quantity, 0);
      const totalSold = saleData
        .filter(s => s.productId === product.id)
        .reduce((sum, s) => sum + s.quantity, 0);
      const currentStock = totalPurchased - totalSold;

      let status = 'in-stock';
      if (currentStock <= 0) status = 'out-of-stock';
      else if (currentStock < 10) status = 'low-stock';
      else if (currentStock > 100) status = 'overstock';

      return {
        id: `INV-${product.id}`,
        productId: product.id,
        productName: product.name,
        category: product.category,
        quantity: Math.max(0, currentStock),
        minStock: 10,
        maxStock: 100,
        location: warehouses[Math.floor(Math.random() * warehouses.length)].name,
        aisle: locations[Math.floor(Math.random() * locations.length)],
        shelf: `S${Math.floor(Math.random() * 5) + 1}`,
        unit: product.unit || 'kg',
        status: status,
        batchNumber: `BATCH-${Date.now()}`,
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        supplier: product.supplier || 'Local Supplier',
        costPrice: product.costPrice || Math.round(product.price * 0.6),
        sellingPrice: product.price || 0,
        notes: '',
        reorderLevel: 10,
        reorderQuantity: 50,
        lastStockIn: new Date().toISOString(),
        lastStockOut: new Date().toISOString(),
        totalStockIn: totalPurchased,
        totalStockOut: totalSold,
        lastUpdated: new Date().toISOString()
      };
    });

    setInventory(inventoryData);
    setFilteredInventory(inventoryData);
    calculateValuation(inventoryData);
  };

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

  const calculateValuation = (data) => {
    let totalValue = 0;
    let totalCost = 0;
    let totalRetail = 0;
    const byCategory = {};
    const byWarehouse = {};

    data.forEach(item => {
      const value = item.quantity * item.costPrice;
      const retail = item.quantity * item.sellingPrice;
      
      totalValue += value;
      totalCost += item.quantity * item.costPrice;
      totalRetail += retail;

      if (!byCategory[item.category]) {
        byCategory[item.category] = { value: 0, quantity: 0 };
      }
      byCategory[item.category].value += value;
      byCategory[item.category].quantity += item.quantity;

      if (!byWarehouse[item.location]) {
        byWarehouse[item.location] = { value: 0, quantity: 0 };
      }
      byWarehouse[item.location].value += value;
      byWarehouse[item.location].quantity += item.quantity;
    });

    setValuation({
      totalValue,
      totalCost,
      totalRetail,
      potentialProfit: totalRetail - totalCost,
      byCategory,
      byWarehouse
    });
  };

  const generateAlerts = () => {
    const newAlerts = [];
    
    inventory.forEach(item => {
      if (item.status === 'low-stock') {
        newAlerts.push({
          id: `alert-low-${item.id}`,
          type: 'low-stock',
          severity: 'warning',
          title: 'Low Stock Alert',
          message: `${item.productName} is running low (${item.quantity} ${item.unit} remaining)`,
          product: item.productName,
          timestamp: new Date().toISOString(),
          read: false,
          icon: <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
        });
      }
      
      if (item.status === 'out-of-stock') {
        newAlerts.push({
          id: `alert-out-${item.id}`,
          type: 'out-of-stock',
          severity: 'critical',
          title: 'Out of Stock Alert',
          message: `${item.productName} is completely out of stock`,
          product: item.productName,
          timestamp: new Date().toISOString(),
          read: false,
          icon: <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
        });
      }
      
      if (item.status === 'overstock') {
        newAlerts.push({
          id: `alert-over-${item.id}`,
          type: 'overstock',
          severity: 'info',
          title: 'Overstock Alert',
          message: `${item.productName} has excess stock (${item.quantity} ${item.unit})`,
          product: item.productName,
          timestamp: new Date().toISOString(),
          read: false,
          icon: <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
        });
      }

      if (item.expiryDate) {
        const daysUntilExpiry = Math.ceil((new Date(item.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
        if (daysUntilExpiry <= 7 && daysUntilExpiry > 0) {
          newAlerts.push({
            id: `alert-expiry-${item.id}`,
            type: 'expiry',
            severity: 'warning',
            title: 'Expiry Alert',
            message: `${item.productName} expires in ${daysUntilExpiry} days`,
            product: item.productName,
            timestamp: new Date().toISOString(),
            read: false,
            icon: <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
          });
        }
      }
    });

    setAlerts(newAlerts);
  };

  useEffect(() => {
    let filtered = [...inventory];
    
    if (searchTerm && searchTerm.trim() !== '') {
      filtered = filtered.filter(item =>
        item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedStatus && selectedStatus !== 'all') {
      filtered = filtered.filter(item => item.status === selectedStatus);
    }
    
    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }
    
    if (selectedWarehouse && selectedWarehouse !== 'all') {
      filtered = filtered.filter(item => item.location === selectedWarehouse);
    }
    
    setFilteredInventory(filtered);
  }, [searchTerm, selectedStatus, selectedCategory, selectedWarehouse, inventory]);

  const handleAddWarehouse = () => {
    if (!newWarehouse.name || !newWarehouse.location) {
      alert('Please fill in all required fields');
      return;
    }

    const newWarehouseData = {
      id: `WH-${String(warehouses.length + 1).padStart(3, '0')}`,
      name: newWarehouse.name,
      location: newWarehouse.location,
      capacity: parseInt(newWarehouse.capacity) || 1000,
      used: parseInt(newWarehouse.used) || 0
    };

    setWarehouses([...warehouses, newWarehouseData]);
    setNewWarehouse({ name: '', location: '', capacity: 1000, used: 0 });
    setShowAddWarehouseModal(false);
    alert('Warehouse added successfully!');
  };

  const getStatusColor = (status) => {
    const colors = {
      'in-stock': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
      'low-stock': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      'out-of-stock': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      'overstock': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      'discontinued': 'bg-gray-100 text-gray-700 dark:bg-gray-700/30 dark:text-gray-400'
    };
    return colors[status] || colors['in-stock'];
  };

  const getStatusIcon = (status) => {
    const icons = {
      'in-stock': <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" />,
      'low-stock': <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />,
      'out-of-stock': <XCircle className="w-3 h-3 sm:w-4 sm:h-4 text-red-500" />,
      'overstock': <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />,
      'discontinued': <Archive className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500" />
    };
    return icons[status] || icons['in-stock'];
  };

  const handleStockIn = () => {
    const { productId, quantity, batchNumber, expiryDate } = stockTransaction;
    if (!productId || quantity <= 0) {
      alert('Please select a product and enter a valid quantity');
      return;
    }

    setInventory(inventory.map(item => {
      if (item.id === productId) {
        const newQuantity = item.quantity + quantity;
        let newStatus = 'in-stock';
        if (newQuantity <= 0) newStatus = 'out-of-stock';
        else if (newQuantity < item.minStock) newStatus = 'low-stock';
        else if (newQuantity > item.maxStock) newStatus = 'overstock';

        const historyEntry = {
          id: `history-${Date.now()}`,
          productId: item.productId,
          productName: item.productName,
          type: 'stock-in',
          quantity: quantity,
          batchNumber: batchNumber || item.batchNumber,
          expiryDate: expiryDate || item.expiryDate,
          timestamp: new Date().toISOString(),
          note: `Stock in - ${quantity} ${item.unit}`
        };
        setStockHistory([historyEntry, ...stockHistory]);

        if (batchNumber) {
          const newBatch = {
            id: `batch-${Date.now()}`,
            productId: item.productId,
            productName: item.productName,
            batchNumber: batchNumber,
            quantity: quantity,
            remaining: quantity,
            expiryDate: expiryDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            created: new Date().toISOString(),
            status: 'active'
          };
          setBatches([newBatch, ...batches]);
        }

        return {
          ...item,
          quantity: newQuantity,
          status: newStatus,
          totalStockIn: item.totalStockIn + quantity,
          lastStockIn: new Date().toISOString(),
          lastUpdated: new Date().toISOString()
        };
      }
      return item;
    }));
    setShowStockInModal(false);
    setStockTransaction({ productId: '', quantity: 0, batchNumber: '', expiryDate: '', reason: '' });
    generateAlerts();
    calculateValuation(inventory);
  };

  const handleStockOut = () => {
    const { productId, quantity, reason } = stockTransaction;
    if (!productId || quantity <= 0) {
      alert('Please select a product and enter a valid quantity');
      return;
    }

    const item = inventory.find(i => i.id === productId);
    if (item && quantity > item.quantity) {
      alert(`Not enough stock! Available: ${item.quantity} ${item.unit}`);
      return;
    }

    setInventory(inventory.map(item => {
      if (item.id === productId) {
        const newQuantity = Math.max(0, item.quantity - quantity);
        let newStatus = 'in-stock';
        if (newQuantity <= 0) newStatus = 'out-of-stock';
        else if (newQuantity < item.minStock) newStatus = 'low-stock';
        else if (newQuantity > item.maxStock) newStatus = 'overstock';

        const historyEntry = {
          id: `history-${Date.now()}`,
          productId: item.productId,
          productName: item.productName,
          type: 'stock-out',
          quantity: quantity,
          timestamp: new Date().toISOString(),
          note: `Stock out - ${quantity} ${item.unit} (${reason})`
        };
        setStockHistory([historyEntry, ...stockHistory]);

        setBatches(batches.map(batch => {
          if (batch.productId === item.productId && batch.remaining > 0) {
            const used = Math.min(quantity, batch.remaining);
            return {
              ...batch,
              remaining: batch.remaining - used,
              status: batch.remaining - used <= 0 ? 'exhausted' : 'active'
            };
          }
          return batch;
        }));

        return {
          ...item,
          quantity: newQuantity,
          status: newStatus,
          totalStockOut: item.totalStockOut + quantity,
          lastStockOut: new Date().toISOString(),
          lastUpdated: new Date().toISOString()
        };
      }
      return item;
    }));
    setShowStockOutModal(false);
    setStockTransaction({ productId: '', quantity: 0, batchNumber: '', expiryDate: '', reason: 'sale' });
    generateAlerts();
    calculateValuation(inventory);
  };

  const handleAdjustStock = () => {
    const { productId, amount, reason } = adjustmentData;
    if (!productId || amount === 0) {
      alert('Please select a product and enter a valid adjustment amount');
      return;
    }

    setInventory(inventory.map(item => {
      if (item.id === productId) {
        const newQuantity = Math.max(0, item.quantity + amount);
        let newStatus = 'in-stock';
        if (newQuantity <= 0) newStatus = 'out-of-stock';
        else if (newQuantity < item.minStock) newStatus = 'low-stock';
        else if (newQuantity > item.maxStock) newStatus = 'overstock';

        const historyEntry = {
          id: `history-${Date.now()}`,
          productId: item.productId,
          productName: item.productName,
          type: 'adjustment',
          quantity: amount,
          timestamp: new Date().toISOString(),
          note: reason || `Adjustment - ${amount > 0 ? '+' : ''}${amount} ${item.unit}`
        };
        setStockHistory([historyEntry, ...stockHistory]);

        return {
          ...item,
          quantity: newQuantity,
          status: newStatus,
          lastUpdated: new Date().toISOString()
        };
      }
      return item;
    }));
    setShowAdjustModal(false);
    setAdjustmentData({ productId: '', amount: 0, reason: '' });
    generateAlerts();
    calculateValuation(inventory);
  };

  const handleTransfer = () => {
    const { productId, fromWarehouse, toWarehouse, quantity } = transferData;
    if (!productId || !fromWarehouse || !toWarehouse || quantity <= 0) {
      alert('Please fill all transfer details');
      return;
    }
    if (fromWarehouse === toWarehouse) {
      alert('Source and destination warehouses must be different');
      return;
    }

    const fromItem = inventory.find(item => 
      item.productId === productId && item.location === fromWarehouse
    );
    if (!fromItem) {
      alert('Product not found in source warehouse');
      return;
    }
    if (quantity > fromItem.quantity) {
      alert(`Not enough stock in source warehouse! Available: ${fromItem.quantity} ${fromItem.unit}`);
      return;
    }

    const tempInventory = inventory.map(item => {
      if (item.id === fromItem.id) {
        const newQuantity = Math.max(0, item.quantity - quantity);
        let newStatus = 'in-stock';
        if (newQuantity <= 0) newStatus = 'out-of-stock';
        else if (newQuantity < item.minStock) newStatus = 'low-stock';
        else if (newQuantity > item.maxStock) newStatus = 'overstock';

        return {
          ...item,
          quantity: newQuantity,
          status: newStatus,
          totalStockOut: item.totalStockOut + quantity,
          lastStockOut: new Date().toISOString(),
          lastUpdated: new Date().toISOString()
        };
      }
      return item;
    });

    const existingInTarget = tempInventory.find(item => 
      item.productId === productId && item.location === toWarehouse
    );

    let updatedInventory;
    if (existingInTarget) {
      updatedInventory = tempInventory.map(item => {
        if (item.id === existingInTarget.id) {
          const newQuantity = item.quantity + quantity;
          let newStatus = 'in-stock';
          if (newQuantity <= 0) newStatus = 'out-of-stock';
          else if (newQuantity < item.minStock) newStatus = 'low-stock';
          else if (newQuantity > item.maxStock) newStatus = 'overstock';

          return {
            ...item,
            quantity: newQuantity,
            status: newStatus,
            totalStockIn: item.totalStockIn + quantity,
            lastStockIn: new Date().toISOString(),
            lastUpdated: new Date().toISOString()
          };
        }
        return item;
      });
    } else {
      const fromItemData = inventory.find(item => item.productId === productId);
      const newItem = {
        ...fromItemData,
        id: `INV-${Date.now()}`,
        location: toWarehouse,
        quantity: quantity,
        status: 'in-stock',
        totalStockIn: quantity,
        totalStockOut: 0,
        lastStockIn: new Date().toISOString(),
        lastUpdated: new Date().toISOString()
      };
      updatedInventory = [...tempInventory, newItem];
    }

    setInventory(updatedInventory);
    setShowTransferModal(false);
    setTransferData({ productId: '', fromWarehouse: '', toWarehouse: '', quantity: 0 });
    generateAlerts();
    calculateValuation(updatedInventory);
  };

  const handleAddItem = () => {
    if (!formData.productName || !formData.category) {
      alert('Please fill in all required fields');
      return;
    }

    const newItem = {
      id: `INV-${Date.now()}`,
      ...formData,
      totalStockIn: formData.quantity,
      totalStockOut: 0,
      lastStockIn: new Date().toISOString(),
      lastStockOut: new Date().toISOString(),
      lastUpdated: new Date().toISOString()
    };
    const updatedInventory = [newItem, ...inventory];
    setInventory(updatedInventory);
    setShowAddModal(false);
    resetForm();
    calculateValuation(updatedInventory);
  };

  const handleEditItem = () => {
    if (!formData.productName || !formData.category) {
      alert('Please fill in all required fields');
      return;
    }

    const updatedInventory = inventory.map(item =>
      item.id === selectedItem.id ? { ...item, ...formData, lastUpdated: new Date().toISOString() } : item
    );
    setInventory(updatedInventory);
    setShowEditModal(false);
    resetForm();
    calculateValuation(updatedInventory);
  };

  const handleDeleteItem = () => {
    const updatedInventory = inventory.filter(item => item.id !== selectedItem.id);
    setInventory(updatedInventory);
    setShowDeleteModal(false);
    setSelectedItem(null);
    calculateValuation(updatedInventory);
  };

  const resetForm = () => {
    setFormData({
      productId: '',
      productName: '',
      category: '',
      quantity: 0,
      minStock: 10,
      maxStock: 100,
      location: 'Warehouse A - Main',
      aisle: 'A1',
      shelf: 'S1',
      unit: 'kg',
      status: 'in-stock',
      batchNumber: '',
      expiryDate: '',
      supplier: '',
      costPrice: 0,
      sellingPrice: 0,
      notes: '',
      reorderLevel: 10,
      reorderQuantity: 50,
      lastStockIn: '',
      lastStockOut: '',
      totalStockIn: 0,
      totalStockOut: 0
    });
  };

  const handleExport = (format) => {
    if (filteredInventory.length === 0) {
      alert('No data to export');
      return;
    }

    const data = filteredInventory.map(item => ({
      'ID': item.id,
      'Product': item.productName,
      'Category': item.category,
      'Quantity': item.quantity,
      'Min Stock': item.minStock,
      'Max Stock': item.maxStock,
      'Status': item.status,
      'Location': item.location,
      'Aisle': item.aisle,
      'Shelf': item.shelf,
      'Unit': item.unit,
      'Batch': item.batchNumber,
      'Expiry': item.expiryDate,
      'Supplier': item.supplier,
      'Cost Price': item.costPrice,
      'Selling Price': item.sellingPrice,
      'Total Stock In': item.totalStockIn,
      'Total Stock Out': item.totalStockOut,
      'Last Updated': new Date(item.lastUpdated).toLocaleString()
    }));

    let content = '';
    let filename = `inventory_export_${new Date().toISOString().split('T')[0]}`;
    let mimeType = '';

    if (format === 'csv') {
      const headers = Object.keys(data[0]);
      const csvRows = [
        headers.join(','),
        ...data.map(row => headers.map(header => {
          const value = row[header] || '';
          return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
        }).join(','))
      ];
      content = csvRows.join('\n');
      filename += '.csv';
      mimeType = 'text/csv';
    } else if (format === 'json') {
      content = JSON.stringify(data, null, 2);
      filename += '.json';
      mimeType = 'application/json';
    } else if (format === 'excel') {
      const headers = Object.keys(data[0]);
      const csvRows = [
        headers.join(','),
        ...data.map(row => headers.map(header => {
          const value = row[header] || '';
          return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
        }).join(','))
      ];
      content = csvRows.join('\n');
      filename += '.csv';
      mimeType = 'text/csv';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setShowExportModal(false);
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target.result;
        let importedData = [];

        if (file.name.endsWith('.csv')) {
          const lines = content.split('\n');
          const headers = lines[0].split(',').map(h => h.trim());
          for (let i = 1; i < lines.length; i++) {
            if (lines[i].trim()) {
              const values = lines[i].split(',').map(v => v.trim());
              const row = {};
              headers.forEach((header, index) => {
                row[header] = values[index] || '';
              });
              importedData.push(row);
            }
          }
        } else if (file.name.endsWith('.json')) {
          importedData = JSON.parse(content);
        } else {
          alert('Please upload a CSV or JSON file');
          return;
        }

        const newItems = importedData.map(row => ({
          id: `INV-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          productId: row['ID'] || `PROD-${Date.now()}`,
          productName: row['Product'] || row['productName'] || 'Unknown Product',
          category: row['Category'] || row['category'] || 'Uncategorized',
          quantity: parseInt(row['Quantity'] || row['quantity'] || 0),
          minStock: parseInt(row['Min Stock'] || row['minStock'] || 10),
          maxStock: parseInt(row['Max Stock'] || row['maxStock'] || 100),
          location: row['Location'] || row['location'] || 'Warehouse A - Main',
          aisle: row['Aisle'] || row['aisle'] || 'A1',
          shelf: row['Shelf'] || row['shelf'] || 'S1',
          unit: row['Unit'] || row['unit'] || 'kg',
          status: row['Status'] || row['status'] || 'in-stock',
          batchNumber: row['Batch'] || row['batchNumber'] || `BATCH-${Date.now()}`,
          expiryDate: row['Expiry'] || row['expiryDate'] || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          supplier: row['Supplier'] || row['supplier'] || 'Local Supplier',
          costPrice: parseFloat(row['Cost Price'] || row['costPrice'] || 0),
          sellingPrice: parseFloat(row['Selling Price'] || row['sellingPrice'] || 0),
          totalStockIn: parseInt(row['Total Stock In'] || row['totalStockIn'] || 0),
          totalStockOut: parseInt(row['Total Stock Out'] || row['totalStockOut'] || 0),
          lastStockIn: new Date().toISOString(),
          lastStockOut: new Date().toISOString(),
          lastUpdated: new Date().toISOString(),
          notes: row['Notes'] || row['notes'] || ''
        }));

        if (newItems.length === 0) {
          alert('No valid data found in the file');
          return;
        }

        const updatedInventory = [...newItems, ...inventory];
        setInventory(updatedInventory);
        setFilteredInventory(updatedInventory);
        calculateValuation(updatedInventory);
        generateAlerts();
        alert(`Successfully imported ${newItems.length} items!`);
        setShowBulkImport(false);
      } catch (error) {
        console.error('Import error:', error);
        alert('Error importing file. Please check the file format.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const quickAdjust = (productId, amount) => {
    setInventory(inventory.map(item => {
      if (item.id === productId) {
        const newQuantity = Math.max(0, item.quantity + amount);
        let newStatus = 'in-stock';
        if (newQuantity <= 0) newStatus = 'out-of-stock';
        else if (newQuantity < item.minStock) newStatus = 'low-stock';
        else if (newQuantity > item.maxStock) newStatus = 'overstock';

        const historyEntry = {
          id: `history-${Date.now()}`,
          productId: item.productId,
          productName: item.productName,
          type: 'adjustment',
          quantity: amount,
          timestamp: new Date().toISOString(),
          note: `Quick ${amount > 0 ? '+' : ''}${amount} adjustment`
        };
        setStockHistory([historyEntry, ...stockHistory]);

        return {
          ...item,
          quantity: newQuantity,
          status: newStatus,
          lastUpdated: new Date().toISOString()
        };
      }
      return item;
    }));
    generateAlerts();
    calculateValuation(inventory);
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedStatus('all');
    setSelectedCategory('all');
    setSelectedWarehouse('all');
  };

  const uniqueCategories = [...new Set(inventory.map(item => item.category))];
  const uniqueWarehouses = [...new Set(inventory.map(item => item.location))];

  return (
    <div className="space-y-4 sm:space-y-6 mt-10 sm:mt-15">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-gray to-orange-500">
              Inventory Management
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Track every product in real time</p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => setShowAlertsModal(true)}
            className="relative px-2.5 sm:px-4 py-1.5 sm:py-2 bg-yellow-500 text-white rounded-lg sm:rounded-xl hover:bg-yellow-600 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm font-medium"
          >
            <Bell className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Alerts</span>
            {alerts.filter(a => !a.read).length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-red-500 text-white text-[8px] sm:text-xs rounded-full flex items-center justify-center">
                {alerts.filter(a => !a.read).length}
              </span>
            )}
          </button>
          <button
            onClick={() => setShowValuationModal(true)}
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-blue-500 text-white rounded-lg sm:rounded-xl hover:bg-blue-600 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm font-medium"
          >
            <DollarSign className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Valuation</span>
          </button>
          <button
            onClick={() => setShowWarehouseModal(true)}
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-indigo-500 text-white rounded-lg sm:rounded-xl hover:bg-indigo-600 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm font-medium"
          >
            <Building2 className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Warehouses</span>
          </button>
          <button
            onClick={() => setShowAvailabilityModal(true)}
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-cyan-500 text-white rounded-lg sm:rounded-xl hover:bg-cyan-600 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm font-medium"
          >
            <PackageSearch className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Availability</span>
          </button>
          <button
            onClick={() => setShowBulkImport(true)}
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-purple-500 text-white rounded-lg sm:rounded-xl hover:bg-purple-600 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm font-medium"
          >
            <Upload className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Import</span>
          </button>
          <button
            onClick={() => setShowExportModal(true)}
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-emerald-500 text-white rounded-lg sm:rounded-xl hover:bg-emerald-600 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm font-medium"
          >
            <Download className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Export</span>
          </button>
          <button
            onClick={() => { setShowAddModal(true); resetForm(); }}
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-emerald-500 text-white rounded-lg sm:rounded-xl hover:bg-emerald-600 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm font-medium"
          >
            <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Add Stock</span>
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-8 gap-2 sm:gap-3">
        <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-[8px] sm:text-xs text-gray-400">Total</p>
          <p className="text-sm sm:text-2xl font-bold text-gray-800 dark:text-white">{inventory.length}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-[8px] sm:text-xs text-gray-400">Stock</p>
          <p className="text-sm sm:text-2xl font-bold text-gray-800 dark:text-white">
            {inventory.reduce((sum, item) => sum + item.quantity, 0)}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-[8px] sm:text-xs text-gray-400">Value</p>
          <p className="text-sm sm:text-2xl font-bold text-emerald-600">₹{valuation.totalValue.toLocaleString()}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-[8px] sm:text-xs text-gray-400 flex items-center gap-0.5 sm:gap-1">
            <AlertCircle className="w-2 h-2 sm:w-3 sm:h-3 text-yellow-500" />
            Low
          </p>
          <p className="text-sm sm:text-2xl font-bold text-yellow-600">{inventory.filter(i => i.status === 'low-stock').length}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-[8px] sm:text-xs text-gray-400 flex items-center gap-0.5 sm:gap-1">
            <XCircle className="w-2 h-2 sm:w-3 sm:h-3 text-red-500" />
            Out
          </p>
          <p className="text-sm sm:text-2xl font-bold text-red-600">{inventory.filter(i => i.status === 'out-of-stock').length}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-[8px] sm:text-xs text-gray-400">Revenue</p>
          <p className="text-sm sm:text-2xl font-bold text-blue-600">₹{valuation.totalRetail.toLocaleString()}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-[8px] sm:text-xs text-gray-400">Margin</p>
          <p className="text-sm sm:text-2xl font-bold text-purple-600">
            {valuation.totalRetail > 0 ? Math.round((valuation.potentialProfit / valuation.totalRetail) * 100) : 0}%
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl p-2 sm:p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-[8px] sm:text-xs text-gray-400 flex items-center gap-0.5 sm:gap-1">
            <TrendingUp className="w-2 h-2 sm:w-3 sm:h-3 text-blue-500" />
            Over
          </p>
          <p className="text-sm sm:text-2xl font-bold text-blue-600">{inventory.filter(i => i.status === 'overstock').length}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-2xl p-3 sm:p-4 shadow-lg border border-gray-100 dark:border-gray-700 overflow-x-auto">
        <div className="flex gap-1.5 sm:gap-3 min-w-max">
          <button
            onClick={() => { setSelectedItem(null); setStockTransaction({ productId: '', quantity: 0, batchNumber: '', expiryDate: '', reason: '' }); setShowStockInModal(true); }}
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg sm:rounded-xl hover:bg-emerald-100 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm font-medium whitespace-nowrap"
          >
            <ArrowUpCircle className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Stock In</span>
          </button>
          <button
            onClick={() => { setSelectedItem(null); setStockTransaction({ productId: '', quantity: 0, batchNumber: '', expiryDate: '', reason: 'sale' }); setShowStockOutModal(true); }}
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg sm:rounded-xl hover:bg-red-100 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm font-medium whitespace-nowrap"
          >
            <ArrowDownCircle className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Stock Out</span>
          </button>
          <button
            onClick={() => { setSelectedItem(null); setTransferData({ productId: '', fromWarehouse: '', toWarehouse: '', quantity: 0 }); setShowTransferModal(true); }}
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg sm:rounded-xl hover:bg-purple-100 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm font-medium whitespace-nowrap"
          >
            <Move className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Transfer</span>
          </button>
          <button
            onClick={() => { setSelectedItem(null); setAdjustmentData({ productId: '', amount: 0, reason: '' }); setShowAdjustModal(true); }}
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-lg sm:rounded-xl hover:bg-yellow-100 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm font-medium whitespace-nowrap"
          >
            <Settings className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Adjust</span>
          </button>
          <button
            onClick={() => setShowBatchModal(true)}
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg sm:rounded-xl hover:bg-indigo-100 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm font-medium whitespace-nowrap"
          >
            <Hash className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Batches</span>
          </button>
          <button
            onClick={() => setShowExpiryModal(true)}
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg sm:rounded-xl hover:bg-orange-100 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm font-medium whitespace-nowrap"
          >
            <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Expiry</span>
          </button>
          <button
            onClick={() => setShowAvailabilityModal(true)}
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-cyan-50 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 rounded-lg sm:rounded-xl hover:bg-cyan-100 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm font-medium whitespace-nowrap"
          >
            <PackageSearch className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Availability</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg sm:rounded-2xl p-3 sm:p-4 shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="flex flex-col md:flex-row gap-2 sm:gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-2.5 sm:left-3 top-2 sm:top-2.5 w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search inventory..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-7 sm:pl-9 pr-3 sm:pr-4 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">All Status</option>
              <option value="in-stock">In Stock</option>
              <option value="low-stock">Low Stock</option>
              <option value="out-of-stock">Out of Stock</option>
              <option value="overstock">Overstock</option>
            </select>
            
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">Categories</option>
              {uniqueCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <select
              value={selectedWarehouse}
              onChange={(e) => setSelectedWarehouse(e.target.value)}
              className="px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">Warehouses</option>
              {uniqueWarehouses.map(wh => (
                <option key={wh} value={wh}>{wh}</option>
              ))}
            </select>

            <button
              onClick={resetFilters}
              className="px-2 sm:px-3 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-700 rounded-lg sm:rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-[10px] sm:text-sm text-gray-600 dark:text-gray-300"
            >
              <X className="w-3 h-3 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-1" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <div className="flex items-center gap-0.5 sm:gap-1 border-l border-gray-200 dark:border-gray-700 pl-1.5 sm:pl-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 sm:p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' : 'text-gray-400 hover:bg-gray-100'}`}
              >
                <Grid className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 sm:p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' : 'text-gray-400 hover:bg-gray-100'}`}
              >
                <List className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            </div>

            <button
              onClick={loadInventory}
              className="p-1.5 sm:p-2 bg-gray-100 dark:bg-gray-700 rounded-lg sm:rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
            >
              <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600 dark:text-gray-300" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {filteredInventory.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="p-3 sm:p-4">
                <div className="flex items-start justify-between gap-1 sm:gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-100 dark:bg-gray-700 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0">
                      <Package className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-gray-800 dark:text-white text-xs sm:text-sm truncate">
                        {item.productName}
                      </h3>
                      <p className="text-[8px] sm:text-xs text-gray-400 truncate">{item.id}</p>
                    </div>
                  </div>
                  <span className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-[8px] sm:text-xs font-medium flex items-center gap-0.5 sm:gap-1 whitespace-nowrap shrink-0 ${getStatusColor(item.status)}`}>
                    {getStatusIcon(item.status)}
                    <span className="hidden sm:inline">{item.status.replace('-', ' ').toUpperCase()}</span>
                  </span>
                </div>

                <div className="mt-2 sm:mt-3 grid grid-cols-2 gap-1 sm:gap-2">
                  <div>
                    <p className="text-[8px] sm:text-xs text-gray-400">Qty</p>
                    <p className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white">{item.quantity} {item.unit}</p>
                  </div>
                  <div>
                    <p className="text-[8px] sm:text-xs text-gray-400">Value</p>
                    <p className="text-sm sm:text-lg font-bold text-emerald-600">₹{(item.quantity * item.costPrice).toLocaleString()}</p>
                  </div>
                </div>

                <div className="mt-1.5 sm:mt-2 flex flex-wrap gap-0.5 sm:gap-1">
                  <span className="text-[8px] sm:text-xs bg-gray-100 dark:bg-gray-700 px-1.5 sm:px-2 py-0.5 rounded-full truncate max-w-[70px] sm:max-w-none">{item.category}</span>
                  <span className="text-[8px] sm:text-xs bg-gray-100 dark:bg-gray-700 px-1.5 sm:px-2 py-0.5 rounded-full truncate max-w-[70px] sm:max-w-none">{item.location}</span>
                  <span className="text-[8px] sm:text-xs bg-gray-100 dark:bg-gray-700 px-1.5 sm:px-2 py-0.5 rounded-full truncate max-w-[70px] sm:max-w-none">Batch: {item.batchNumber}</span>
                </div>

                <div className="mt-2 sm:mt-3 flex items-center gap-0.5 sm:gap-1">
                  <button
                    onClick={() => { setSelectedItem(item); setStockTransaction({ ...stockTransaction, productId: item.id }); setShowStockInModal(true); }}
                    className="flex-1 px-1.5 sm:px-2 py-1 sm:py-1.5 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 rounded-lg text-[8px] sm:text-xs hover:bg-emerald-100 transition-all"
                  >
                    <ArrowUpCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5 sm:mr-1" />
                    <span className="hidden sm:inline">In</span>
                  </button>
                  <button
                    onClick={() => { setSelectedItem(item); setStockTransaction({ ...stockTransaction, productId: item.id }); setShowStockOutModal(true); }}
                    className="flex-1 px-1.5 sm:px-2 py-1 sm:py-1.5 bg-red-50 dark:bg-red-900/30 text-red-600 rounded-lg text-[8px] sm:text-xs hover:bg-red-100 transition-all"
                  >
                    <ArrowDownCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5 sm:mr-1" />
                    <span className="hidden sm:inline">Out</span>
                  </button>
                  <button
                    onClick={() => { setSelectedItem(item); setTransferData({ ...transferData, productId: item.productId, fromWarehouse: item.location }); setShowTransferModal(true); }}
                    className="flex-1 px-1.5 sm:px-2 py-1 sm:py-1.5 bg-purple-50 dark:bg-purple-900/30 text-purple-600 rounded-lg text-[8px] sm:text-xs hover:bg-purple-100 transition-all"
                  >
                    <Move className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5 sm:mr-1" />
                    <span className="hidden sm:inline">Transfer</span>
                  </button>
                  <button
                    onClick={() => { setSelectedItem(item); setAdjustmentData({ ...adjustmentData, productId: item.id }); setShowAdjustModal(true); }}
                    className="flex-1 px-1.5 sm:px-2 py-1 sm:py-1.5 bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 rounded-lg text-[8px] sm:text-xs hover:bg-yellow-100 transition-all"
                  >
                    <Settings className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline mr-0.5 sm:mr-1" />
                    <span className="hidden sm:inline">Adjust</span>
                  </button>
                </div>

                <div className="mt-1.5 sm:mt-2 flex items-center justify-between text-[8px] sm:text-xs text-gray-400">
                  <div>
                    <span>In: {item.totalStockIn}</span>
                    <span className="mx-0.5 sm:mx-1">|</span>
                    <span>Out: {item.totalStockOut}</span>
                  </div>
                  <span>{new Date(item.lastUpdated).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-100 dark:border-gray-700">
                  <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-500 dark:text-gray-400">Product</th>
                  <th className="hidden sm:table-cell px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-500 dark:text-gray-400">Category</th>
                  <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-500 dark:text-gray-400">Qty</th>
                  <th className="hidden md:table-cell px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-500 dark:text-gray-400">Status</th>
                  <th className="hidden lg:table-cell px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-500 dark:text-gray-400">Location</th>
                  <th className="hidden sm:table-cell px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-500 dark:text-gray-400">Value</th>
                  <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-medium text-gray-500 dark:text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filteredInventory.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="px-2 sm:px-4 py-2 sm:py-3">
                      <div>
                        <p className="font-medium text-gray-800 dark:text-white text-xs sm:text-sm truncate max-w-[80px] sm:max-w-none">{item.productName}</p>
                        <p className="text-[8px] sm:text-xs text-gray-400 truncate max-w-[60px] sm:max-w-none">{item.id}</p>
                      </div>
                    </td>
                    <td className="hidden sm:table-cell px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-gray-600 dark:text-gray-300 truncate max-w-[80px]">{item.category}</td>
                    <td className="px-2 sm:px-4 py-2 sm:py-3">
                      <p className="font-medium text-gray-800 dark:text-white text-xs sm:text-sm">{item.quantity}</p>
                      <p className="text-[8px] sm:text-xs text-gray-400">{item.unit}</p>
                    </td>
                    <td className="hidden md:table-cell px-2 sm:px-4 py-2 sm:py-3">
                      <span className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-[8px] sm:text-xs font-medium flex items-center gap-0.5 sm:gap-1 w-fit ${getStatusColor(item.status)}`}>
                        {getStatusIcon(item.status)}
                        {item.status.replace('-', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td className="hidden lg:table-cell px-2 sm:px-4 py-2 sm:py-3">
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 truncate max-w-[80px]">{item.location}</p>
                    </td>
                    <td className="hidden sm:table-cell px-2 sm:px-4 py-2 sm:py-3">
                      <p className="font-medium text-emerald-600 text-xs sm:text-sm">₹{(item.quantity * item.costPrice).toLocaleString()}</p>
                    </td>
                    <td className="px-2 sm:px-4 py-2 sm:py-3">
                      <div className="flex items-center gap-0.5 sm:gap-1">
                        <button
                          onClick={() => { setSelectedItem(item); setStockTransaction({ ...stockTransaction, productId: item.id }); setShowStockInModal(true); }}
                          className="p-1 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg text-emerald-600"
                          title="Stock In"
                        >
                          <ArrowUpCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                        <button
                          onClick={() => { setSelectedItem(item); setStockTransaction({ ...stockTransaction, productId: item.id }); setShowStockOutModal(true); }}
                          className="p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-red-600"
                          title="Stock Out"
                        >
                          <ArrowDownCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                        <button
                          onClick={() => { setSelectedItem(item); setTransferData({ ...transferData, productId: item.productId, fromWarehouse: item.location }); setShowTransferModal(true); }}
                          className="p-1 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg text-purple-600"
                          title="Transfer"
                        >
                          <Move className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                        <button
                          onClick={() => { setSelectedItem(item); setAdjustmentData({ ...adjustmentData, productId: item.id }); setShowAdjustModal(true); }}
                          className="p-1 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 rounded-lg text-yellow-600"
                          title="Adjust"
                        >
                          <Settings className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                        <button
                          onClick={() => { setSelectedItem(item); setShowEditModal(true); setFormData(item); }}
                          className="p-1 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg text-blue-600"
                          title="Edit"
                        >
                          <Pencil className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                        <button
                          onClick={() => { setSelectedItem(item); setShowDeleteModal(true); }}
                          className="p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-red-600"
                          title="Delete"
                        >
                          <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {filteredInventory.length === 0 && (
        <div className="text-center py-8 sm:py-12 bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl border border-gray-100 dark:border-gray-700">
          <Package className="w-10 h-10 sm:w-12 sm:h-12 text-gray-300 dark:text-gray-600 mx-auto mb-2 sm:mb-3" />
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">No inventory items found</p>
          <p className="text-xs sm:text-sm text-gray-400">Try adjusting your search or filters</p>
          <button
            onClick={resetFilters}
            className="mt-2 sm:mt-3 px-3 sm:px-4 py-1.5 sm:py-2 bg-emerald-500 text-white rounded-lg sm:rounded-xl hover:bg-emerald-600 transition-all text-xs sm:text-sm"
          >
            Reset Filters
          </button>
        </div>
      )}

      // ===== WAREHOUSE MODAL =====
{showWarehouseModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[95%] sm:max-w-2xl max-h-[80vh] overflow-y-auto p-3 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
          <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500" />
          <span>Warehouse Management</span>
        </h3>
        <button onClick={() => setShowWarehouseModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </button>
      </div>
      <div className="space-y-3 sm:space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
          {warehouses.map(wh => {
            const usage = Math.round((wh.used / wh.capacity) * 100);
            return (
              <div key={wh.id} className="bg-gray-50 dark:bg-gray-700/30 rounded-lg sm:rounded-xl p-2 sm:p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-white truncate max-w-[100px] sm:max-w-none">{wh.name}</p>
                    <p className="text-[10px] sm:text-xs text-gray-400">{wh.location}</p>
                  </div>
                  <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-xs ${
                    usage > 90 ? 'bg-red-100 text-red-700' :
                    usage > 70 ? 'bg-yellow-100 text-yellow-700' :
                    'bg-emerald-100 text-emerald-700'
                  }`}>
                    {usage}%
                  </span>
                </div>
                <div className="mt-1 sm:mt-2">
                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5 sm:h-2">
                    <div 
                      className={`h-1.5 sm:h-2 rounded-full transition-all ${
                        usage > 90 ? 'bg-red-500' :
                        usage > 70 ? 'bg-yellow-500' :
                        'bg-emerald-500'
                      }`}
                      style={{ width: `${usage}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={() => { setShowWarehouseModal(false); setShowAddWarehouseModal(true); }}
          className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-indigo-500 text-white rounded-lg sm:rounded-xl hover:bg-indigo-600 transition-all flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium"
        >
          <PlusCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Add Warehouse</span>
        </button>
      </div>
    </div>
  </div>
)}

{/* ===== ADD WAREHOUSE MODAL ===== */}
{showAddWarehouseModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[95%] sm:max-w-md p-4 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
          <PlusCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
          <span>Add Warehouse</span>
        </h3>
        <button onClick={() => setShowAddWarehouseModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </button>
      </div>
      <div className="space-y-3 sm:space-y-4">
        <div>
          <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
            Warehouse Name *
          </label>
          <input
            type="text"
            value={newWarehouse.name}
            onChange={(e) => setNewWarehouse({ ...newWarehouse, name: e.target.value })}
            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
            placeholder="Enter warehouse name"
          />
        </div>
        <div>
          <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
            Location *
          </label>
          <input
            type="text"
            value={newWarehouse.location}
            onChange={(e) => setNewWarehouse({ ...newWarehouse, location: e.target.value })}
            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
            placeholder="Enter city/location"
          />
        </div>
        <div>
          <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
            Capacity
          </label>
          <input
            type="number"
            value={newWarehouse.capacity}
            onChange={(e) => setNewWarehouse({ ...newWarehouse, capacity: parseInt(e.target.value) || 0 })}
            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
            placeholder="Enter capacity"
          />
        </div>
        <div>
          <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
            Current Usage
          </label>
          <input
            type="number"
            value={newWarehouse.used}
            onChange={(e) => setNewWarehouse({ ...newWarehouse, used: parseInt(e.target.value) || 0 })}
            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
            placeholder="Enter current usage"
          />
        </div>
        <div className="flex items-center justify-end gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-gray-100 dark:border-gray-700">
          <button
            onClick={() => setShowAddWarehouseModal(false)}
            className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg sm:rounded-xl transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleAddWarehouse}
            className="px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm bg-emerald-500 text-white rounded-lg sm:rounded-xl hover:bg-emerald-600 transition-all font-medium"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  </div>
)}

{/* ===== STOCK IN MODAL ===== */}
{showStockInModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[95%] sm:max-w-md p-4 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
          <ArrowUpCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
          <span>Stock In</span>
        </h3>
        <button onClick={() => setShowStockInModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </button>
      </div>
      <div className="space-y-3 sm:space-y-4">
        <div>
          <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
            Product *
          </label>
          <select
            value={stockTransaction.productId}
            onChange={(e) => setStockTransaction({ ...stockTransaction, productId: e.target.value })}
            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
          >
            <option value="">Select product</option>
            {inventory.map(item => (
              <option key={item.id} value={item.id}>{item.productName} ({item.quantity} {item.unit})</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
            Quantity *
          </label>
          <input
            type="number"
            value={stockTransaction.quantity || ''}
            onChange={(e) => setStockTransaction({ ...stockTransaction, quantity: parseInt(e.target.value) || 0 })}
            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
            placeholder="Enter quantity"
            min="1"
          />
        </div>
        <button
          onClick={handleStockIn}
          className="w-full px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm bg-emerald-500 text-white rounded-lg sm:rounded-xl hover:bg-emerald-600 transition-all font-medium"
        >
          Add Stock
        </button>
      </div>
    </div>
  </div>
)}

{/* ===== STOCK OUT MODAL ===== */}
{showStockOutModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[95%] sm:max-w-md p-4 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
          <ArrowDownCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
          <span>Stock Out</span>
        </h3>
        <button onClick={() => setShowStockOutModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </button>
      </div>
      <div className="space-y-3 sm:space-y-4">
        <div>
          <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
            Product *
          </label>
          <select
            value={stockTransaction.productId}
            onChange={(e) => setStockTransaction({ ...stockTransaction, productId: e.target.value })}
            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
          >
            <option value="">Select product</option>
            {inventory.filter(i => i.quantity > 0).map(item => (
              <option key={item.id} value={item.id}>{item.productName} ({item.quantity} {item.unit})</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
            Quantity *
          </label>
          <input
            type="number"
            value={stockTransaction.quantity || ''}
            onChange={(e) => setStockTransaction({ ...stockTransaction, quantity: parseInt(e.target.value) || 0 })}
            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
            placeholder="Enter quantity"
            min="1"
          />
        </div>
        <div>
          <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
            Reason
          </label>
          <select
            value={stockTransaction.reason}
            onChange={(e) => setStockTransaction({ ...stockTransaction, reason: e.target.value })}
            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
          >
            <option value="sale">Sale</option>
            <option value="damage">Damage</option>
            <option value="return">Return</option>
            <option value="transfer">Transfer</option>
            <option value="other">Other</option>
          </select>
        </div>
        <button
          onClick={handleStockOut}
          className="w-full px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm bg-red-500 text-white rounded-lg sm:rounded-xl hover:bg-red-600 transition-all font-medium"
        >
          Remove Stock
        </button>
      </div>
    </div>
  </div>
)}

{/* ===== TRANSFER MODAL ===== */}
{showTransferModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[95%] sm:max-w-md p-4 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
          <Move className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />
          <span>Transfer</span>
        </h3>
        <button onClick={() => setShowTransferModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </button>
      </div>
      <div className="space-y-3 sm:space-y-4">
        <div>
          <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
            Product *
          </label>
          <select
            value={transferData.productId}
            onChange={(e) => setTransferData({ ...transferData, productId: e.target.value })}
            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
          >
            <option value="">Select product</option>
            {inventory.filter(i => i.quantity > 0).map(item => (
              <option key={item.id} value={item.productId}>{item.productName} ({item.quantity} {item.unit})</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
            From *
          </label>
          <select
            value={transferData.fromWarehouse}
            onChange={(e) => setTransferData({ ...transferData, fromWarehouse: e.target.value })}
            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
          >
            <option value="">Select warehouse</option>
            {warehouses.map(wh => (
              <option key={wh.id} value={wh.name}>{wh.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
            To *
          </label>
          <select
            value={transferData.toWarehouse}
            onChange={(e) => setTransferData({ ...transferData, toWarehouse: e.target.value })}
            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
          >
            <option value="">Select warehouse</option>
            {warehouses.filter(wh => wh.name !== transferData.fromWarehouse).map(wh => (
              <option key={wh.id} value={wh.name}>{wh.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
            Quantity *
          </label>
          <input
            type="number"
            value={transferData.quantity || ''}
            onChange={(e) => setTransferData({ ...transferData, quantity: parseInt(e.target.value) || 0 })}
            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
            placeholder="Enter quantity"
            min="1"
          />
        </div>
        <button
          onClick={handleTransfer}
          className="w-full px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm bg-purple-500 text-white rounded-lg sm:rounded-xl hover:bg-purple-600 transition-all font-medium"
        >
          Transfer
        </button>
      </div>
    </div>
  </div>
)}

{/* ===== ADJUST MODAL ===== */}
{showAdjustModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[95%] sm:max-w-md p-4 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
          <Settings className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
          <span>Adjust Stock</span>
        </h3>
        <button onClick={() => setShowAdjustModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </button>
      </div>
      <div className="space-y-3 sm:space-y-4">
        <div>
          <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
            Product *
          </label>
          <select
            value={adjustmentData.productId}
            onChange={(e) => setAdjustmentData({ ...adjustmentData, productId: e.target.value })}
            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
          >
            <option value="">Select product</option>
            {inventory.map(item => (
              <option key={item.id} value={item.id}>{item.productName} ({item.quantity} {item.unit})</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
            Amount (+ add, - remove) *
          </label>
          <input
            type="number"
            value={adjustmentData.amount || ''}
            onChange={(e) => setAdjustmentData({ ...adjustmentData, amount: parseInt(e.target.value) || 0 })}
            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
            placeholder="Enter adjustment amount"
          />
        </div>
        <button
          onClick={handleAdjustStock}
          className="w-full px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm bg-yellow-500 text-white rounded-lg sm:rounded-xl hover:bg-yellow-600 transition-all font-medium"
        >
          Apply Adjustment
        </button>
      </div>
    </div>
  </div>
)}

{/* ===== ADD STOCK MODAL ===== */}
{showAddModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[95%] sm:max-w-2xl max-h-[85vh] overflow-y-auto p-4 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
          <Plus className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
          <span>Add Stock</span>
        </h3>
        <button onClick={() => setShowAddModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </button>
      </div>
      <div className="space-y-3 sm:space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
              Product Name *
            </label>
            <input
              type="text"
              value={formData.productName}
              onChange={(e) => setFormData({...formData, productName: e.target.value})}
              className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
              placeholder="Enter product name"
            />
          </div>
          <div>
            <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
              Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
            >
              <option value="">Select category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
              Quantity *
            </label>
            <input
              type="number"
              value={formData.quantity}
              onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value) || 0})}
              className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
              placeholder="0"
              min="0"
            />
          </div>
          <div>
            <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
              Unit
            </label>
            <select
              value={formData.unit}
              onChange={(e) => setFormData({...formData, unit: e.target.value})}
              className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
            >
              {units.map(unit => (
                <option key={unit} value={unit}>{unit}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex items-center justify-end gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-gray-100 dark:border-gray-700">
          <button
            onClick={() => setShowAddModal(false)}
            className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg sm:rounded-xl transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleAddItem}
            className="px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm bg-emerald-500 text-white rounded-lg sm:rounded-xl hover:bg-emerald-600 transition-all font-medium"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  </div>
)}

{/* ===== EDIT MODAL ===== */}
{showEditModal && selectedItem && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[95%] sm:max-w-2xl max-h-[85vh] overflow-y-auto p-4 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
          <Pencil className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
          <span>Edit Stock</span>
        </h3>
        <button onClick={() => setShowEditModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </button>
      </div>
      <div className="space-y-3 sm:space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
              Product Name *
            </label>
            <input
              type="text"
              value={formData.productName}
              onChange={(e) => setFormData({...formData, productName: e.target.value})}
              className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
            />
          </div>
          <div>
            <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
              Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
            >
              <option value="">Select category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
              Quantity *
            </label>
            <input
              type="number"
              value={formData.quantity}
              onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value) || 0})}
              className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
            />
          </div>
          <div>
            <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">
              Unit
            </label>
            <select
              value={formData.unit}
              onChange={(e) => setFormData({...formData, unit: e.target.value})}
              className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl bg-gray-50 dark:bg-gray-700/30"
            >
              {units.map(unit => (
                <option key={unit} value={unit}>{unit}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex items-center justify-end gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-gray-100 dark:border-gray-700">
          <button
            onClick={() => setShowEditModal(false)}
            className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg sm:rounded-xl transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleEditItem}
            className="px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm bg-blue-500 text-white rounded-lg sm:rounded-xl hover:bg-blue-600 transition-all font-medium"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  </div>
)}

{/* ===== DELETE MODAL ===== */}
{showDeleteModal && selectedItem && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[90%] sm:max-w-md p-4 sm:p-6">
      <div className="text-center">
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
          <Trash2 className="w-6 h-6 sm:w-8 sm:h-8 text-red-600 dark:text-red-400" />
        </div>
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white">Delete Item</h3>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1 sm:mt-2">
          Delete "{selectedItem.productName}" from inventory?
        </p>
        <div className="flex items-center justify-center gap-2 sm:gap-3 mt-4 sm:mt-6">
          <button
            onClick={() => setShowDeleteModal(false)}
            className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg sm:rounded-xl transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleDeleteItem}
            className="px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm bg-red-500 text-white rounded-lg sm:rounded-xl hover:bg-red-600 transition-all font-medium"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
)}

{/* ===== BATCH MODAL ===== */}
{showBatchModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[95%] sm:max-w-2xl max-h-[80vh] overflow-y-auto p-3 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
          <Hash className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-500" />
          <span>Batches</span>
        </h3>
        <button onClick={() => setShowBatchModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-700/50">
              <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left font-medium">Batch</th>
              <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left font-medium">Product</th>
              <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left font-medium">Qty</th>
              <th className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left font-medium">Remaining</th>
              <th className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left font-medium">Expiry</th>
              <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {batches.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-4 text-gray-400">No batches found</td>
              </tr>
            ) : (
              batches.slice(0, 10).map(batch => (
                <tr key={batch.id} className="border-b border-gray-100 dark:border-gray-700">
                  <td className="px-2 sm:px-3 py-1.5 sm:py-2 font-medium truncate max-w-[50px] sm:max-w-none">{batch.batchNumber}</td>
                  <td className="px-2 sm:px-3 py-1.5 sm:py-2 truncate max-w-[60px] sm:max-w-none">{batch.productName}</td>
                  <td className="px-2 sm:px-3 py-1.5 sm:py-2">{batch.quantity}</td>
                  <td className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2">{batch.remaining}</td>
                  <td className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2">{new Date(batch.expiryDate).toLocaleDateString()}</td>
                  <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                    <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-xs ${
                      batch.status === 'active' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                      batch.status === 'exhausted' ? 'bg-gray-100 text-gray-700 dark:bg-gray-700/30 dark:text-gray-400' :
                      'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {batch.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  </div>
)}

{/* ===== EXPIRY MODAL ===== */}
{showExpiryModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[95%] sm:max-w-2xl max-h-[80vh] overflow-y-auto p-3 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
          <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
          <span>Expiry Tracking</span>
        </h3>
        <button onClick={() => setShowExpiryModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </button>
      </div>
      <div className="space-y-3 sm:space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-3">
          <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg sm:rounded-xl p-2 sm:p-3 text-center">
            <p className="text-base sm:text-2xl font-bold text-emerald-600">
              {inventory.filter(i => {
                const days = Math.ceil((new Date(i.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
                return days > 30;
              }).length}
            </p>
            <p className="text-[8px] sm:text-xs text-gray-500">Safe</p>
          </div>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg sm:rounded-xl p-2 sm:p-3 text-center">
            <p className="text-base sm:text-2xl font-bold text-yellow-600">
              {inventory.filter(i => {
                const days = Math.ceil((new Date(i.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
                return days <= 30 && days > 7;
              }).length}
            </p>
            <p className="text-[8px] sm:text-xs text-gray-500">Valid</p>
          </div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg sm:rounded-xl p-2 sm:p-3 text-center">
            <p className="text-base sm:text-2xl font-bold text-orange-600">
              {inventory.filter(i => {
                const days = Math.ceil((new Date(i.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
                return days <= 7 && days > 0;
              }).length}
            </p>
            <p className="text-[8px] sm:text-xs text-gray-500">Soon</p>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 rounded-lg sm:rounded-xl p-2 sm:p-3 text-center">
            <p className="text-base sm:text-2xl font-bold text-red-600">
              {inventory.filter(i => {
                const days = Math.ceil((new Date(i.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
                return days <= 0;
              }).length}
            </p>
            <p className="text-[8px] sm:text-xs text-gray-500">Expired</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-700/50">
                <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left font-medium">Product</th>
                <th className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left font-medium">Batch</th>
                <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left font-medium">Expiry</th>
                <th className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left font-medium">Days</th>
                <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {inventory.filter(i => i.expiryDate).slice(0, 10).map(item => {
                const daysLeft = Math.ceil((new Date(item.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
                let statusColor = 'text-emerald-600';
                let statusText = 'Safe';
                if (daysLeft <= 0) { statusColor = 'text-red-600'; statusText = 'Expired'; }
                else if (daysLeft <= 7) { statusColor = 'text-orange-600'; statusText = 'Soon'; }
                else if (daysLeft <= 30) { statusColor = 'text-yellow-600'; statusText = 'Valid'; }

                return (
                  <tr key={item.id} className="border-b border-gray-100 dark:border-gray-700">
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2 truncate max-w-[60px] sm:max-w-none">{item.productName}</td>
                    <td className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 truncate max-w-[50px]">{item.batchNumber}</td>
                    <td className="px-2 sm:px-3 py-1.5 sm:py-2 text-[10px] sm:text-xs">{new Date(item.expiryDate).toLocaleDateString()}</td>
                    <td className="hidden md:table-cell px-2 sm:px-3 py-1.5 sm:py-2">{daysLeft}d</td>
                    <td className={`px-2 sm:px-3 py-1.5 sm:py-2 font-medium ${statusColor}`}>{statusText}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
)}

{/* ===== VALUATION MODAL ===== */}
{showValuationModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[95%] sm:max-w-2xl max-h-[80vh] overflow-y-auto p-3 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
          <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
          <span>Valuation</span>
        </h3>
        <button onClick={() => setShowValuationModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </button>
      </div>
      <div className="space-y-3 sm:space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-3">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg sm:rounded-xl p-2 sm:p-4 text-center">
            <p className="text-[8px] sm:text-xs text-gray-500">Cost</p>
            <p className="text-sm sm:text-xl font-bold text-blue-600">₹{valuation.totalCost.toLocaleString()}</p>
          </div>
          <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg sm:rounded-xl p-2 sm:p-4 text-center">
            <p className="text-[8px] sm:text-xs text-gray-500">Retail</p>
            <p className="text-sm sm:text-xl font-bold text-emerald-600">₹{valuation.totalRetail.toLocaleString()}</p>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg sm:rounded-xl p-2 sm:p-4 text-center">
            <p className="text-[8px] sm:text-xs text-gray-500">Profit</p>
            <p className="text-sm sm:text-xl font-bold text-purple-600">₹{valuation.potentialProfit.toLocaleString()}</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700/30 rounded-lg sm:rounded-xl p-2 sm:p-4 text-center">
            <p className="text-[8px] sm:text-xs text-gray-500">Items</p>
            <p className="text-sm sm:text-xl font-bold text-gray-600">{inventory.length}</p>
          </div>
        </div>
        <div>
          <h4 className="text-[10px] sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-3">By Category</h4>
          {Object.entries(valuation.byCategory).slice(0, 5).map(([category, data]) => (
            <div key={category} className="flex items-center justify-between p-1.5 sm:p-3 bg-gray-50 dark:bg-gray-700/30 rounded-lg sm:rounded-xl text-[10px] sm:text-sm">
              <span className="font-medium truncate max-w-[60px] sm:max-w-none">{category}</span>
              <span className="text-gray-500">{data.quantity} units</span>
              <span className="font-semibold text-emerald-600">₹{data.value.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
)}

{/* ===== ALERTS MODAL ===== */}
{showAlertsModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[95%] sm:max-w-lg max-h-[80vh] overflow-y-auto p-3 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
          <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
          <span>Alerts</span>
        </h3>
        <button onClick={() => setShowAlertsModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </button>
      </div>
      <div className="space-y-2 sm:space-y-3">
        {alerts.length === 0 ? (
          <div className="text-center py-6 sm:py-8">
            <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-emerald-500 mx-auto mb-2 sm:mb-3" />
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">All clear!</p>
          </div>
        ) : (
          alerts.slice(0, 5).map(alert => (
            <div
              key={alert.id}
              className={`p-3 sm:p-4 rounded-lg sm:rounded-xl border ${
                alert.severity === 'critical' ? 'border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800' :
                alert.severity === 'warning' ? 'border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20 dark:border-yellow-800' :
                'border-blue-200 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className="mt-0.5">{alert.icon}</div>
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-white">{alert.title}</p>
                    <p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300">{alert.message}</p>
                  </div>
                </div>
                <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-xs ${
                  alert.type === 'low-stock' ? 'bg-yellow-100 text-yellow-700' :
                  alert.type === 'out-of-stock' ? 'bg-red-100 text-red-700' :
                  alert.type === 'overstock' ? 'bg-blue-100 text-blue-700' :
                  'bg-orange-100 text-orange-700'
                }`}>
                  {alert.type.replace('-', ' ').toUpperCase()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  </div>
)}

{/* ===== AVAILABILITY MODAL ===== */}
{showAvailabilityModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[95%] sm:max-w-2xl max-h-[80vh] overflow-y-auto p-3 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
          <PackageSearch className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-500" />
          <span>Availability</span>
        </h3>
        <button onClick={() => setShowAvailabilityModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </button>
      </div>
      <div className="space-y-3 sm:space-y-4">
        <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
          <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg sm:rounded-xl p-2 sm:p-4 text-center">
            <p className="text-base sm:text-2xl font-bold text-emerald-600">
              {inventory.filter(i => i.status === 'in-stock').length}
            </p>
            <p className="text-[8px] sm:text-xs text-gray-500">In Stock</p>
          </div>
          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg sm:rounded-xl p-2 sm:p-4 text-center">
            <p className="text-base sm:text-2xl font-bold text-yellow-600">
              {inventory.filter(i => i.status === 'low-stock').length}
            </p>
            <p className="text-[8px] sm:text-xs text-gray-500">Low Stock</p>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 rounded-lg sm:rounded-xl p-2 sm:p-4 text-center">
            <p className="text-base sm:text-2xl font-bold text-red-600">
              {inventory.filter(i => i.status === 'out-of-stock').length}
            </p>
            <p className="text-[8px] sm:text-xs text-gray-500">Out of Stock</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-700/50">
                <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left font-medium">Product</th>
                <th className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2 text-left font-medium">Qty</th>
                <th className="px-2 sm:px-3 py-1.5 sm:py-2 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {inventory.slice(0, 10).map(item => (
                <tr key={item.id} className="border-b border-gray-100 dark:border-gray-700">
                  <td className="px-2 sm:px-3 py-1.5 sm:py-2 truncate max-w-[70px] sm:max-w-none">{item.productName}</td>
                  <td className="hidden sm:table-cell px-2 sm:px-3 py-1.5 sm:py-2">{item.quantity} {item.unit}</td>
                  <td className="px-2 sm:px-3 py-1.5 sm:py-2">
                    <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-xs ${getStatusColor(item.status)}`}>
                      {item.status.replace('-', ' ').toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
)}

{/* ===== EXPORT MODAL ===== */}
{showExportModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[95%] sm:max-w-md p-4 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
          <Download className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
          <span>Export</span>
        </h3>
        <button onClick={() => setShowExportModal(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </button>
      </div>
      <div className="space-y-2 sm:space-y-3">
        <p className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">
          Export {filteredInventory.length} items
        </p>
        <button
          onClick={() => handleExport('csv')}
          className="w-full flex items-center justify-between p-2.5 sm:p-3 bg-gray-50 dark:bg-gray-700/30 rounded-lg sm:rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
        >
          <div className="flex items-center gap-2 sm:gap-3">
            <FileSpreadsheet className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
            <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">CSV</span>
          </div>
          <Download className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
        </button>
        <button
          onClick={() => handleExport('json')}
          className="w-full flex items-center justify-between p-2.5 sm:p-3 bg-gray-50 dark:bg-gray-700/30 rounded-lg sm:rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
        >
          <div className="flex items-center gap-2 sm:gap-3">
            <FileJson className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />
            <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">JSON</span>
          </div>
          <Download className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
        </button>
      </div>
    </div>
  </div>
)}

{/* ===== IMPORT MODAL ===== */}
{showBulkImport && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/50 backdrop-blur-sm mt-10 sm:mt-20">
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl w-full max-w-[95%] sm:max-w-md p-4 sm:p-6">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
          <Upload className="w-4 h-4 sm:w-5 sm:h-5 text-purple-500" />
          <span>Import</span>
        </h3>
        <button onClick={() => setShowBulkImport(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </button>
      </div>
      <div className="space-y-3 sm:space-y-4">
        <div className="p-3 sm:p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg sm:rounded-xl">
          <p className="text-[10px] sm:text-sm text-purple-600 dark:text-purple-400">
            Import from CSV or JSON file
          </p>
        </div>
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg sm:rounded-xl p-4 sm:p-8 text-center">
          <Upload className="w-8 h-8 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-2 sm:mb-3" />
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 font-medium">Drop your file here</p>
          <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">CSV, JSON</p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.json"
            onChange={handleImport}
            className="mt-2 sm:mt-4 block w-full text-[10px] sm:text-sm text-gray-500 file:mr-2 sm:file:mr-4 file:py-1 sm:file:py-2 file:px-2 sm:file:px-4 file:rounded-lg sm:file:rounded-xl file:border-0 file:text-xs sm:file:text-sm file:font-medium file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
          />
        </div>
      </div>
    </div>
  </div>
)}
    </div>
  );
};

export default InventoryManagement;