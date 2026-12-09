// src/Components/admin/inventory/CategoryManagement.jsx

import React, { useState, useEffect, useRef } from 'react';
import {
  Plus, Search, Edit, Trash2, Filter, Grid, List,
  FolderOpen, Tag, CheckCircle, X, ChevronDown, ChevronRight,
  ArrowUp, ArrowDown, Sparkles, Layers, Settings, Globe, RefreshCw,
  Image as ImageIcon, Upload, Eye, EyeOff, FileImage, CloudUpload,
  Link, Crown, Star, Trophy, Rocket, Zap, Award, Gift, Users,
  TrendingUp, BarChart3, PieChart, Clock, Calendar, Bell,
  Home, Menu, Package, ShoppingBag, Truck, DollarSign,
  Percent, Shield, UserCog, BellRing, Key, Database,
  ClipboardList, ClipboardCheck, Store, Heart, Coffee,
  Loader, Move, GripVertical, Wand2, Palette, Sun, Moon,
  AlertCircle, Info, ThumbsUp, ThumbsDown, MessageCircle,
  ToggleLeft, ToggleRight
} from 'lucide-react';

// Import your existing product data
import { products as freshProducts } from '../../data/FreshProductsData';
import { products as kitchenProducts } from '../../data/KitchenEssentialsData';
import { products as spicesProducts } from '../../data/SpicesAndDryFruitsData';
import { products as dairyProducts } from '../../data/DairyProductsAndSnacksData';

// ====== TOAST NOTIFICATION ======
const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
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
    info: 'bg-orange-500',
    warning: 'bg-orange-500'
  };

  return (
    <div className={`fixed top-20 right-2 sm:right-4 z-[100] animate-slideInRight max-w-[90%] sm:max-w-sm w-full mt-15`}>
      <div className={`${colors[type]} text-white rounded-2xl shadow-2xl p-3 sm:p-4 flex items-center gap-2 sm:gap-3`}>
        <div className="flex-shrink-0">
          {icons[type]}
        </div>
        <p className="text-xs sm:text-sm font-medium flex-1">{message}</p>
        <button onClick={onClose} className="hover:bg-white/20 rounded-lg p-1 transition-all">
          <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>
    </div>
  );
};

// ====== ANIMATED COUNTER ======
const AnimatedCounter = ({ target, duration = 1000 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const step = Math.max(1, Math.floor(target / (duration / 16)));

    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, target, duration]);

  return <span ref={ref}>{count}</span>;
};

// ====== STATUS TOGGLE BUTTON ======
const StatusToggle = ({ status, onToggle, size = 'sm' }) => {
  const isActive = status === 'active';
  
  const sizes = {
    xs: 'w-7 h-3.5',
    sm: 'w-10 h-5',
    md: 'w-14 h-7',
    lg: 'w-20 h-10'
  };

  const circleSizes = {
    xs: 'w-2.5 h-2.5',
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  const iconSizes = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2.5 h-2.5',
    md: 'w-3.5 h-3.5',
    lg: 'w-5 h-5'
  };

  return (
    <button
      onClick={onToggle}
      className={`relative rounded-full transition-all duration-300 ${
        isActive 
          ? 'bg-gradient-to-r from-emerald-500 to-orange-500 shadow-lg shadow-emerald-500/30' 
          : 'bg-gray-300 dark:bg-gray-600'
      } ${sizes[size]}`}
    >
      <div 
        className={`absolute top-0.5 ${isActive ? 'right-0.5' : 'left-0.5'} transition-all duration-300 transform ${
          isActive ? 'translate-x-0' : 'translate-x-0'
        }`}
      >
        <div className={`${circleSizes[size]} bg-white rounded-full shadow-md flex items-center justify-center transition-all duration-300 ${
          isActive ? 'scale-105' : 'scale-100'
        }`}>
          {isActive ? (
            <CheckCircle className={`${iconSizes[size]} text-emerald-500`} />
          ) : (
            <X className={`${iconSizes[size]} text-gray-400`} />
          )}
        </div>
      </div>
    </button>
  );
};

// ====== MAIN COMPONENT ======
const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showSubCategoryModal, setShowSubCategoryModal] = useState(false);
  const [showImageManager, setShowImageManager] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [expandedCategories, setExpandedCategories] = useState({});
  const [selectedIds, setSelectedIds] = useState([]);
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [parentCategories, setParentCategories] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dragOverId, setDragOverId] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const fileInputRef = useRef(null);

  // Form state
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    icon: '📁',
    description: '',
    status: 'active',
    parentCategory: '',
    displayOrder: 0,
    seoTitle: '',
    seoDescription: '',
    images: []
  });

  // Image Management State
  const [imageManager, setImageManager] = useState({
    images: [],
    newImageUrl: '',
    newImageAlt: '',
    newImageFile: null,
    newImagePreview: null,
    isUploading: false,
    uploadMethod: 'url'
  });

  // Sub Category Form
  const [subCategoryForm, setSubCategoryForm] = useState({
    name: '',
    icon: '📄',
    status: 'active',
    parentId: ''
  });

  // ====== TOAST FUNCTIONS ======
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  // ====== LOADING EFFECT ======
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // ====== GET CATEGORIES FROM PRODUCTS ======
  const getCategoriesFromProducts = () => {
    const allProducts = [...freshProducts, ...kitchenProducts, ...spicesProducts, ...dairyProducts];
    const categoryMap = new Map();

    allProducts.forEach(product => {
      if (product.category) {
        if (!categoryMap.has(product.category)) {
          const iconMap = {
            'fruits': '🍎', 'vegetables': '🥬', 'rice': '🍚', 'wheat': '🌾',
            'oats': '🥣', 'dal': '🫘', 'oil': '🫒', 'pulses': '🧆',
            'sugar': '🍬', 'salt': '🧂', 'masala': '🌶️', 'cloves': '🪵',
            'dryfruits': '🥜', 'seeds': '🌱', 'dairy': '🥛', 'snacks': '🍿',
            'savory': '🥨', 'sweets': '🍬', 'organic': '🌿', 'leafy': '🥗'
          };

          const colorPairs = [
            'from-emerald-500/10 to-orange-500/5',
            'from-orange-500/10 to-emerald-500/5',
            'from-emerald-600/10 to-orange-400/5',
            'from-orange-600/10 to-emerald-400/5'
          ];

          categoryMap.set(product.category, {
            id: product.category,
            name: product.category.charAt(0).toUpperCase() + product.category.slice(1),
            icon: iconMap[product.category] || '📁',
            description: `${product.category} products`,
            status: 'active',
            productCount: 0,
            products: [],
            subCategories: [],
            displayOrder: categoryMap.size + 1,
            seoTitle: '',
            seoDescription: '',
            images: [],
            gradient: `bg-gradient-to-br ${colorPairs[categoryMap.size % colorPairs.length]}`
          });
        }
        const categoryData = categoryMap.get(product.category);
        categoryData.productCount += 1;
        categoryData.products.push(product);
      }
    });

    return Array.from(categoryMap.values());
  };

  // ====== LOAD CATEGORIES ======
  const loadCategories = () => {
    const saved = localStorage.getItem('categoriesData');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data && data.length > 0) {
          const dataWithImages = data.map(cat => ({
            ...cat,
            images: cat.images || [],
            gradient: cat.gradient || 'bg-gradient-to-br from-emerald-500/10 to-orange-500/5'
          }));
          setCategories(dataWithImages);
          setFilteredCategories(dataWithImages);
          updateParentCategories(dataWithImages);
          setIsLoading(false);
          return;
        }
      } catch (e) {
        console.error('Error loading categories:', e);
      }
    }
    
    const generatedCategories = getCategoriesFromProducts();
    setCategories(generatedCategories);
    setFilteredCategories(generatedCategories);
    updateParentCategories(generatedCategories);
    localStorage.setItem('categoriesData', JSON.stringify(generatedCategories));
    setIsLoading(false);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [searchTerm, categories]);

  const updateParentCategories = (cats) => {
    const parents = cats.map(c => ({ id: c.id, name: c.name }));
    setParentCategories([{ id: '', name: 'None (Top Level)' }, ...parents]);
  };

  const applyFilters = () => {
    let filtered = [...categories];
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(cat =>
        cat.name.toLowerCase().includes(term) ||
        cat.description?.toLowerCase().includes(term) ||
        cat.subCategories?.some(sub => sub.name.toLowerCase().includes(term))
      );
    }
    setFilteredCategories(filtered);
  };

  const toggleSubCategory = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  // ====== TOGGLE CATEGORY STATUS ======
  const handleToggleStatus = (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    if (!category) return;

    const newStatus = category.status === 'active' ? 'inactive' : 'active';
    
    const updated = categories.map(c => {
      if (c.id === categoryId) {
        return { ...c, status: newStatus, updatedAt: new Date().toISOString() };
      }
      return c;
    });

    setCategories(updated);
    setFilteredCategories(updated);
    localStorage.setItem('categoriesData', JSON.stringify(updated));
    
    showToast(`✅ Category status updated to ${newStatus}!`, 'success');
  };

  // ====== ADD CATEGORY ======
  const handleAddCategory = () => {
    if (!categoryForm.name) {
      showToast('Please enter category name', 'error');
      return;
    }

    setIsAnimating(true);

    const colorPairs = [
      'from-emerald-500/10 to-orange-500/5',
      'from-orange-500/10 to-emerald-500/5',
      'from-emerald-600/10 to-orange-400/5',
      'from-orange-600/10 to-emerald-400/5'
    ];

    const newCategory = {
      id: categoryForm.name.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now(),
      name: categoryForm.name.charAt(0).toUpperCase() + categoryForm.name.slice(1),
      icon: categoryForm.icon || '📁',
      description: categoryForm.description || '',
      status: categoryForm.status || 'active',
      productCount: 0,
      products: [],
      subCategories: [],
      parentCategory: categoryForm.parentCategory || '',
      displayOrder: categories.length + 1,
      seoTitle: categoryForm.seoTitle || '',
      seoDescription: categoryForm.seoDescription || '',
      images: categoryForm.images || [],
      gradient: `bg-gradient-to-br ${colorPairs[categories.length % colorPairs.length]}`
    };

    const updated = [...categories, newCategory];
    setCategories(updated);
    setFilteredCategories(updated);
    updateParentCategories(updated);
    localStorage.setItem('categoriesData', JSON.stringify(updated));
    setShowAddModal(false);
    resetForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast(`🎉 Category "${newCategory.name}" added successfully!`, 'success');
    }, 300);
  };

  // ====== EDIT CATEGORY ======
  const handleEditCategory = (category) => {
    setSelectedCategory(category);
    setCategoryForm({
      name: category.name || '',
      icon: category.icon || '📁',
      description: category.description || '',
      status: category.status || 'active',
      parentCategory: category.parentCategory || '',
      displayOrder: category.displayOrder || 0,
      seoTitle: category.seoTitle || '',
      seoDescription: category.seoDescription || '',
      images: category.images || []
    });
    setShowEditModal(true);
  };

  const handleUpdateCategory = () => {
    if (!selectedCategory) return;
    if (!categoryForm.name) {
      showToast('Please enter category name', 'error');
      return;
    }

    setIsAnimating(true);

    const updated = categories.map(cat => {
      if (cat.id === selectedCategory.id) {
        return {
          ...cat,
          name: categoryForm.name.charAt(0).toUpperCase() + categoryForm.name.slice(1),
          icon: categoryForm.icon,
          description: categoryForm.description,
          status: categoryForm.status,
          parentCategory: categoryForm.parentCategory,
          displayOrder: categoryForm.displayOrder,
          seoTitle: categoryForm.seoTitle,
          seoDescription: categoryForm.seoDescription,
          images: categoryForm.images || cat.images || []
        };
      }
      return cat;
    });

    setCategories(updated);
    setFilteredCategories(updated);
    updateParentCategories(updated);
    localStorage.setItem('categoriesData', JSON.stringify(updated));
    setShowEditModal(false);
    resetForm();
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast(`✅ Category "${categoryForm.name}" updated successfully!`, 'success');
    }, 300);
  };

  // ====== DELETE CATEGORY ======
  const handleDeleteCategory = (id) => {
    const category = categories.find(c => c.id === id);
    if (!category) return;

    if (category.productCount > 0) {
      if (!window.confirm(`⚠️ This category has ${category.productCount} products. Are you sure you want to delete it?`)) {
        return;
      }
    } else {
      if (!window.confirm(`Are you sure you want to delete "${category.name}"?`)) {
        return;
      }
    }

    setIsAnimating(true);

    const updated = categories.filter(cat => cat.id !== id);
    setCategories(updated);
    setFilteredCategories(updated);
    updateParentCategories(updated);
    localStorage.setItem('categoriesData', JSON.stringify(updated));
    
    setTimeout(() => {
      setIsAnimating(false);
      showToast(`🗑️ Category "${category.name}" deleted successfully!`, 'info');
    }, 300);
  };

  // ====== ADD SUB CATEGORY ======
  const handleAddSubCategory = () => {
    if (!subCategoryForm.name || !subCategoryForm.parentId) {
      showToast('Please enter sub-category name and select parent', 'error');
      return;
    }

    const newSub = {
      id: Date.now(),
      name: subCategoryForm.name.charAt(0).toUpperCase() + subCategoryForm.name.slice(1),
      icon: subCategoryForm.icon || '📄',
      status: subCategoryForm.status || 'active',
      productCount: 0
    };

    const updated = categories.map(cat => {
      if (cat.id === subCategoryForm.parentId) {
        return {
          ...cat,
          subCategories: [...(cat.subCategories || []), newSub]
        };
      }
      return cat;
    });

    setCategories(updated);
    setFilteredCategories(updated);
    localStorage.setItem('categoriesData', JSON.stringify(updated));
    setShowSubCategoryModal(false);
    resetSubForm();
    showToast(`✅ Sub-category "${newSub.name}" added successfully!`, 'success');
  };

  // ====== DELETE SUB CATEGORY ======
  const handleDeleteSubCategory = (categoryId, subId) => {
    if (window.confirm('Are you sure you want to delete this sub-category?')) {
      const updated = categories.map(cat => {
        if (cat.id === categoryId) {
          return {
            ...cat,
            subCategories: cat.subCategories.filter(sub => sub.id !== subId)
          };
        }
        return cat;
      });
      setCategories(updated);
      setFilteredCategories(updated);
      localStorage.setItem('categoriesData', JSON.stringify(updated));
      showToast('🗑️ Sub-category deleted successfully!', 'info');
    }
  };

  // ====== UPDATE SUB CATEGORY STATUS ======
  const handleUpdateSubStatus = (categoryId, subId, status) => {
    const updated = categories.map(cat => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          subCategories: cat.subCategories.map(sub => {
            if (sub.id === subId) {
              return { ...sub, status };
            }
            return sub;
          })
        };
      }
      return cat;
    });
    setCategories(updated);
    setFilteredCategories(updated);
    localStorage.setItem('categoriesData', JSON.stringify(updated));
    showToast(`✅ Sub-category status updated to ${status}!`, 'success');
  };

  // ====== REORDER CATEGORIES ======
  const handleReorder = (id, direction) => {
    const index = categories.findIndex(c => c.id === id);
    if (index === -1) return;
    
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= categories.length) return;
    
    const newCategories = [...categories];
    [newCategories[index], newCategories[newIndex]] = [newCategories[newIndex], newCategories[index]];
    
    newCategories.forEach((cat, i) => {
      cat.displayOrder = i + 1;
    });
    
    setCategories(newCategories);
    setFilteredCategories(newCategories);
    localStorage.setItem('categoriesData', JSON.stringify(newCategories));
    showToast(`↕️ Reordered successfully!`, 'info');
  };

  // ====== BULK OPERATIONS ======
  const handleBulkDelete = () => {
    if (selectedIds.length === 0) return;
    if (window.confirm(`Delete ${selectedIds.length} categories?`)) {
      const updated = categories.filter(cat => !selectedIds.includes(cat.id));
      setCategories(updated);
      setFilteredCategories(updated);
      updateParentCategories(updated);
      localStorage.setItem('categoriesData', JSON.stringify(updated));
      setSelectedIds([]);
      setIsBulkMode(false);
      showToast(`🗑️ ${selectedIds.length} categories deleted!`, 'info');
    }
  };

  const handleBulkStatusUpdate = (status) => {
    if (selectedIds.length === 0) return;
    const updated = categories.map(cat => {
      if (selectedIds.includes(cat.id)) {
        return { ...cat, status };
      }
      return cat;
    });
    setCategories(updated);
    setFilteredCategories(updated);
    localStorage.setItem('categoriesData', JSON.stringify(updated));
    setSelectedIds([]);
    showToast(`✅ ${selectedIds.length} categories updated to ${status}!`, 'success');
  };

  // ====== IMAGE MANAGEMENT ======
  const openImageManager = (category) => {
    setSelectedCategory(category);
    setImageManager({
      images: category.images || [],
      newImageUrl: '',
      newImageAlt: '',
      newImageFile: null,
      newImagePreview: null,
      isUploading: false,
      uploadMethod: 'url'
    });
    setShowImageManager(true);
  };

  const handleFileSelect = (e) => {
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

    const previewUrl = URL.createObjectURL(file);
    setImageManager({
      ...imageManager,
      newImageFile: file,
      newImagePreview: previewUrl,
      newImageUrl: previewUrl
    });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('border-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-900/20');
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('border-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-900/20');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('border-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-900/20');
    
    const file = e.dataTransfer.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please drop an image file', 'error');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast('Image size should be less than 5MB', 'error');
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setImageManager({
      ...imageManager,
      newImageFile: file,
      newImagePreview: previewUrl,
      newImageUrl: previewUrl
    });
  };

  const handleAddImage = () => {
    const imageUrl = imageManager.newImageUrl.trim();
    const imageAlt = imageManager.newImageAlt.trim() || `Category image ${imageManager.images.length + 1}`;

    if (!imageUrl) {
      showToast('Please provide an image URL or select a file', 'error');
      return;
    }

    const newImage = {
      id: Date.now(),
      url: imageUrl,
      alt: imageAlt,
      isPrimary: imageManager.images.length === 0
    };

    const updatedImages = [...imageManager.images, newImage];
    setImageManager({
      ...imageManager,
      images: updatedImages,
      newImageUrl: '',
      newImageAlt: '',
      newImageFile: null,
      newImagePreview: null,
      uploadMethod: 'url'
    });

    updateCategoryImages(selectedCategory.id, updatedImages);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    showToast('✅ Image added successfully!', 'success');
  };

  const handleDeleteImage = (imageId) => {
    if (!window.confirm('Are you sure you want to delete this image?')) return;

    const imageToDelete = imageManager.images.find(img => img.id === imageId);
    let updatedImages = imageManager.images.filter(img => img.id !== imageId);

    if (imageToDelete?.isPrimary && updatedImages.length > 0) {
      updatedImages = updatedImages.map((img, index) => ({
        ...img,
        isPrimary: index === 0
      }));
    }

    setImageManager({
      ...imageManager,
      images: updatedImages
    });

    updateCategoryImages(selectedCategory.id, updatedImages);
    showToast('🗑️ Image deleted successfully!', 'info');
  };

  const handleSetPrimaryImage = (imageId) => {
    const updatedImages = imageManager.images.map(img => ({
      ...img,
      isPrimary: img.id === imageId
    }));

    setImageManager({
      ...imageManager,
      images: updatedImages
    });

    updateCategoryImages(selectedCategory.id, updatedImages);
    showToast('✅ Primary image updated!', 'success');
  };

  const updateCategoryImages = (categoryId, images) => {
    const updated = categories.map(cat => {
      if (cat.id === categoryId) {
        return { ...cat, images };
      }
      return cat;
    });

    setCategories(updated);
    setFilteredCategories(updated);
    localStorage.setItem('categoriesData', JSON.stringify(updated));
  };

  const handleDeleteAllImages = () => {
    if (!window.confirm('⚠️ Are you sure you want to delete ALL images for this category?')) return;
    
    setImageManager({
      ...imageManager,
      images: []
    });

    updateCategoryImages(selectedCategory.id, []);
    showToast('🗑️ All images deleted!', 'info');
  };

  const clearImageSelection = () => {
    setImageManager({
      ...imageManager,
      newImageFile: null,
      newImagePreview: null,
      newImageUrl: '',
      uploadMethod: 'url'
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // ====== DRAG & DROP REORDER ======
  const handleDragStart = (e, categoryId) => {
    e.dataTransfer.setData('categoryId', categoryId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOverCard = (e, categoryId) => {
    e.preventDefault();
    setDragOverId(categoryId);
  };

  const handleDragLeaveCard = () => {
    setDragOverId(null);
  };

  const handleDropCard = (e, targetId) => {
    e.preventDefault();
    setDragOverId(null);
    
    const sourceId = e.dataTransfer.getData('categoryId');
    if (sourceId === targetId) return;

    const source = categories.find(c => c.id === sourceId);
    const target = categories.find(c => c.id === targetId);
    if (!source || !target) return;

    if (source.parentCategory !== target.parentCategory) return;

    const siblings = categories.filter(c => c.parentCategory === source.parentCategory);
    const sorted = [...siblings].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    const sourceIndex = sorted.findIndex(c => c.id === sourceId);
    const targetIndex = sorted.findIndex(c => c.id === targetId);

    const [removed] = sorted.splice(sourceIndex, 1);
    sorted.splice(targetIndex, 0, removed);

    sorted.forEach((item, idx) => {
      item.displayOrder = idx;
    });

    const updated = categories.map(c => {
      const found = sorted.find(s => s.id === c.id);
      return found ? { ...c, displayOrder: found.displayOrder } : c;
    });

    setCategories(updated);
    setFilteredCategories(updated);
    localStorage.setItem('categoriesData', JSON.stringify(updated));
    showToast('↕️ Reordered by drag & drop!', 'info');
  };

  // ====== RESET FUNCTIONS ======
  const resetForm = () => {
    setCategoryForm({
      name: '',
      icon: '📁',
      description: '',
      status: 'active',
      parentCategory: '',
      displayOrder: 0,
      seoTitle: '',
      seoDescription: '',
      images: []
    });
    setSelectedCategory(null);
  };

  const resetSubForm = () => {
    setSubCategoryForm({
      name: '',
      icon: '📄',
      status: 'active',
      parentId: ''
    });
  };

  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredCategories.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredCategories.map(cat => cat.id));
    }
  };

  const getProductsForCategory = (categoryName) => {
    const allProducts = [...freshProducts, ...kitchenProducts, ...spicesProducts, ...dairyProducts];
    return allProducts.filter(p => p.category === categoryName.toLowerCase());
  };

  const getImageCount = (category) => {
    return category.images?.length || 0;
  };

  // ====== STATS ======
  const stats = {
    total: categories.length,
    active: categories.filter(c => c.status === 'active').length,
    inactive: categories.filter(c => c.status === 'inactive').length,
    parent: categories.filter(c => !c.parentCategory).length,
    sub: categories.reduce((acc, c) => acc + (c.subCategories?.length || 0), 0),
    withImages: categories.filter(c => (c.images?.length || 0) > 0).length
  };

  // ====== SKELETON LOADING ======
  if (isLoading) {
    return (
      <div className="space-y-4 sm:space-y-6 mt-12 sm:mt-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <div className="h-6 sm:h-8 w-32 sm:w-48 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
            <div className="h-3 sm:h-4 w-40 sm:w-64 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse mt-1 sm:mt-2"></div>
          </div>
          <div className="h-8 sm:h-10 w-24 sm:w-32 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse"></div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl p-2 sm:p-4 h-16 sm:h-20 animate-pulse">
              <div className="h-4 sm:h-6 w-8 sm:w-12 bg-gray-200 dark:bg-gray-700 rounded"></div>
              <div className="h-3 sm:h-4 w-12 sm:w-20 bg-gray-200 dark:bg-gray-700 rounded mt-1 sm:mt-2"></div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl p-3 sm:p-5 h-48 sm:h-64 animate-pulse">
              <div className="h-16 sm:h-32 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
              <div className="h-4 sm:h-6 w-20 sm:w-32 bg-gray-200 dark:bg-gray-700 rounded mt-2 sm:mt-3"></div>
              <div className="h-3 sm:h-4 w-16 sm:w-24 bg-gray-200 dark:bg-gray-700 rounded mt-1 sm:mt-2"></div>
              <div className="flex gap-1 sm:gap-2 mt-2 sm:mt-4">
                <div className="h-6 sm:h-8 w-10 sm:w-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="h-6 sm:h-8 w-10 sm:w-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="h-6 sm:h-8 w-10 sm:w-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ====== MAIN RENDER ======
  return (
    <div className="space-y-4 sm:space-y-6 mt-12 sm:mt-16">
      
      {/* Toasts */}
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
        />
      ))}

      {/* ====== HEADER ====== */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 -mt-10 sm:-mt-15">
        <div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-gray to-orange-500">
              Category Management
            </span>
            <span className="ml-1 sm:ml-2 text-[10px] sm:text-sm font-normal text-gray-400 animate-pulse">
              ✨ Organize
            </span>
          </h2>
          <p className="text-[10px] sm:text-sm text-gray-400 flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span>Organize products into categories</span>
          </p>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap w-full sm:w-auto">
          <button 
            onClick={() => setIsBulkMode(!isBulkMode)}
            className="px-2.5 sm:px-4 py-1.5 sm:py-2 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2 hover:scale-105 duration-300"
          >
            <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600" />
            <span className="hidden xs:inline">Bulk</span>
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-xl hover:from-emerald-700 hover:to-orange-600 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25 hover:shadow-orange-500/40 hover:scale-105 duration-300"
          >
            <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">Add Category</span>
            
          </button>
        </div>
      </div>

      {/* ====== STATS CARDS ====== */}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-3">
        {[
          { icon: <FolderOpen className="w-3.5 h-3.5 sm:w-5 sm:h-5" />, label: 'Total', value: stats.total, color: 'emerald' },
          { icon: <CheckCircle className="w-3.5 h-3.5 sm:w-5 sm:h-5" />, label: 'Active', value: stats.active, color: 'green' },
          { icon: <X className="w-3.5 h-3.5 sm:w-5 sm:h-5" />, label: 'Inactive', value: stats.inactive, color: 'orange' },
          { icon: <Layers className="w-3.5 h-3.5 sm:w-5 sm:h-5" />, label: 'Parent', value: stats.parent, color: 'purple' },
          { icon: <ImageIcon className="w-3.5 h-3.5 sm:w-5 sm:h-5" />, label: 'Images', value: stats.withImages, color: 'pink' }
        ].map((stat, index) => (
          <div 
            key={index}
            className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer group"
          >
            <div className="flex items-center justify-between">
              <div className={`w-6 h-6 sm:w-10 sm:h-10 bg-${stat.color}-100 dark:bg-${stat.color}-900/30 rounded-lg sm:rounded-xl flex items-center justify-center text-${stat.color}-600 dark:text-${stat.color}-400 group-hover:scale-110 transition-all duration-300`}>
                {stat.icon}
              </div>
              <span className={`text-[8px] sm:text-xs font-medium text-${stat.color}-500 animate-pulse`}>
                <TrendingUp className="w-2 h-2 sm:w-3 sm:h-3 inline" />
              </span>
            </div>
            <div className="mt-1 sm:mt-2">
              <p className="text-base sm:text-2xl font-bold text-gray-800 dark:text-white">
                <AnimatedCounter target={stat.value} duration={800 + index * 200} />
              </p>
              <p className="text-[8px] sm:text-xs text-gray-400">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ====== BULK ACTIONS BAR ====== */}
      {isBulkMode && selectedIds.length > 0 && (
        <div className="bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-2xl p-3 sm:p-4 border border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-pulse-once">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-emerald-500 to-orange-500 rounded-full flex items-center justify-center animate-bounce">
              <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
            </div>
            <span className="font-medium text-xs sm:text-sm text-gray-700 dark:text-gray-300">
              {selectedIds.length} selected
            </span>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 flex-wrap w-full sm:w-auto">
            <button 
              onClick={() => handleBulkStatusUpdate('active')}
              className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all text-[10px] sm:text-sm hover:scale-105 duration-200"
            >
              Activate
            </button>
            <button 
              onClick={() => handleBulkStatusUpdate('inactive')}
              className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-all text-[10px] sm:text-sm hover:scale-105 duration-200"
            >
              Deactivate
            </button>
            <button 
              onClick={handleBulkDelete}
              className="px-2.5 sm:px-4 py-1 sm:py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all text-[10px] sm:text-sm hover:scale-105 duration-200"
            >
              Delete
            </button>
            <button 
              onClick={() => { setSelectedIds([]); setIsBulkMode(false); }}
              className="px-2.5 sm:px-4 py-1 sm:py-1.5 border border-gray-200 rounded-lg hover:bg-gray-100 transition-all text-[10px] sm:text-sm hover:scale-105 duration-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* ====== SEARCH & VIEW ====== */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <div className="flex-1 relative group">
          <Search className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 group-hover:text-emerald-500 transition-colors duration-300" />
          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 p-0.5 sm:p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
            >
              <X className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 sm:p-2.5 border border-gray-200 dark:border-gray-700 rounded-xl transition-all duration-300 hover:scale-110 ${
              viewMode === 'grid' 
                ? 'bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/30 dark:to-orange-800/30 border-emerald-300 text-emerald-600 shadow-lg shadow-emerald-100/50' 
                : 'hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <Grid className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 sm:p-2.5 border border-gray-200 dark:border-gray-700 rounded-xl transition-all duration-300 hover:scale-110 ${
              viewMode === 'list' 
                ? 'bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/30 dark:to-orange-800/30 border-emerald-300 text-emerald-600 shadow-lg shadow-emerald-100/50' 
                : 'hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <List className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {/* ====== CATEGORY GRID VIEW ====== */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-3">
          {filteredCategories.length === 0 ? (
            <div className="col-span-full text-center py-12 sm:py-16">
              <div className="text-4xl sm:text-6xl mb-2 sm:mb-4 animate-bounce">🔍</div>
              <p className="text-sm sm:text-lg text-gray-400 font-medium">No categories found</p>
              <p className="text-[10px] sm:text-sm text-gray-400 mt-0.5 sm:mt-1">Try adjusting your search</p>
            </div>
          ) : (
            filteredCategories.map((category, index) => {
              const products = getProductsForCategory(category.name);
              const imageCount = getImageCount(category);
              const isDragOver = dragOverId === category.id;
              const isHovered = hoveredCard === category.id;
              const isActive = category.status === 'active';

              return (
                <div 
                  key={category.id}
                  className={`relative bg-white dark:bg-gray-800 rounded-xl shadow-md border overflow-hidden 
                    hover:shadow-lg transition-all duration-300 
                    ${isDragOver ? 'border-2 border-emerald-400 shadow-emerald-200 dark:shadow-emerald-900/30 scale-105' : 'border-gray-100 dark:border-gray-700'}
                    ${isHovered ? 'scale-[1.02] -translate-y-0.5' : 'hover:-translate-y-1'}
                    ${isActive ? 'border-emerald-100 dark:border-emerald-800/50' : 'border-gray-200 dark:border-gray-700 opacity-60'}
                  `}
                  draggable
                  onDragStart={(e) => handleDragStart(e, category.id)}
                  onDragOver={(e) => handleDragOverCard(e, category.id)}
                  onDragLeave={handleDragLeaveCard}
                  onDrop={(e) => handleDropCard(e, category.id)}
                  onMouseEnter={() => setHoveredCard(category.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Drag Handle */}
                  <div className="absolute top-0.5 sm:top-1.5 left-0.5 sm:left-1.5 z-10 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <GripVertical className="w-2 h-2 sm:w-3 sm:h-3 text-gray-400" />
                  </div>

                  {isBulkMode && (
                    <div className="absolute top-0.5 sm:top-1.5 left-0.5 sm:left-1.5 z-10">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(category.id)}
                        onChange={() => toggleSelect(category.id)}
                        className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 cursor-pointer transition-all duration-200 hover:scale-110"
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  )}

                  {/* Category Icon */}
                  <div className={`w-full h-16 sm:h-20 flex items-center justify-center relative overflow-hidden ${category.gradient || 'bg-gradient-to-br from-emerald-500/10 to-orange-500/5'}`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5"></div>
                    <span className={`text-3xl sm:text-4xl transition-all duration-500 ${isHovered ? 'scale-110 rotate-6' : ''}`}>
                      {category.icon || '📁'}
                    </span>
                    
                    {/* Status Badge */}
                    <div className={`absolute top-0.5 sm:top-1.5 right-0.5 sm:right-1.5 px-1 sm:px-1.5 py-0.5 rounded-full text-[6px] sm:text-[8px] font-medium flex items-center gap-0.5 sm:gap-1 transition-all duration-300 ${
                      isActive 
                        ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/30' 
                        : 'bg-gray-500/90 text-white shadow-lg shadow-gray-500/30'
                    }`}>
                      <span className={`relative flex h-1 w-1 sm:h-1.5 sm:w-1.5 ${isActive ? 'block' : 'hidden'}`}>
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1 w-1 sm:h-1.5 sm:w-1.5 bg-white"></span>
                      </span>
                      {isActive ? 'Active' : 'Inactive'}
                    </div>
                  </div>
                  
                  <div className="p-2 sm:p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-xs sm:text-sm font-semibold text-gray-800 dark:text-white truncate transition-colors duration-300 ${isHovered ? 'text-emerald-600 dark:text-emerald-400' : ''}`}>
                          {category.name}
                        </h3>
                        <div className="flex items-center gap-1 sm:gap-2 mt-0.5 flex-wrap">
                          <p className="text-[8px] sm:text-[10px] text-gray-400 flex items-center gap-0.5">
                            <Package className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                            {products.length}
                          </p>
                          <p className="text-[8px] sm:text-[10px] text-gray-400">#{category.displayOrder || 0}</p>
                          {imageCount > 0 && (
                            <span className="text-[6px] sm:text-[8px] bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 px-0.5 sm:px-1 py-0.5 rounded-full">
                              {imageCount}📷
                            </span>
                          )}
                        </div>
                      </div>
                      {/* Status Toggle */}
                      <StatusToggle 
                        status={category.status} 
                        onToggle={() => handleToggleStatus(category.id)}
                        size="xs"
                      />
                    </div>

                    {category.parentCategory && (
                      <div className="mt-0.5 sm:mt-1 text-[8px] sm:text-[10px] text-gray-400 flex items-center gap-0.5 truncate">
                        <Layers className="w-2 h-2 sm:w-2.5 sm:h-2.5 flex-shrink-0" />
                        <span className="truncate">Parent: <span className="text-emerald-600 dark:text-emerald-400">{category.parentCategory}</span></span>
                      </div>
                    )}

                    {/* Sub Categories */}
                    {category.subCategories && category.subCategories.length > 0 && (
                      <div className="mt-1 sm:mt-1.5">
                        <button 
                          onClick={() => toggleSubCategory(category.id)}
                          className="flex items-center gap-0.5 text-[8px] sm:text-[10px] text-emerald-600 dark:text-emerald-400 hover:underline transition-colors group"
                        >
                          <span className={`transition-transform duration-300 ${expandedCategories[category.id] ? 'rotate-90' : ''}`}>
                            <ChevronRight className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                          </span>
                          {category.subCategories.length}
                          <span className="text-gray-400 text-[6px] sm:text-[8px]">sub</span>
                        </button>
                        
                        {expandedCategories[category.id] && (
                          <div className="mt-0.5 sm:mt-1 space-y-0.5 pl-1.5 sm:pl-2 border-l border-emerald-200 dark:border-emerald-800 max-h-20 sm:max-h-24 overflow-y-auto scrollbar-thin">
                            {category.subCategories.map(sub => (
                              <div key={sub.id} className="flex items-center justify-between py-0.5 hover:bg-gray-50 dark:hover:bg-gray-700/30 rounded px-0.5 sm:px-1 transition-all duration-200 group">
                                <div className="flex items-center gap-0.5 sm:gap-1 min-w-0">
                                  <span className="text-[8px] sm:text-xs">{sub.icon || '📄'}</span>
                                  <span className="text-[8px] sm:text-[10px] text-gray-700 dark:text-gray-300 truncate">{sub.name}</span>
                                </div>
                                <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0">
                                  <span className={`px-0.5 sm:px-1 py-0.5 rounded-full text-[5px] sm:text-[6px] font-medium ${
                                    sub.status === 'active' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400'
                                  }`}>
                                    {sub.status === 'active' ? '✓' : '✕'}
                                  </span>
                                  <button 
                                    onClick={(e) => { e.stopPropagation(); handleUpdateSubStatus(category.id, sub.id, sub.status === 'active' ? 'inactive' : 'active'); }}
                                    className="p-0.5 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-all hover:scale-110 duration-200"
                                  >
                                    <RefreshCw className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-gray-400 hover:text-emerald-600" />
                                  </button>
                                  <button 
                                    onClick={(e) => { e.stopPropagation(); handleDeleteSubCategory(category.id, sub.id); }}
                                    className="p-0.5 hover:bg-red-50 rounded transition-all hover:scale-110 duration-200"
                                  >
                                    <X className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-gray-400 hover:text-red-600" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="mt-1.5 sm:mt-2 pt-1 sm:pt-2 border-t border-gray-100 dark:border-gray-700 flex items-center gap-0.5 flex-wrap">
                      <button 
                        onClick={() => handleReorder(category.id, 'up')}
                        className="p-0.5 sm:p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all hover:scale-110 duration-200"
                        title="Move Up"
                      >
                        <ArrowUp className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gray-400 hover:text-emerald-600" />
                      </button>
                      <button 
                        onClick={() => handleReorder(category.id, 'down')}
                        className="p-0.5 sm:p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all hover:scale-110 duration-200"
                        title="Move Down"
                      >
                        <ArrowDown className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gray-400 hover:text-emerald-600" />
                      </button>
                      <button 
                        onClick={() => openImageManager(category)}
                        className="p-0.5 sm:p-1 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-all hover:scale-110 duration-200"
                        title="Manage Images"
                      >
                        <ImageIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-400 hover:text-blue-600" />
                      </button>
                      <button 
                        onClick={() => {
                          setSubCategoryForm({ ...subCategoryForm, parentId: category.id });
                          setShowSubCategoryModal(true);
                        }}
                        className="p-0.5 sm:p-1 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-lg transition-all hover:scale-110 duration-200"
                        title="Add Sub-Category"
                      >
                        <Plus className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-400 hover:text-emerald-600" />
                      </button>
                      <button 
                        onClick={() => handleEditCategory(category)}
                        className="p-0.5 sm:p-1 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded-lg transition-all hover:scale-110 duration-200"
                        title="Edit Category"
                      >
                        <Edit className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-400 hover:text-emerald-600" />
                      </button>
                      <button 
                        onClick={() => handleDeleteCategory(category.id)}
                        className="p-0.5 sm:p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all hover:scale-110 duration-200"
                        title="Delete Category"
                      >
                        <Trash2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gray-400 hover:text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
   

// ====== CATEGORY LIST VIEW - FIXED FOR MOBILE ======

  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300">
    {/* ====== TABLE VIEW - HIDDEN ON MOBILE ====== */}
    <div className="hidden sm:block overflow-x-auto">
      <table className="w-full ">
        <thead className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700/50 dark:to-gray-800/50 border-b border-gray-100 dark:border-gray-700">
          <tr>
            {isBulkMode && (
              <th className="px-2 sm:px-4 py-2 sm:py-3 text-left w-10 sm:w-12">
                <input
                  type="checkbox"
                  checked={selectedIds.length === filteredCategories.length && filteredCategories.length > 0}
                  onChange={toggleSelectAll}
                  className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 cursor-pointer transition-all duration-200 hover:scale-110"
                />
              </th>
            )}
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
            <th className="hidden sm:table-cell px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Icon</th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Products</th>
            <th className="hidden md:table-cell px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Images</th>
            <th className="hidden md:table-cell px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Sub</th>
            <th className="hidden lg:table-cell px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Parent</th>
            <th className="hidden lg:table-cell px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Order</th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-[8px] sm:text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-right text-[8px] sm:text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredCategories.length === 0 ? (
            <tr>
              <td colSpan={isBulkMode ? 10 : 9} className="px-2 sm:px-4 py-8 sm:py-12 text-center text-gray-400">
                <div className="text-2xl sm:text-4xl mb-1 sm:mb-2">🔍</div>
                <span className="text-xs sm:text-sm">No categories found</span>
              </td>
            </tr>
          ) : (
            filteredCategories.map((category) => {
              const products = getProductsForCategory(category.name);
              const imageCount = getImageCount(category);
              const isActive = category.status === 'active';
              return (
                <tr 
                  key={category.id} 
                  className={`border-b border-gray-50 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all duration-200 ${
                    !isActive ? 'opacity-60' : ''
                  }`}
                >
                  {isBulkMode && (
                    <td className="px-2 sm:px-4 py-1.5 sm:py-3">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(category.id)}
                        onChange={() => toggleSelect(category.id)}
                        className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 cursor-pointer transition-all duration-200 hover:scale-110"
                      />
                    </td>
                  )}
                  <td className="px-2 sm:px-4 py-1.5 sm:py-3">
                    <span className={`font-medium text-[10px] sm:text-sm transition-colors duration-200 ${
                      isActive 
                        ? 'text-gray-800 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400' 
                        : 'text-gray-400 dark:text-gray-500 line-through'
                    }`}>
                      {category.name}
                    </span>
                  </td>
                  <td className="hidden sm:table-cell px-2 sm:px-4 py-1.5 sm:py-3">
                    <span className={`text-lg sm:text-2xl transition-transform duration-300 hover:scale-125 inline-block ${
                      !isActive ? 'opacity-50' : ''
                    }`}>
                      {category.icon || '📁'}
                    </span>
                  </td>
                  <td className="px-2 sm:px-4 py-1.5 sm:py-3 text-[10px] sm:text-sm text-gray-600 dark:text-gray-300">{products.length}</td>
                  <td className="hidden md:table-cell px-2 sm:px-4 py-1.5 sm:py-3">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <ImageIcon className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
                      <span className="text-[10px] sm:text-sm text-gray-600 dark:text-gray-300">{imageCount}</span>
                    </div>
                  </td>
                  <td className="hidden md:table-cell px-2 sm:px-4 py-1.5 sm:py-3 text-[10px] sm:text-sm text-gray-600 dark:text-gray-300">{category.subCategories?.length || 0}</td>
                  <td className="hidden lg:table-cell px-2 sm:px-4 py-1.5 sm:py-3 text-[10px] sm:text-sm text-gray-600 dark:text-gray-300">{category.parentCategory || '-'}</td>
                  <td className="hidden lg:table-cell px-2 sm:px-4 py-1.5 sm:py-3 text-[10px] sm:text-sm text-gray-600 dark:text-gray-300">{category.displayOrder || 0}</td>
                  <td className="px-2 sm:px-4 py-1.5 sm:py-3">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <span className={`px-1 sm:px-2 py-0.5 rounded-full text-[7px] sm:text-[10px] font-medium transition-all duration-300 ${
                        isActive 
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 animate-pulse' 
                          : 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400'
                      }`}>
                        {category.status}
                      </span>
                      <StatusToggle 
                        status={category.status} 
                        onToggle={() => handleToggleStatus(category.id)}
                        size="xs"
                      />
                    </div>
                  </td>
                  <td className="px-1 sm:px-4 py-1.5 sm:py-3 text-right">
                    <div className="flex items-center justify-end gap-0.5 flex-wrap">
                      <button 
                        onClick={() => openImageManager(category)}
                        className="p-0.5 sm:p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all hover:scale-110 duration-200"
                        title="Manage Images"
                      >
                        <ImageIcon className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-blue-400 hover:text-blue-600" />
                      </button>
                      <button 
                        onClick={() => handleEditCategory(category)} 
                        className="p-0.5 sm:p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all hover:scale-110 duration-200"
                        title="Edit Category"
                      >
                        <Edit className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-gray-400 hover:text-emerald-600" />
                      </button>
                      <button 
                        onClick={() => {
                          setSubCategoryForm({ ...subCategoryForm, parentId: category.id });
                          setShowSubCategoryModal(true);
                        }}
                        className="p-0.5 sm:p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all hover:scale-110 duration-200"
                        title="Add Sub-Category"
                      >
                        <Plus className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-gray-400 hover:text-emerald-600" />
                      </button>
                      <button 
                        onClick={() => handleDeleteCategory(category.id)} 
                        className="p-0.5 sm:p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all hover:scale-110 duration-200"
                        title="Delete Category"
                      >
                        <Trash2 className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-gray-400 hover:text-red-600" />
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

    {/* ====== MOBILE CARD VIEW - SHOWN ONLY ON MOBILE ====== */}
    <div className="sm:hidden divide-y divide-gray-100 dark:divide-gray-700">
      {filteredCategories.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <div className="text-2xl mb-1">🔍</div>
          <span className="text-xs">No categories found</span>
        </div>
      ) : (
        filteredCategories.map((category) => {
          const products = getProductsForCategory(category.name);
          const imageCount = getImageCount(category);
          const isActive = category.status === 'active';
          return (
            <div key={category.id} className={`p-3 ${!isActive ? 'opacity-60' : ''}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  {isBulkMode && (
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(category.id)}
                      onChange={() => toggleSelect(category.id)}
                      className="w-3.5 h-3.5 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 cursor-pointer flex-shrink-0"
                    />
                  )}
                  <span className="text-xl flex-shrink-0">{category.icon || '📁'}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <span className={`font-medium text-xs ${isActive ? 'text-gray-800 dark:text-white' : 'text-gray-400 dark:text-gray-500 line-through'}`}>
                        {category.name}
                      </span>
                      <span className={`text-[8px] px-1 py-0.5 rounded-full ${
                        isActive 
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' 
                          : 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400'
                      }`}>
                        {category.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[8px] text-gray-400 mt-0.5">
                      <span>📦 {products.length}</span>
                      {imageCount > 0 && <span>📷 {imageCount}</span>}
                      {category.subCategories?.length > 0 && <span>📂 {category.subCategories.length}</span>}
                      {category.parentCategory && <span>🔗 {category.parentCategory}</span>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 flex-shrink-0">
                  <StatusToggle 
                    status={category.status} 
                    onToggle={() => handleToggleStatus(category.id)}
                    size="xs"
                  />
                  <button 
                    onClick={() => openImageManager(category)}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
                  >
                    <ImageIcon className="w-3 h-3 text-blue-400" />
                  </button>
                  <button 
                    onClick={() => handleEditCategory(category)} 
                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
                  >
                    <Edit className="w-3 h-3 text-gray-400" />
                  </button>
                  <button 
                    onClick={() => handleDeleteCategory(category.id)} 
                    className="p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                  >
                    <Trash2 className="w-3 h-3 text-gray-400" />
                  </button>
                </div>
              </div>
              
              {/* Sub Categories on Mobile */}
              {category.subCategories && category.subCategories.length > 0 && (
                <div className="mt-1.5 ml-7">
                  <button 
                    onClick={() => toggleSubCategory(category.id)}
                    className="flex items-center gap-0.5 text-[8px] text-emerald-600 dark:text-emerald-400"
                  >
                    <span className={`transition-transform duration-300 ${expandedCategories[category.id] ? 'rotate-90' : ''}`}>
                      <ChevronRight className="w-2 h-2" />
                    </span>
                    {category.subCategories.length} sub-categories
                  </button>
                  {expandedCategories[category.id] && (
                    <div className="mt-1 space-y-0.5 pl-2 border-l border-emerald-200 dark:border-emerald-800">
                      {category.subCategories.map(sub => (
                        <div key={sub.id} className="flex items-center justify-between text-[8px]">
                          <span>{sub.icon} {sub.name}</span>
                          <div className="flex items-center gap-0.5">
                            <span className={`px-1 py-0.5 rounded-full text-[6px] ${
                              sub.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
                            }`}>
                              {sub.status}
                            </span>
                            <button 
                              onClick={() => handleDeleteSubCategory(category.id, sub.id)}
                              className="p-0.5 hover:bg-red-50 rounded"
                            >
                              <X className="w-2 h-2 text-gray-400" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  </div>
)}

      {/* ====== FOOTER ====== */}
      {filteredCategories.length > 0 && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-[10px] sm:text-sm text-gray-400 border-t border-gray-100 dark:border-gray-700 pt-3 sm:pt-4">
          <div className="flex items-center gap-1 sm:gap-2">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" />
            Showing <span className="text-emerald-600 font-semibold">{filteredCategories.length}</span> of <span className="text-emerald-600 font-semibold">{categories.length}</span> categories
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <span className="flex items-center gap-0.5 sm:gap-1">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              Active: {categories.filter(c => c.status === 'active').length}
            </span>
            <span className="flex items-center gap-0.5 sm:gap-1">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-orange-400 rounded-full"></span>
              Inactive: {categories.filter(c => c.status === 'inactive').length}
            </span>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* ====== MODALS - MOBILE RESPONSIVE ====== */}
      {/* ============================================================ */}

      {/* ADD CATEGORY MODAL - FIXED FOR MOBILE */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 animate-fadeIn mt-25 sm:mt-20 md:mt-20 lg:mt-30">
          <div className="bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[90%] sm:max-w-lg max-h-[90vh] sm:max-h-[80vh] lg:max-h-[75vh] flex flex-col overflow-hidden animate-scaleIn">
            <div className="flex items-center justify-between p-3 sm:p-6 pb-2 sm:pb-4 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-xl font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-7 h-7 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white">
                  <Plus className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                </div>
                Add Category
              </h3>
              <button onClick={() => { setShowAddModal(false); resetForm(); }} className="p-1 sm:p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all hover:rotate-90 duration-300">
                <X className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-300" />
              </button>
            </div>
            <div className="p-3 sm:p-6 overflow-y-auto flex-1">
              <div className="space-y-2 sm:space-y-4">
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={categoryForm.name}
                    onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                    placeholder="Enter category name"
                  />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Icon (emoji)</label>
                  <input
                    type="text"
                    value={categoryForm.icon}
                    onChange={(e) => setCategoryForm({ ...categoryForm, icon: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                    placeholder="📁"
                    maxLength="2"
                  />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Parent Category</label>
                  <select
                    value={categoryForm.parentCategory}
                    onChange={(e) => setCategoryForm({ ...categoryForm, parentCategory: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                  >
                    {parentCategories.map(p => (
                      <option key={p.id || 'none'} value={p.id}>
                        {p.name || 'None (Top Level)'}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Order</label>
                  <input
                    type="number"
                    value={categoryForm.displayOrder}
                    onChange={(e) => setCategoryForm({ ...categoryForm, displayOrder: Number(e.target.value) })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                    placeholder="0"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Description</label>
                  <textarea
                    value={categoryForm.description}
                    onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300 resize-none"
                    rows="1 sm:rows-2"
                    placeholder="Category description..."
                  />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">SEO Title</label>
                  <input
                    type="text"
                    value={categoryForm.seoTitle}
                    onChange={(e) => setCategoryForm({ ...categoryForm, seoTitle: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                    placeholder="SEO Title"
                  />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Status</label>
                  <select
                    value={categoryForm.status}
                    onChange={(e) => setCategoryForm({ ...categoryForm, status: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex gap-1.5 sm:gap-3 p-3 sm:p-6 pt-2 sm:pt-4 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button
                onClick={() => { setShowAddModal(false); resetForm(); }}
                className="flex-1 py-1.5 sm:py-2.5 text-[10px] sm:text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all hover:scale-105 duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCategory}
                className="flex-1 py-1.5 sm:py-2.5 text-[10px] sm:text-sm bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-xl font-medium hover:from-emerald-700 hover:to-orange-600 transition-all hover:scale-105 duration-200 shadow-lg shadow-emerald-500/25"
                disabled={isAnimating}
              >
                {isAnimating ? (
                  <Loader className="w-3.5 h-3.5 sm:w-5 sm:h-5 animate-spin mx-auto" />
                ) : (
                  'Add Category'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT CATEGORY MODAL - FIXED FOR MOBILE */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 animate-fadeIn mt-30 sm:mt-20 md:mt-20 lg:mt-30">
          <div className="bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[90%] sm:max-w-lg max-h-[90vh] sm:max-h-[80vh] lg:max-h-[75vh] flex flex-col overflow-hidden animate-scaleIn">
            <div className="flex items-center justify-between p-3 sm:p-6 pb-2 sm:pb-4 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-xl font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-7 h-7 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg sm:rounded-xl flex items-center justify-center text-white">
                  <Edit className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                </div>
                Edit Category
              </h3>
              <button onClick={() => { setShowEditModal(false); resetForm(); }} className="p-1 sm:p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all hover:rotate-90 duration-300">
                <X className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-300" />
              </button>
            </div>
            <div className="p-3 sm:p-6 overflow-y-auto flex-1">
              <div className="space-y-2 sm:space-y-4">
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={categoryForm.name}
                    onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Icon (emoji)</label>
                  <input
                    type="text"
                    value={categoryForm.icon}
                    onChange={(e) => setCategoryForm({ ...categoryForm, icon: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                    maxLength="2"
                  />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Parent Category</label>
                  <select
                    value={categoryForm.parentCategory}
                    onChange={(e) => setCategoryForm({ ...categoryForm, parentCategory: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                  >
                    {parentCategories.map(p => (
                      <option key={p.id || 'none'} value={p.id}>
                        {p.name || 'None (Top Level)'}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Order</label>
                  <input
                    type="number"
                    value={categoryForm.displayOrder}
                    onChange={(e) => setCategoryForm({ ...categoryForm, displayOrder: Number(e.target.value) })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Description</label>
                  <textarea
                    value={categoryForm.description}
                    onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300 resize-none"
                    rows="1 sm:rows-2"
                  />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">SEO Title</label>
                  <input
                    type="text"
                    value={categoryForm.seoTitle}
                    onChange={(e) => setCategoryForm({ ...categoryForm, seoTitle: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Status</label>
                  <select
                    value={categoryForm.status}
                    onChange={(e) => setCategoryForm({ ...categoryForm, status: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex gap-1.5 sm:gap-3 p-3 sm:p-6 pt-2 sm:pt-4 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button
                onClick={() => { setShowEditModal(false); resetForm(); }}
                className="flex-1 py-1.5 sm:py-2.5 text-[10px] sm:text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all hover:scale-105 duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateCategory}
                className="flex-1 py-1.5 sm:py-2.5 text-[10px] sm:text-sm bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-medium hover:from-orange-600 hover:to-orange-700 transition-all hover:scale-105 duration-200 shadow-lg shadow-orange-500/25"
                disabled={isAnimating}
              >
                {isAnimating ? (
                  <Loader className="w-3.5 h-3.5 sm:w-5 sm:h-5 animate-spin mx-auto" />
                ) : (
                  'Update'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* IMAGE MANAGER MODAL - FIXED FOR MOBILE */}
      {showImageManager && selectedCategory && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 animate-fadeIn mt-30 sm:mt-20 md:mt-20 lg:mt-25">
          <div className="bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[90%] sm:max-w-2xl max-h-[70vh]  sm:max-h-[80vh] lg:max-h-[75vh] flex flex-col overflow-hidden animate-scaleIn">
            <div className="flex items-center justify-between p-3 sm:p-6 pb-2 sm:pb-4 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-xl font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-7 h-7 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white">
                  <ImageIcon className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                </div>
                Images
              </h3>
              <button onClick={() => { setShowImageManager(false); }} className="p-1 sm:p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all hover:rotate-90 duration-300">
                <X className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-300" />
              </button>
            </div>
            <div className="p-3 sm:p-6 overflow-y-auto flex-1">
              <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-2 sm:p-3 mb-3 sm:mb-4 border border-emerald-200 dark:border-emerald-800">
                <p className="text-[10px] sm:text-sm text-emerald-700 dark:text-emerald-300 flex items-center gap-1 sm:gap-2">
                  <ImageIcon className="w-3 h-3 sm:w-4 sm:h-4" />
                  Images stored in database
                </p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-3 sm:p-4 mb-3 sm:mb-6">
                <h4 className="text-[10px] sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 sm:mb-3 flex items-center gap-1 sm:gap-2">
                  <Upload className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600" />
                  Add New Image
                </h4>
                <div className="flex gap-1 sm:gap-2 mb-2 sm:mb-4">
                  <button
                    onClick={() => setImageManager({ ...imageManager, uploadMethod: 'url', newImageFile: null, newImagePreview: null })}
                    className={`flex-1 px-2 sm:px-4 py-1 sm:py-2 rounded-xl text-[8px] sm:text-sm font-medium transition-all duration-300 ${
                      imageManager.uploadMethod === 'url'
                        ? 'bg-gradient-to-r from-emerald-600 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-600'
                    }`}
                  >
                    <Link className="w-2.5 h-2.5 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-1" />
                    URL
                  </button>
                  <button
                    onClick={() => setImageManager({ ...imageManager, uploadMethod: 'file', newImageUrl: '' })}
                    className={`flex-1 px-2 sm:px-4 py-1 sm:py-2 rounded-xl text-[8px] sm:text-sm font-medium transition-all duration-300 ${
                      imageManager.uploadMethod === 'file'
                        ? 'bg-gradient-to-r from-emerald-600 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-600'
                    }`}
                  >
                    <FileImage className="w-2.5 h-2.5 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-1" />
                    File
                  </button>
                </div>
                {imageManager.uploadMethod === 'url' ? (
                  <div className="space-y-2 sm:space-y-3">
                    <div>
                      <label className="block text-[8px] sm:text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5 sm:mb-1">Image URL <span className="text-red-500">*</span></label>
                      <input
                        type="text"
                        value={imageManager.newImageUrl}
                        onChange={(e) => setImageManager({ ...imageManager, newImageUrl: e.target.value })}
                        className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                    <div>
                      <label className="block text-[8px] sm:text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5 sm:mb-1">Alt Text</label>
                      <input
                        type="text"
                        value={imageManager.newImageAlt}
                        onChange={(e) => setImageManager({ ...imageManager, newImageAlt: e.target.value })}
                        className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                        placeholder="Descriptive alt text"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 sm:space-y-3">
                    <div
                      className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-4 sm:p-8 text-center hover:border-emerald-500 transition-all duration-300 cursor-pointer"
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      {imageManager.newImagePreview ? (
                        <div className="relative">
                          <img 
                            src={imageManager.newImagePreview} 
                            alt="Preview"
                            className="max-h-32 sm:max-h-48 mx-auto rounded-lg object-contain"
                          />
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              clearImageSelection();
                            }}
                            className="absolute top-1 right-1 sm:top-2 sm:right-2 p-0.5 sm:p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all"
                          >
                            <X className="w-3 h-3 sm:w-4 sm:h-4" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <CloudUpload className="w-8 h-8 sm:w-12 sm:h-12 text-gray-400 dark:text-gray-500 mx-auto mb-1 sm:mb-3 animate-bounce" />
                          <p className="text-[10px] sm:text-sm text-gray-600 dark:text-gray-400">
                            Drag & drop or click to browse
                          </p>
                          <p className="text-[8px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">
                            JPG, PNG, GIF, SVG (Max 5MB)
                          </p>
                        </>
                      )}
                    </div>
                    <div>
                      <label className="block text-[8px] sm:text-xs font-medium text-gray-600 dark:text-gray-400 mb-0.5 sm:mb-1">Alt Text</label>
                      <input
                        type="text"
                        value={imageManager.newImageAlt}
                        onChange={(e) => setImageManager({ ...imageManager, newImageAlt: e.target.value })}
                        className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                        placeholder="Descriptive alt text"
                      />
                    </div>
                  </div>
                )}
                <button
                  onClick={handleAddImage}
                  className="w-full mt-2 sm:mt-4 py-1.5 sm:py-2.5 text-[10px] sm:text-sm bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-xl font-medium hover:from-emerald-700 hover:to-orange-600 transition-all hover:scale-105 duration-200 shadow-lg shadow-emerald-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!imageManager.newImageUrl && !imageManager.newImageFile}
                >
                  <Plus className="w-2.5 h-2.5 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-2" />
                  Add Image
                </button>
              </div>
              {imageManager.images.length === 0 ? (
                <div className="text-center py-4 sm:py-8">
                  <ImageIcon className="w-8 h-8 sm:w-12 sm:h-12 text-gray-300 dark:text-gray-600 mx-auto mb-1 sm:mb-2 animate-pulse" />
                  <p className="text-[10px] sm:text-sm text-gray-400">No images stored</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">
                    {imageManager.images.map((image) => (
                      <div key={image.id} className="relative group bg-gray-50 dark:bg-gray-700/30 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
                        <div className="aspect-square relative">
                          <img 
                            src={image.url} 
                            alt={image.alt || 'Category image'}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            onError={(e) => {
                              e.target.src = `https://via.placeholder.com/200/10B981/ffffff?text=Error`;
                            }}
                          />
                          {image.isPrimary && (
                            <div className="absolute top-1 left-1 sm:top-2 sm:left-2 bg-gradient-to-r from-emerald-500 to-orange-500 text-white text-[6px] sm:text-[10px] px-1 sm:px-2 py-0.5 rounded-full font-medium shadow-lg">
                              Primary
                            </div>
                          )}
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-1 sm:gap-2">
                            {!image.isPrimary && (
                              <button
                                onClick={() => handleSetPrimaryImage(image.id)}
                                className="p-1 sm:p-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-all hover:scale-110 duration-200"
                              >
                                <CheckCircle className="w-2.5 h-2.5 sm:w-4 sm:h-4" />
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteImage(image.id)}
                              className="p-1 sm:p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all hover:scale-110 duration-200"
                            >
                              <Trash2 className="w-2.5 h-2.5 sm:w-4 sm:h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="p-1 sm:p-2">
                          <p className="text-[8px] sm:text-xs text-gray-600 dark:text-gray-400 truncate">{image.alt || 'No alt text'}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 sm:mt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-t border-gray-100 dark:border-gray-700 pt-3 sm:pt-4">
                    <span className="text-[10px] sm:text-sm text-gray-600 dark:text-gray-300">
                      Total: <strong>{imageManager.images.length}</strong> images
                    </span>
                    <button
                      onClick={handleDeleteAllImages}
                      className="px-2.5 sm:px-4 py-1 sm:py-2 bg-red-500/10 text-red-600 rounded-xl hover:bg-red-500/20 transition-all text-[10px] sm:text-sm font-medium hover:scale-105 duration-200"
                    >
                      <Trash2 className="w-2.5 h-2.5 sm:w-4 sm:h-4 inline mr-0.5 sm:mr-1" />
                      Delete All
                    </button>
                  </div>
                </>
              )}
            </div>
            <div className="flex gap-1.5 sm:gap-3 p-3 sm:p-6 pt-2 sm:pt-4 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button
                onClick={() => { setShowImageManager(false); }}
                className="flex-1 py-1.5 sm:py-2.5 text-[10px] sm:text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all hover:scale-105 duration-200"
              >
                Close
              </button>
              <button
                onClick={() => { 
                  setShowImageManager(false);
                  loadCategories();
                  showToast('✅ Images updated successfully!', 'success');
                }}
                className="flex-1 py-1.5 sm:py-2.5 text-[10px] sm:text-sm bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-xl font-medium hover:from-emerald-700 hover:to-orange-600 transition-all hover:scale-105 duration-200 shadow-lg shadow-emerald-500/25"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB CATEGORY MODAL - FIXED FOR MOBILE */}
      {showSubCategoryModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 animate-fadeIn">
          <div className="bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[95%] sm:max-w-md max-h-[90vh] sm:max-h-[85vh] flex flex-col overflow-hidden animate-scaleIn">
            <div className="flex items-center justify-between p-3 sm:p-6 pb-2 sm:pb-4 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
              <h3 className="text-sm sm:text-xl font-bold text-gray-800 dark:text-white flex items-center gap-1.5 sm:gap-2">
                <div className="w-7 h-7 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white">
                  <Plus className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                </div>
                Add Sub-Category
              </h3>
              <button onClick={() => { setShowSubCategoryModal(false); resetSubForm(); }} className="p-1 sm:p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all hover:rotate-90 duration-300">
                <X className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-300" />
              </button>
            </div>
            <div className="p-3 sm:p-6 overflow-y-auto flex-1">
              <div className="space-y-2 sm:space-y-4">
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Parent Category</label>
                  <select
                    value={subCategoryForm.parentId}
                    onChange={(e) => setSubCategoryForm({ ...subCategoryForm, parentId: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                  >
                    <option value="">Select Parent</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={subCategoryForm.name}
                    onChange={(e) => setSubCategoryForm({ ...subCategoryForm, name: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                    placeholder="Enter sub-category name"
                  />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Icon (emoji)</label>
                  <input
                    type="text"
                    value={subCategoryForm.icon}
                    onChange={(e) => setSubCategoryForm({ ...subCategoryForm, icon: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                    placeholder="📄"
                    maxLength="2"
                  />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-0.5 sm:mb-1">Status</label>
                  <select
                    value={subCategoryForm.status}
                    onChange={(e) => setSubCategoryForm({ ...subCategoryForm, status: e.target.value })}
                    className="w-full px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white transition-all duration-300"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex gap-1.5 sm:gap-3 p-3 sm:p-6 pt-2 sm:pt-4 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button
                onClick={() => { setShowSubCategoryModal(false); resetSubForm(); }}
                className="flex-1 py-1.5 sm:py-2.5 text-[10px] sm:text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all hover:scale-105 duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleAddSubCategory}
                className="flex-1 py-1.5 sm:py-2.5 text-[10px] sm:text-sm bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-xl font-medium hover:from-emerald-700 hover:to-orange-600 transition-all hover:scale-105 duration-200 shadow-lg shadow-emerald-500/25"
              >
                Add
              </button>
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
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes pulse-once {
          0% { transform: scale(1); }
          50% { transform: scale(1.02); }
          100% { transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.4s ease-out;
        }
        .animate-slideInRight {
          animation: slideInRight 0.4s ease-out;
        }
        .animate-pulse-once {
          animation: pulse-once 0.5s ease-out;
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 3px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 20px;
        }
        .dark .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #374151;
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

export default CategoryManagement;