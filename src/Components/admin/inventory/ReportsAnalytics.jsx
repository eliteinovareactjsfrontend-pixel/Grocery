// src/Components/admin/inventory/ReportsAnalytics.jsx

import React, { useState, useEffect } from 'react';
import {
  BarChart3, TrendingUp, TrendingDown, DollarSign,
  Package, Users, ShoppingBag, Truck, Clock,
  CheckCircle, X, Download, Printer, Filter,
  Calendar, ChevronDown, ChevronRight, ArrowUp,
  ArrowDown, Loader, AlertCircle, Info, Eye,
  Sparkles, Zap, Star, Crown, Gift, Layers,
  Tag, Percent, Shield, UserCog, Settings,
  Moon, Sun, Bell, Mail, Phone, MapPin,
  FileText, PieChart, LineChart, Activity,
  Award, Medal, ThumbsUp, MessageCircle,
  Building, User, CreditCard, Wallet,
  RefreshCw, Search, Grid, List, Plus,
  Edit, Trash2, Save, Copy, Printer as PrinterIcon,
  Maximize2, Minimize2, ExternalLink, Share2,
  Globe, Zap as ZapIcon, Rocket, Trophy,
  Flame, Target, Compass, Navigation,
  UserPlus, BarChart, TrendingUp as TrendingUpIcon,
  PieChart as PieChartIcon, LineChart as LineChartIcon,
  ChevronLeft, FileCheck, FileSpreadsheet, FileImage,
  File, FileDown, ArrowLeft, Home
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
    <div className="fixed top-20 right-2 sm:right-4 z-[100] max-w-[90%] sm:max-w-sm w-full animate-slideInRight mt-15">
      <div className={`${colors[type]} text-white rounded-2xl shadow-2xl p-3 sm:p-4 flex items-center gap-2 sm:gap-3 backdrop-blur-sm bg-opacity-95`}>
        <div className="flex-shrink-0">{icons[type]}</div>
        <p className="text-xs sm:text-sm font-medium flex-1">{message}</p>
        <button onClick={onClose} className="hover:bg-white/20 rounded-xl p-1 transition-all">
          <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>
    </div>
  );
};

// ====== STATUS BADGE ======
const StatusBadge = ({ status }) => {
  const styles = {
    completed: 'bg-gradient-to-r from-emerald-400 to-emerald-500 text-white shadow-lg shadow-emerald-500/30',
    pending: 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-lg shadow-yellow-500/30',
    failed: 'bg-gradient-to-r from-red-400 to-red-500 text-white shadow-lg shadow-red-500/30',
    active: 'bg-gradient-to-r from-emerald-400 to-emerald-500 text-white shadow-lg shadow-emerald-500/30',
    inactive: 'bg-gradient-to-r from-gray-400 to-gray-500 text-white shadow-lg shadow-gray-500/30',
    critical: 'bg-gradient-to-r from-red-400 to-red-500 text-white shadow-lg shadow-red-500/30',
    warning: 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-lg shadow-yellow-500/30',
    good: 'bg-gradient-to-r from-emerald-400 to-emerald-500 text-white shadow-lg shadow-emerald-500/30',
    low: 'bg-gradient-to-r from-orange-400 to-orange-500 text-white shadow-lg shadow-orange-500/30',
    high: 'bg-gradient-to-r from-emerald-400 to-emerald-500 text-white shadow-lg shadow-emerald-500/30'
  };

  return (
    <span className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[8px] sm:text-[10px] font-medium ${styles[status] || styles.active}`}>
      {status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')}
    </span>
  );
};

// ====== STAT CARD ======
const StatCard = ({ icon, label, value, color, subtitle, trend, onClick, delay = 0 }) => {
  const colorClasses = {
    emerald: 'from-emerald-500/20 to-emerald-600/5 border-emerald-200/50',
    blue: 'from-blue-500/20 to-blue-600/5 border-blue-200/50',
    orange: 'from-orange-500/20 to-orange-600/5 border-orange-200/50',
    purple: 'from-purple-500/20 to-purple-600/5 border-purple-200/50',
    red: 'from-red-500/20 to-red-600/5 border-red-200/50',
    yellow: 'from-yellow-500/20 to-yellow-600/5 border-yellow-200/50',
    green: 'from-green-500/20 to-green-600/5 border-green-200/50',
    pink: 'from-pink-500/20 to-pink-600/5 border-pink-200/50',
    cyan: 'from-cyan-500/20 to-cyan-600/5 border-cyan-200/50',
    indigo: 'from-indigo-500/20 to-indigo-600/5 border-indigo-200/50'
  };

  const iconColors = {
    emerald: 'text-emerald-600 dark:text-emerald-400',
    blue: 'text-blue-600 dark:text-blue-400',
    orange: 'text-orange-600 dark:text-orange-400',
    purple: 'text-purple-600 dark:text-purple-400',
    red: 'text-red-600 dark:text-red-400',
    yellow: 'text-yellow-600 dark:text-yellow-400',
    green: 'text-green-600 dark:text-green-400',
    pink: 'text-pink-600 dark:text-pink-400',
    cyan: 'text-cyan-600 dark:text-cyan-400',
    indigo: 'text-indigo-600 dark:text-indigo-400'
  };

  const bgColors = {
    emerald: 'bg-emerald-100 dark:bg-emerald-900/30',
    blue: 'bg-blue-100 dark:bg-blue-900/30',
    orange: 'bg-orange-100 dark:bg-orange-900/30',
    purple: 'bg-purple-100 dark:bg-purple-900/30',
    red: 'bg-red-100 dark:bg-red-900/30',
    yellow: 'bg-yellow-100 dark:bg-yellow-900/30',
    green: 'bg-green-100 dark:bg-green-900/30',
    pink: 'bg-pink-100 dark:bg-pink-900/30',
    cyan: 'bg-cyan-100 dark:bg-cyan-900/30',
    indigo: 'bg-indigo-100 dark:bg-indigo-900/30'
  };

  return (
    <div 
      onClick={onClick}
      className={`bg-gradient-to-br ${colorClasses[color]} rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-lg border backdrop-blur-sm hover:shadow-xl hover:scale-105 transition-all duration-300 group relative overflow-hidden cursor-pointer animate-slideUp`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="absolute top-0 right-0 w-20 sm:w-32 bg-gradient-to-br from-white/10 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-16 sm:w-20 bg-gradient-to-tr from-white/5 to-transparent rounded-full translate-y-10 -translate-x-10"></div>
      <div className="flex items-center justify-between relative">
        <div className={`w-8 h-8 sm:w-12 sm:h-12 ${bgColors[color]} rounded-xl sm:rounded-2xl flex items-center justify-center ${iconColors[color]} group-hover:scale-110 transition-all duration-300 shadow-lg`}>
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-[8px] sm:text-[10px] font-medium animate-pulse ${
            trend > 0 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
            'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
          }`}>
            {trend > 0 ? <ArrowUp className="w-2 h-2 sm:w-3 sm:h-3" /> : <ArrowDown className="w-2 h-2 sm:w-3 sm:h-3" />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div className="mt-1.5 sm:mt-3 relative">
        <p className="text-base sm:text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
        <p className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">{label}</p>
        {subtitle && <p className="text-[8px] sm:text-[10px] text-gray-400 mt-0.5 sm:mt-1">{subtitle}</p>}
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent group-hover:via-emerald-500/50 transition-all duration-300"></div>
    </div>
  );
};

// ====== BAR CHART COMPONENT ======
const BarChartComponent = ({ data, title, xKey, yKey, color = '#10B981', onExport, onPrint }) => {
  const maxValue = Math.max(...data.map(d => d[yKey] || 0), 1);
  const padding = 15;
  const chartHeight = 160;
  const chartWidth = 45;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-2xl transition-all duration-300 animate-scaleIn">
      <div className="p-3 sm:p-5 border-b border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0 bg-gradient-to-r from-emerald-50/30 to-orange-50/30 dark:from-emerald-900/10 dark:to-orange-900/10">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-7 h-7 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/25 animate-bounce-subtle">
            <BarChart3 className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white text-xs sm:text-sm">{title}</h3>
            <p className="text-[8px] sm:text-xs text-gray-400 dark:text-gray-500">Bar chart showing performance</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
          <button onClick={onExport} className="flex-1 sm:flex-none px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs bg-gradient-to-r from-emerald-500 to-orange-500 text-white rounded-lg hover:from-emerald-600 hover:to-orange-600 transition-all flex items-center gap-0.5 sm:gap-1 shadow-lg shadow-emerald-500/25 hover:scale-105 duration-300 justify-center">
            <Download className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> <span className="hidden sm:inline">Export</span>
          </button>
          <button onClick={onPrint} className="flex-1 sm:flex-none px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all flex items-center gap-0.5 sm:gap-1 hover:scale-105 duration-300 justify-center">
            <PrinterIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> <span className="hidden sm:inline">Print</span>
          </button>
        </div>
      </div>
      <div className="p-3 sm:p-5">
        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${data.length * (chartWidth + 8) + padding * 2} ${chartHeight + padding * 2}`} className="w-full">
            {data.map((item, index) => {
              const barHeight = ((item[yKey] || 0) / maxValue) * (chartHeight - padding * 2);
              const x = padding + index * (chartWidth + 8);
              const y = chartHeight - padding - barHeight;

              return (
                <g key={index}>
                  <rect
                    x={x}
                    y={y}
                    width={chartWidth}
                    height={barHeight}
                    fill={color}
                    rx="3"
                    className="hover:opacity-80 transition-opacity cursor-pointer"
                    onClick={() => onExport && onExport('detail')}
                  />
                  <text
                    x={x + chartWidth / 2}
                    y={chartHeight - padding + 12}
                    textAnchor="middle"
                    className="text-[5px] sm:text-[6px] fill-gray-400"
                  >
                    {item[xKey]}
                  </text>
                  <text
                    x={x + chartWidth / 2}
                    y={y - 4}
                    textAnchor="middle"
                    className="text-[6px] sm:text-[8px] font-semibold fill-gray-700 dark:fill-gray-300"
                  >
                    {item[yKey]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="mt-3 sm:mt-5 flex justify-between text-[8px] sm:text-xs text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-3 sm:pt-4">
          <span>Total: {data.reduce((s, d) => s + (d[yKey] || 0), 0).toLocaleString()}</span>
          <span>Peak: {maxValue.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

// ====== LINE CHART COMPONENT ======
const LineChartComponent = ({ data, title, xKey, yKey, color = '#10B981', onExport, onPrint }) => {
  const maxValue = Math.max(...data.map(d => d[yKey] || 0), 1);
  const padding = 15;
  const chartHeight = 160;
  const chartWidth = 60;

  const points = data.map((item, index) => ({
    x: padding + index * (chartWidth + 8) + chartWidth / 2,
    y: padding + (1 - (item[yKey] || 0) / maxValue) * (chartHeight - padding * 2)
  }));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-2xl transition-all duration-300 animate-scaleIn">
      <div className="p-3 sm:p-5 border-b border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0 bg-gradient-to-r from-emerald-50/30 to-orange-50/30 dark:from-emerald-900/10 dark:to-orange-900/10">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-7 h-7 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/25 animate-bounce-subtle">
            <LineChartIcon className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white text-xs sm:text-sm">{title}</h3>
            <p className="text-[8px] sm:text-xs text-gray-400 dark:text-gray-500">Trend analysis over time</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
          <button onClick={onExport} className="flex-1 sm:flex-none px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs bg-gradient-to-r from-emerald-500 to-orange-500 text-white rounded-lg hover:from-emerald-600 hover:to-orange-600 transition-all flex items-center gap-0.5 sm:gap-1 shadow-lg shadow-emerald-500/25 hover:scale-105 duration-300 justify-center">
            <Download className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> <span className="hidden sm:inline">Export</span>
          </button>
          <button onClick={onPrint} className="flex-1 sm:flex-none px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all flex items-center gap-0.5 sm:gap-1 hover:scale-105 duration-300 justify-center">
            <PrinterIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> <span className="hidden sm:inline">Print</span>
          </button>
        </div>
      </div>
      <div className="p-3 sm:p-5">
        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${data.length * (chartWidth + 8) + padding * 2} ${chartHeight + padding * 2}`} className="w-full">
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
              const y = padding + (1 - ratio) * (chartHeight - padding * 2);
              return (
                <g key={index}>
                  <line x1={padding} y1={y} x2={data.length * (chartWidth + 8)} y2={y} stroke="#E5E7EB" strokeWidth="0.5" className="dark:stroke-gray-700" />
                  <text x={padding - 4} y={y + 2} textAnchor="end" className="text-[5px] sm:text-[6px] fill-gray-400">
                    {Math.round(maxValue * ratio)}
                  </text>
                </g>
              );
            })}
            <polyline points={points.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            {points.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="3" fill={color} className="cursor-pointer hover:r-4 transition-all" onClick={() => onExport && onExport('detail')} />
            ))}
            {data.map((item, index) => {
              const x = padding + index * (chartWidth + 8) + chartWidth / 2;
              return (
                <text key={index} x={x} y={chartHeight - padding + 12} textAnchor="middle" className="text-[5px] sm:text-[6px] fill-gray-400">
                  {item[xKey]}
                </text>
              );
            })}
          </svg>
        </div>
        <div className="mt-3 sm:mt-5 flex justify-between text-[8px] sm:text-xs text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-3 sm:pt-4">
          <span>Change: {data.length > 0 ? (((data[data.length - 1][yKey] - data[0][yKey]) / (data[0][yKey] || 1)) * 100).toFixed(1) : 0}%</span>
          <span>Total: {data.reduce((s, d) => s + (d[yKey] || 0), 0).toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

// ====== PIE/DOUGHNUT CHART COMPONENT ======
const PieChartComponent = ({ data, title, labelKey, valueKey, colors = ['#10B981', '#F59E0B', '#3B82F6', '#8B5CF6', '#EF4444', '#EC4899', '#14B8A6'] }) => {
  const total = data.reduce((sum, d) => sum + (d[valueKey] || 0), 0);
  const radius = 50;
  const size = 160;

  let currentAngle = 0;
  const segments = data.map((item, index) => {
    const percentage = total > 0 ? (item[valueKey] || 0) / total * 100 : 0;
    const angle = (percentage / 100) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;

    const startRad = (startAngle - 90) * (Math.PI / 180);
    const endRad = (endAngle - 90) * (Math.PI / 180);

    const x1 = size / 2 + radius * Math.cos(startRad);
    const y1 = size / 2 + radius * Math.sin(startRad);
    const x2 = size / 2 + radius * Math.cos(endRad);
    const y2 = size / 2 + radius * Math.sin(endRad);

    const largeArc = angle > 180 ? 1 : 0;

    return {
      ...item,
      percentage,
      path: `M ${size / 2} ${size / 2} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`,
      color: colors[index % colors.length]
    };
  });

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-2xl transition-all duration-300 animate-scaleIn">
      <div className="p-3 sm:p-5 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gradient-to-r from-emerald-50/30 to-orange-50/30 dark:from-emerald-900/10 dark:to-orange-900/10">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-7 h-7 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/25 animate-bounce-subtle">
            <PieChartIcon className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white text-xs sm:text-sm">{title}</h3>
            <p className="text-[8px] sm:text-xs text-gray-400 dark:text-gray-500">Distribution by category</p>
          </div>
        </div>
      </div>
      <div className="p-3 sm:p-5">
        <div className="flex flex-col md:flex-row items-center gap-4 sm:gap-8">
          <svg viewBox={`0 0 ${size} ${size}`} className="w-32 h-32 sm:w-48 sm:h-48">
            {segments.map((segment, index) => (
              <path
                key={index}
                d={segment.path}
                fill={segment.color}
                className="transition-all duration-500 hover:opacity-80 cursor-pointer"
              />
            ))}
            <circle cx={size / 2} cy={size / 2} r="28" fill="white" className="dark:fill-gray-800" />
            <text x={size / 2} y={size / 2 - 4} textAnchor="middle" className="text-base sm:text-xl font-bold fill-gray-800 dark:fill-white">
              {total}
            </text>
            <text x={size / 2} y={size / 2 + 12} textAnchor="middle" className="text-[6px] sm:text-[8px] fill-gray-400">
              Total
            </text>
          </svg>
          <div className="flex-1 space-y-1.5 sm:space-y-2 w-full">
            {segments.map((segment, index) => (
              <div key={index} className="flex items-center justify-between p-1.5 sm:p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-all duration-200">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded" style={{ backgroundColor: segment.color }}></div>
                  <span className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300 truncate max-w-[80px] sm:max-w-none">{segment[labelKey]}</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-4">
                  <span className="text-[10px] sm:text-xs font-semibold text-gray-800 dark:text-white">{segment[valueKey]}</span>
                  <span className="text-[8px] sm:text-[10px] text-gray-400">{segment.percentage.toFixed(1)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ====== DATA TABLE COMPONENT ======
const DataTable = ({ headers, data, renderRow, title, onExport, onRowClick }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-2xl transition-all duration-300 animate-slideUp">
    <div className="p-3 sm:p-5 border-b border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0 bg-gradient-to-r from-emerald-50/30 to-orange-50/30 dark:from-emerald-900/10 dark:to-orange-900/10">
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="w-7 h-7 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/25 animate-bounce-subtle">
          <FileText className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 dark:text-white text-xs sm:text-sm">{title}</h3>
          <p className="text-[8px] sm:text-xs text-gray-400 dark:text-gray-500">{data.length} records found</p>
        </div>
      </div>
      <button onClick={onExport} className="flex-1 sm:flex-none px-2 sm:px-3 py-1 sm:py-1.5 text-[8px] sm:text-xs bg-gradient-to-r from-emerald-500 to-orange-500 text-white rounded-lg hover:from-emerald-600 hover:to-orange-600 transition-all flex items-center gap-0.5 sm:gap-1 shadow-lg shadow-emerald-500/25 hover:scale-105 duration-300 justify-center">
        <Download className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> <span className="hidden sm:inline">Export</span>
      </button>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-xs sm:text-sm">
        <thead className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700/30 dark:to-gray-800/30">
          <tr>
            {headers.map((header, index) => (
              <th key={index} className="px-2 sm:px-5 py-2 sm:py-3 text-left text-[8px] sm:text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => renderRow(item, index))}
        </tbody>
      </table>
    </div>
  </div>
);

// ====== EXPORT PAGE ======
const ExportPage = ({ isOpen, onClose, onExport, currentReport }) => {
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [selectedRange, setSelectedRange] = useState('all');
  const [includeCharts, setIncludeCharts] = useState(true);
  const [includeTables, setIncludeTables] = useState(true);
  const [fileName, setFileName] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    if (currentReport) {
      setFileName(`${currentReport.replace(/\s/g, '_')}_${new Date().toISOString().split('T')[0]}`);
    }
  }, [currentReport]);

  const exportOptions = [
    { id: 'pdf', label: 'PDF', icon: <FileText className="w-4 h-4 sm:w-6 sm:h-6" />, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20', border: 'border-red-200 dark:border-red-800' },
    { id: 'csv', label: 'CSV', icon: <FileSpreadsheet className="w-4 h-4 sm:w-6 sm:h-6" />, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20', border: 'border-green-200 dark:border-green-800' },
    { id: 'excel', label: 'Excel', icon: <FileSpreadsheet className="w-4 h-4 sm:w-6 sm:h-6" />, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20', border: 'border-emerald-200 dark:border-emerald-800' },
    { id: 'json', label: 'JSON', icon: <File className="w-4 h-4 sm:w-6 sm:h-6" />, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-200 dark:border-blue-800' },
    { id: 'image', label: 'PNG', icon: <FileImage className="w-4 h-4 sm:w-6 sm:h-6" />, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20', border: 'border-purple-200 dark:border-purple-800' }
  ];

  const rangeOptions = [
    { id: 'all', label: 'All Data', icon: <Globe className="w-3 h-3 sm:w-4 sm:h-4" /> },
    { id: 'current', label: 'Current View', icon: <Eye className="w-3 h-3 sm:w-4 sm:h-4" /> },
    { id: 'selected', label: 'Selected', icon: <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" /> },
    { id: 'custom', label: 'Custom', icon: <Calendar className="w-3 h-3 sm:w-4 sm:h-4" /> }
  ];

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      onExport(selectedFormat);
      onClose();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] overflow-y-auto animate-fadeIn">
      <div className="min-h-screen flex items-center justify-center p-2 sm:p-4 mt-20 ">
        <div className="bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[90%] sm:max-w-2xl lg:max-w-3xl  max-h-[65vh] flex flex-col overflow-hidden border border-emerald-200 dark:border-emerald-800 animate-scaleIn">
          
          <div className="flex items-center justify-between p-4 sm:p-6 pb-3 sm:pb-4 border-b border-gray-100 dark:border-gray-700 flex-shrink-0 bg-gradient-to-r from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20">
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="w-8 h-8 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/25 animate-bounce-subtle">
                <FileDown className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h3 className="text-base sm:text-2xl font-bold text-gray-800 dark:text-white">Export Report</h3>
                <p className="text-[10px] sm:text-sm text-gray-500 dark:text-gray-400">{currentReport || 'Report'}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 sm:p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition-all hover:rotate-90 duration-300">
              <X className="w-4 h-4 sm:w-6 sm:h-6 text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          <div className="p-4 sm:p-6 overflow-y-auto flex-1">
            <div className="space-y-4 sm:space-y-6">
              
              <div>
                <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 sm:mb-2">File Name</label>
                <div className="relative">
                  <File className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                  <input
                    type="text"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    className="w-full pl-9 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900/30 bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-xs sm:text-sm"
                    placeholder="Enter file name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">Export Format</label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 sm:gap-3">
                  {exportOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setSelectedFormat(option.id)}
                      className={`p-2 sm:p-4 rounded-lg sm:rounded-2xl border-2 transition-all duration-300 text-center hover:scale-105 ${
                        selectedFormat === option.id
                          ? `${option.bg} ${option.border} shadow-lg shadow-emerald-500/25 scale-105`
                          : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700'
                      }`}
                    >
                      <div className={`flex justify-center ${option.color}`}>{option.icon}</div>
                      <span className="text-[8px] sm:text-xs font-medium text-gray-600 dark:text-gray-300 mt-1 sm:mt-2 block">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">Data Range</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-3">
                  {rangeOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setSelectedRange(option.id)}
                      className={`flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl text-[10px] sm:text-sm font-medium transition-all duration-300 hover:scale-105 ${
                        selectedRange === option.id
                          ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {option.icon}
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-3">Include</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                  <label className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg sm:rounded-xl border-2 border-gray-200 dark:border-gray-700 cursor-pointer hover:border-emerald-300 dark:hover:border-emerald-700 transition-all duration-300 group">
                    <input
                      type="checkbox"
                      checked={includeCharts}
                      onChange={(e) => setIncludeCharts(e.target.checked)}
                      className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500"
                    />
                    <div>
                      <span className="text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Include Charts</span>
                      <p className="text-[8px] sm:text-xs text-gray-400">Bar, line, and pie charts</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg sm:rounded-xl border-2 border-gray-200 dark:border-gray-700 cursor-pointer hover:border-emerald-300 dark:hover:border-emerald-700 transition-all duration-300 group">
                    <input
                      type="checkbox"
                      checked={includeTables}
                      onChange={(e) => setIncludeTables(e.target.checked)}
                      className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500"
                    />
                    <div>
                      <span className="text-[10px] sm:text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Include Tables</span>
                      <p className="text-[8px] sm:text-xs text-gray-400">Data tables and summaries</p>
                    </div>
                  </label>
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-orange-50 dark:from-emerald-900/20 dark:to-orange-900/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-emerald-200 dark:border-emerald-800">
                <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
                  <h4 className="font-semibold text-gray-800 dark:text-white text-xs sm:text-sm">Export Summary</h4>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
                  <div>
                    <p className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Format</p>
                    <p className="text-[10px] sm:text-sm font-semibold text-gray-800 dark:text-white">{exportOptions.find(o => o.id === selectedFormat)?.label || selectedFormat.toUpperCase()}</p>
                  </div>
                  <div>
                    <p className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Range</p>
                    <p className="text-[10px] sm:text-sm font-semibold text-gray-800 dark:text-white">{rangeOptions.find(o => o.id === selectedRange)?.label || selectedRange}</p>
                  </div>
                  <div>
                    <p className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Charts</p>
                    <p className="text-[10px] sm:text-sm font-semibold text-gray-800 dark:text-white">{includeCharts ? '✅ Included' : '❌ Excluded'}</p>
                  </div>
                  <div>
                    <p className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Tables</p>
                    <p className="text-[10px] sm:text-sm font-semibold text-gray-800 dark:text-white">{includeTables ? '✅ Included' : '❌ Excluded'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2 sm:gap-3 p-4 sm:p-6 pt-3 sm:pt-4 border-t border-gray-100 dark:border-gray-700 flex-shrink-0 bg-gray-50 dark:bg-gray-800/50">
            <button onClick={onClose} className="flex-1 py-2 sm:py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg sm:rounded-xl font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-all text-[10px] sm:text-sm">Cancel</button>
            <button onClick={handleExport} disabled={isExporting} className="flex-1 py-2 sm:py-3 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg sm:rounded-xl font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-1.5 sm:gap-2 hover:scale-105 duration-300">
              {isExporting ? (
                <>
                  <Loader className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                  <span className="hidden sm:inline">Exporting...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="hidden sm:inline">Export Now</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ====== MAIN COMPONENT ======
const ReportsAnalytics = () => {
  const [activeCategory, setActiveCategory] = useState('sales');
  const [activeReport, setActiveReport] = useState('daily');
  const [dateRange, setDateRange] = useState('this_month');
  const [chartType, setChartType] = useState('bar');
  const [selectedReport, setSelectedReport] = useState(null);
  const [showReportDetail, setShowReportDetail] = useState(false);
  const [showExportPage, setShowExportPage] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const categories = [
    {
      id: 'sales',
      label: 'Sales Reports',
      icon: <BarChart3 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
      reports: [
        { id: 'daily', label: 'Daily Sales' },
        { id: 'weekly', label: 'Weekly Sales' },
        { id: 'monthly', label: 'Monthly Sales' },
        { id: 'annual', label: 'Annual Sales' }
      ]
    },
    {
      id: 'inventory',
      label: 'Inventory Reports',
      icon: <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
      reports: [
        { id: 'stock', label: 'Stock Report' },
        { id: 'low_stock', label: 'Low Stock Report' },
        { id: 'expiry', label: 'Expiry Report' },
        { id: 'valuation', label: 'Inventory Valuation' }
      ]
    },
    {
      id: 'financial',
      label: 'Financial Reports',
      icon: <DollarSign className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
      reports: [
        { id: 'revenue', label: 'Revenue Report' },
        { id: 'profit_loss', label: 'Profit & Loss' },
        { id: 'purchase', label: 'Purchase Report' },
        { id: 'expense', label: 'Expense Report' }
      ]
    },
    {
      id: 'customers',
      label: 'Customer Reports',
      icon: <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" />,
      reports: [
        { id: 'new', label: 'New Customers' },
        { id: 'active', label: 'Active Customers' },
        { id: 'top_buyers', label: 'Top Buyers' },
        { id: 'retention', label: 'Customer Retention' }
      ]
    }
  ];

  const [dailySales, setDailySales] = useState([
    { day: 'Mon', amount: 5200, orders: 18 },
    { day: 'Tue', amount: 4800, orders: 15 },
    { day: 'Wed', amount: 6500, orders: 22 },
    { day: 'Thu', amount: 5800, orders: 20 },
    { day: 'Fri', amount: 7200, orders: 25 },
    { day: 'Sat', amount: 8900, orders: 30 },
    { day: 'Sun', amount: 5600, orders: 19 }
  ]);

  const [weeklySales, setWeeklySales] = useState([
    { week: 'W1', amount: 78000, orders: 260 },
    { week: 'W2', amount: 82000, orders: 280 },
    { week: 'W3', amount: 95000, orders: 320 },
    { week: 'W4', amount: 88000, orders: 290 }
  ]);

  const [monthlySales, setMonthlySales] = useState([
    { month: 'Jan', amount: 98000, orders: 340 },
    { month: 'Feb', amount: 112000, orders: 380 },
    { month: 'Mar', amount: 125000, orders: 420 },
    { month: 'Apr', amount: 108000, orders: 370 },
    { month: 'May', amount: 135000, orders: 450 },
    { month: 'Jun', amount: 142000, orders: 480 },
    { month: 'Jul', amount: 158000, orders: 520 },
    { month: 'Aug', amount: 165000, orders: 540 },
    { month: 'Sep', amount: 148000, orders: 490 },
    { month: 'Oct', amount: 172000, orders: 560 },
    { month: 'Nov', amount: 185000, orders: 600 },
    { month: 'Dec', amount: 210000, orders: 680 }
  ]);

  const [annualSales, setAnnualSales] = useState([
    { year: '2020', amount: 8500000, orders: 28000 },
    { year: '2021', amount: 10200000, orders: 34000 },
    { year: '2022', amount: 12500000, orders: 42000 },
    { year: '2023', amount: 14800000, orders: 49000 },
    { year: '2024', amount: 16500000, orders: 55000 }
  ]);

  const [stockData, setStockData] = useState([
    { product: 'Fresh Apples', stock: 45, reorderLevel: 50, status: 'warning' },
    { product: 'Organic Bananas', stock: 120, reorderLevel: 30, status: 'good' },
    { product: 'Basmati Rice', stock: 8, reorderLevel: 20, status: 'critical' },
    { product: 'Turmeric Powder', stock: 15, reorderLevel: 25, status: 'warning' },
    { product: 'Almonds', stock: 0, reorderLevel: 10, status: 'critical' }
  ]);

  const [expiryData, setExpiryData] = useState([
    { product: 'Milk Pack', expiryDate: '2026-02-15', quantity: 45, status: 'critical' },
    { product: 'Bread Loaf', expiryDate: '2026-02-20', quantity: 30, status: 'warning' },
    { product: 'Yogurt', expiryDate: '2026-02-25', quantity: 25, status: 'warning' },
    { product: 'Cheese Block', expiryDate: '2026-03-01', quantity: 20, status: 'good' }
  ]);

  const [valuationData, setValuationData] = useState([
    { category: 'Electronics', value: 450000, items: 320 },
    { category: 'Clothing', value: 280000, items: 280 },
    { category: 'Home', value: 200000, items: 180 },
    { category: 'Food', value: 180000, items: 250 },
    { category: 'Beauty', value: 150000, items: 150 },
    { category: 'Books', value: 120000, items: 220 }
  ]);

  const [revenueData, setRevenueData] = useState([
    { month: 'Jan', revenue: 580000, expenses: 420000 },
    { month: 'Feb', revenue: 620000, expenses: 440000 },
    { month: 'Mar', revenue: 680000, expenses: 460000 },
    { month: 'Apr', revenue: 650000, expenses: 450000 },
    { month: 'May', revenue: 720000, expenses: 480000 },
    { month: 'Jun', revenue: 750000, expenses: 490000 }
  ]);

  const [profitLossData, setProfitLossData] = useState([
    { month: 'Jan', revenue: 580000, expenses: 420000, profit: 160000 },
    { month: 'Feb', revenue: 620000, expenses: 440000, profit: 180000 },
    { month: 'Mar', revenue: 680000, expenses: 460000, profit: 220000 },
    { month: 'Apr', revenue: 650000, expenses: 450000, profit: 200000 },
    { month: 'May', revenue: 720000, expenses: 480000, profit: 240000 },
    { month: 'Jun', revenue: 750000, expenses: 490000, profit: 260000 }
  ]);

  const [purchaseData, setPurchaseData] = useState([
    { month: 'Jan', purchases: 450000 },
    { month: 'Feb', purchases: 480000 },
    { month: 'Mar', purchases: 520000 },
    { month: 'Apr', purchases: 500000 },
    { month: 'May', purchases: 550000 },
    { month: 'Jun', purchases: 700000 }
  ]);

  const [expenseData, setExpenseData] = useState([
    { category: 'COGS', amount: 3200000 },
    { category: 'Marketing', amount: 450000 },
    { category: 'Salary', amount: 380000 },
    { category: 'Rent', amount: 250000 },
    { category: 'Utilities', amount: 180000 },
    { category: 'Others', amount: 190000 }
  ]);

  const [newCustomers, setNewCustomers] = useState([
    { month: 'Jan', count: 320 },
    { month: 'Feb', count: 350 },
    { month: 'Mar', count: 380 },
    { month: 'Apr', count: 400 },
    { month: 'May', count: 450 },
    { month: 'Jun', count: 550 }
  ]);

  const [activeCustomers, setActiveCustomers] = useState([
    { month: 'Jan', count: 3800 },
    { month: 'Feb', count: 3900 },
    { month: 'Mar', count: 4100 },
    { month: 'Apr', count: 4300 },
    { month: 'May', count: 4600 },
    { month: 'Jun', count: 5600 }
  ]);

  const [topBuyers, setTopBuyers] = useState([
    { name: 'Rajesh Kumar', orders: 45, amount: 125000, email: 'rajesh@email.com' },
    { name: 'Priya Sharma', orders: 38, amount: 98000, email: 'priya@email.com' },
    { name: 'Suresh Singh', orders: 32, amount: 87000, email: 'suresh@email.com' },
    { name: 'Anita Patel', orders: 28, amount: 76000, email: 'anita@email.com' },
    { name: 'Vikram Reddy', orders: 25, amount: 68000, email: 'vikram@email.com' }
  ]);

  const [retentionData, setRetentionData] = useState([
    { month: 'Jan', retained: 3200, new: 350 },
    { month: 'Feb', retained: 3350, new: 380 },
    { month: 'Mar', retained: 3500, new: 400 },
    { month: 'Apr', retained: 3700, new: 420 },
    { month: 'May', retained: 3900, new: 450 },
    { month: 'Jun', retained: 4100, new: 480 }
  ]);

  const salesStats = {
    daily: { total: 45230, orders: 156, growth: 12.5 },
    weekly: { total: 315890, orders: 1082, growth: 8.3 },
    monthly: { total: 1256780, orders: 4320, growth: 15.7 },
    annual: { total: 15432600, orders: 51840, growth: 22.4 }
  };

  const inventoryStats = {
    totalProducts: 250,
    lowStock: 23,
    outOfStock: 8,
    expiringSoon: 15,
    inventoryValue: 1250000
  };

  const financialStats = {
    revenue: 15432600,
    profit: 3245600,
    expenses: 2845000,
    purchases: 4250000
  };

  const customerStats = {
    total: 1250,
    new: 85,
    active: 420,
    retention: 68.5
  };

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const handleExport = (format = 'csv') => {
    showToast(`📥 Report exported as ${format.toUpperCase()} successfully!`, 'success');
  };

  const handlePrint = () => {
    window.print();
    showToast('🖨️ Report sent to printer', 'info');
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      showToast('🔄 Data refreshed successfully!', 'success');
    }, 1000);
  };

  const handleViewDetail = (item) => {
    setSelectedReport(item);
    setShowReportDetail(true);
  };

  const openExportPage = () => {
    setShowExportPage(true);
  };

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 800);
  }, []);

  const getCurrentReportLabel = () => {
    const category = categories.find(c => c.id === activeCategory);
    if (!category) return 'Reports';
    const report = category.reports.find(r => r.id === activeReport);
    return report ? report.label : category.label;
  };

  const getCurrentCategoryLabel = () => {
    const category = categories.find(c => c.id === activeCategory);
    return category ? category.label : 'Reports';
  };

  const getChartData = () => {
    switch(activeCategory) {
      case 'sales':
        switch(activeReport) {
          case 'daily': return { data: dailySales, xKey: 'day', yKey: 'amount' };
          case 'weekly': return { data: weeklySales, xKey: 'week', yKey: 'amount' };
          case 'monthly': return { data: monthlySales, xKey: 'month', yKey: 'amount' };
          case 'annual': return { data: annualSales, xKey: 'year', yKey: 'amount' };
          default: return { data: dailySales, xKey: 'day', yKey: 'amount' };
        }
      case 'inventory':
        switch(activeReport) {
          case 'stock': return { data: stockData, xKey: 'product', yKey: 'stock' };
          case 'low_stock': return { data: stockData.filter(s => s.status === 'critical' || s.status === 'warning'), xKey: 'product', yKey: 'stock' };
          case 'expiry': return { data: expiryData, xKey: 'product', yKey: 'quantity' };
          case 'valuation': return { data: valuationData, xKey: 'category', yKey: 'value' };
          default: return { data: stockData, xKey: 'product', yKey: 'stock' };
        }
      case 'financial':
        switch(activeReport) {
          case 'revenue': return { data: revenueData, xKey: 'month', yKey: 'revenue' };
          case 'profit_loss': return { data: profitLossData, xKey: 'month', yKey: 'profit' };
          case 'purchase': return { data: purchaseData, xKey: 'month', yKey: 'purchases' };
          case 'expense': return { data: expenseData, xKey: 'category', yKey: 'amount' };
          default: return { data: revenueData, xKey: 'month', yKey: 'revenue' };
        }
      case 'customers':
        switch(activeReport) {
          case 'new': return { data: newCustomers, xKey: 'month', yKey: 'count' };
          case 'active': return { data: activeCustomers, xKey: 'month', yKey: 'count' };
          case 'top_buyers': return { data: topBuyers, xKey: 'name', yKey: 'amount' };
          case 'retention': return { data: retentionData, xKey: 'month', yKey: 'retained' };
          default: return { data: newCustomers, xKey: 'month', yKey: 'count' };
        }
      default:
        return { data: dailySales, xKey: 'day', yKey: 'amount' };
    }
  };

  const getCurrentStats = () => {
    switch(activeCategory) {
      case 'sales': return salesStats[activeReport] || salesStats.monthly;
      case 'inventory': return inventoryStats;
      case 'financial': return financialStats;
      case 'customers': return customerStats;
      default: return salesStats.monthly;
    }
  };

  const renderStatsCards = () => {
    const stats = getCurrentStats();
    const cards = [];

    switch(activeCategory) {
      case 'sales':
        cards.push(
          { icon: <DollarSign className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'Total Sales', value: `₹${stats.total.toLocaleString()}`, color: 'emerald', subtitle: 'Period total' },
          { icon: <ShoppingBag className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'Orders', value: stats.orders, color: 'blue', subtitle: 'Total orders' },
          { icon: <TrendingUp className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'Growth', value: `${stats.growth}%`, color: 'orange', subtitle: 'Period over period' },
          { icon: <Users className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'Avg Order', value: `₹${Math.round(stats.total / stats.orders).toLocaleString()}`, color: 'purple', subtitle: 'Average value' }
        );
        break;
      case 'inventory':
        cards.push(
          { icon: <Package className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'Total Products', value: stats.totalProducts, color: 'emerald', subtitle: 'In stock' },
          { icon: <AlertCircle className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'Low Stock', value: stats.lowStock, color: 'yellow', subtitle: 'Need reorder' },
          { icon: <X className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'Out of Stock', value: stats.outOfStock, color: 'red', subtitle: 'Critical' },
          { icon: <Clock className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'Expiring Soon', value: stats.expiringSoon, color: 'orange', subtitle: 'Within 30 days' }
        );
        break;
      case 'financial':
        cards.push(
          { icon: <DollarSign className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'Revenue', value: `₹${(stats.revenue/100000).toFixed(1)}L`, color: 'emerald', subtitle: 'Annual' },
          { icon: <TrendingUp className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'Profit', value: `₹${(stats.profit/100000).toFixed(1)}L`, color: 'blue', subtitle: 'Annual' },
          { icon: <TrendingDown className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'Expenses', value: `₹${(stats.expenses/100000).toFixed(1)}L`, color: 'red', subtitle: 'Annual' },
          { icon: <ShoppingBag className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'Purchases', value: `₹${(stats.purchases/100000).toFixed(1)}L`, color: 'purple', subtitle: 'Annual' }
        );
        break;
      case 'customers':
        cards.push(
          { icon: <Users className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'Total Customers', value: stats.total, color: 'emerald', subtitle: 'All time' },
          { icon: <UserPlus className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'New Customers', value: stats.new, color: 'blue', subtitle: 'This month' },
          { icon: <CheckCircle className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'Active', value: stats.active, color: 'green', subtitle: 'Currently active' },
          { icon: <TrendingUp className="w-4 h-4 sm:w-6 sm:h-6" />, label: 'Retention', value: `${stats.retention}%`, color: 'purple', subtitle: 'Customer loyalty' }
        );
        break;
      default:
        break;
    }

    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
        {cards.map((card, index) => (
          <StatCard 
            key={index}
            icon={card.icon}
            label={card.label}
            value={card.value}
            color={card.color}
            subtitle={card.subtitle}
            delay={index * 100}
            onClick={() => handleViewDetail({ title: card.label, value: card.value, subtitle: card.subtitle })}
          />
        ))}
      </div>
    );
  };

  const renderContent = () => {
    const chartData = getChartData();

    if (activeCategory === 'customers' && activeReport === 'top_buyers') {
      return (
        <div className="space-y-4 sm:space-y-6">
          {renderStatsCards()}
          <DataTable
            headers={['#', 'Customer', 'Email', 'Orders', 'Amount']}
            data={topBuyers}
            title="Top Buyers"
            onExport={openExportPage}
            renderRow={(item, index) => (
              <tr key={index} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gradient-to-r hover:from-emerald-50/30 hover:to-orange-50/30 dark:hover:from-emerald-900/10 dark:hover:to-orange-900/10 transition-all duration-200 cursor-pointer group" onClick={() => handleViewDetail({ title: item.name, value: `₹${item.amount.toLocaleString()}`, subtitle: `${item.orders} orders` })}>
                <td className="px-2 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] font-bold text-gray-500">
                  {index === 0 ? <Crown className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" /> : 
                   index === 1 ? <Medal className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" /> :
                   index === 2 ? <Medal className="w-3 h-3 sm:w-4 sm:h-4 text-amber-600" /> :
                   `#${index + 1}`}
                </td>
                <td className="px-2 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] font-medium text-gray-800 dark:text-white group-hover:text-emerald-600 transition-colors truncate max-w-[80px] sm:max-w-none">{item.name}</td>
                <td className="px-2 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300 truncate max-w-[80px] sm:max-w-none">{item.email}</td>
                <td className="px-2 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] text-center text-gray-600 dark:text-gray-300">{item.orders}</td>
                <td className="px-2 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">₹{item.amount.toLocaleString()}</td>
              </tr>
            )}
          />
        </div>
      );
    }

    if (activeCategory === 'customers' && activeReport === 'retention') {
      return (
        <div className="space-y-4 sm:space-y-6">
          {renderStatsCards()}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            <LineChartComponent
              data={retentionData}
              title="Retention Trend"
              xKey="month"
              yKey="retained"
              color="#10B981"
              onExport={openExportPage}
              onPrint={handlePrint}
            />
            <LineChartComponent
              data={retentionData}
              title="New Customers Trend"
              xKey="month"
              yKey="new"
              color="#3B82F6"
              onExport={openExportPage}
              onPrint={handlePrint}
            />
          </div>
        </div>
      );
    }

    if (activeCategory === 'customers' && activeReport === 'new') {
      return (
        <div className="space-y-4 sm:space-y-6">
          {renderStatsCards()}
          <LineChartComponent
            data={newCustomers}
            title="New Customers Growth"
            xKey="month"
            yKey="count"
            color="#10B981"
            onExport={openExportPage}
            onPrint={handlePrint}
          />
        </div>
      );
    }

    if (activeCategory === 'customers' && activeReport === 'active') {
      return (
        <div className="space-y-4 sm:space-y-6">
          {renderStatsCards()}
          <LineChartComponent
            data={activeCustomers}
            title="Active Customers Trend"
            xKey="month"
            yKey="count"
            color="#3B82F6"
            onExport={openExportPage}
            onPrint={handlePrint}
          />
        </div>
      );
    }

    if (activeCategory === 'inventory' && activeReport === 'low_stock') {
      return (
        <div className="space-y-4 sm:space-y-6">
          {renderStatsCards()}
          <DataTable
            headers={['Product', 'Stock', 'Reorder Level', 'Status']}
            data={stockData.filter(s => s.status === 'critical' || s.status === 'warning')}
            title="Low Stock Items"
            onExport={openExportPage}
            renderRow={(item, index) => (
              <tr key={index} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gradient-to-r hover:from-emerald-50/30 hover:to-orange-50/30 dark:hover:from-emerald-900/10 dark:hover:to-orange-900/10 transition-all duration-200 cursor-pointer" onClick={() => handleViewDetail({ title: item.product, value: `${item.stock} units`, subtitle: `Reorder at ${item.reorderLevel}` })}>
                <td className="px-2 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] text-gray-800 dark:text-white truncate max-w-[80px] sm:max-w-none">{item.product}</td>
                <td className={`px-2 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] text-center font-semibold ${item.status === 'critical' ? 'text-red-600 dark:text-red-400' : 'text-yellow-600 dark:text-yellow-400'}`}>{item.stock}</td>
                <td className="px-2 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] text-center text-gray-500">{item.reorderLevel}</td>
                <td className="px-2 sm:px-5 py-2 sm:py-3"><StatusBadge status={item.status} /></td>
              </tr>
            )}
          />
        </div>
      );
    }

    if (activeCategory === 'inventory' && activeReport === 'expiry') {
      return (
        <div className="space-y-4 sm:space-y-6">
          {renderStatsCards()}
          <DataTable
            headers={['Product', 'Expiry Date', 'Quantity', 'Status']}
            data={expiryData}
            title="Expiry Report"
            onExport={openExportPage}
            renderRow={(item, index) => {
              const daysLeft = Math.ceil((new Date(item.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
              return (
                <tr key={index} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gradient-to-r hover:from-emerald-50/30 hover:to-orange-50/30 dark:hover:from-emerald-900/10 dark:hover:to-orange-900/10 transition-all duration-200 cursor-pointer" onClick={() => handleViewDetail({ title: item.product, value: `${item.quantity} units`, subtitle: `Expires in ${daysLeft} days` })}>
                  <td className="px-2 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] text-gray-800 dark:text-white truncate max-w-[80px] sm:max-w-none">{item.product}</td>
                  <td className="px-2 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] text-gray-600 dark:text-gray-300">{item.expiryDate}</td>
                  <td className="px-2 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] text-center text-gray-600 dark:text-gray-300">{item.quantity}</td>
                  <td className="px-2 sm:px-5 py-2 sm:py-3">
                    <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[7px] sm:text-[8px] font-medium ${
                      daysLeft <= 7 ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                      daysLeft <= 14 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                    }`}>
                      {daysLeft <= 0 ? 'Expired' : `${daysLeft} days`}
                    </span>
                  </td>
                </tr>
              );
            }}
          />
        </div>
      );
    }

    if (activeCategory === 'inventory' && activeReport === 'valuation') {
      return (
        <div className="space-y-4 sm:space-y-6">
          {renderStatsCards()}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            <PieChartComponent
              data={valuationData}
              title="Inventory Value Distribution"
              labelKey="category"
              valueKey="value"
            />
            <BarChartComponent
              data={valuationData}
              title="Value by Category"
              xKey="category"
              yKey="value"
              color="#F59E0B"
              onExport={openExportPage}
              onPrint={handlePrint}
            />
          </div>
        </div>
      );
    }

    if (activeCategory === 'financial' && activeReport === 'profit_loss') {
      return (
        <div className="space-y-4 sm:space-y-6">
          {renderStatsCards()}
          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            <BarChartComponent
              data={profitLossData}
              title="Profit & Loss"
              xKey="month"
              yKey="profit"
              color="#10B981"
              onExport={openExportPage}
              onPrint={handlePrint}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <BarChartComponent
                data={profitLossData}
                title="Revenue"
                xKey="month"
                yKey="revenue"
                color="#3B82F6"
                onExport={openExportPage}
                onPrint={handlePrint}
              />
              <BarChartComponent
                data={profitLossData}
                title="Expenses"
                xKey="month"
                yKey="expenses"
                color="#EF4444"
                onExport={openExportPage}
                onPrint={handlePrint}
              />
            </div>
          </div>
        </div>
      );
    }

    if (activeCategory === 'financial' && activeReport === 'expense') {
      return (
        <div className="space-y-4 sm:space-y-6">
          {renderStatsCards()}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            <PieChartComponent
              data={expenseData}
              title="Expense Distribution"
              labelKey="category"
              valueKey="amount"
            />
            <BarChartComponent
              data={expenseData}
              title="Expense by Category"
              xKey="category"
              yKey="amount"
              color="#EF4444"
              onExport={openExportPage}
              onPrint={handlePrint}
            />
          </div>
        </div>
      );
    }

    if (activeCategory === 'financial' && activeReport === 'purchase') {
      return (
        <div className="space-y-4 sm:space-y-6">
          {renderStatsCards()}
          <BarChartComponent
            data={purchaseData}
            title="Monthly Purchases"
            xKey="month"
            yKey="purchases"
            color="#8B5CF6"
            onExport={openExportPage}
            onPrint={handlePrint}
          />
        </div>
      );
    }

    if (activeCategory === 'financial' && activeReport === 'revenue') {
      return (
        <div className="space-y-4 sm:space-y-6">
          {renderStatsCards()}
          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            <LineChartComponent
              data={revenueData}
              title="Revenue Trend"
              xKey="month"
              yKey="revenue"
              color="#10B981"
              onExport={openExportPage}
              onPrint={handlePrint}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <BarChartComponent
                data={revenueData}
                title="Monthly Revenue"
                xKey="month"
                yKey="revenue"
                color="#3B82F6"
                onExport={openExportPage}
                onPrint={handlePrint}
              />
              <BarChartComponent
                data={revenueData}
                title="Monthly Expenses"
                xKey="month"
                yKey="expenses"
                color="#EF4444"
                onExport={openExportPage}
                onPrint={handlePrint}
              />
            </div>
          </div>
        </div>
      );
    }

    if (activeCategory === 'inventory' && activeReport === 'stock') {
      return (
        <div className="space-y-4 sm:space-y-6">
          {renderStatsCards()}
          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            <BarChartComponent
              data={stockData}
              title="Stock by Product"
              xKey="product"
              yKey="stock"
              color="#10B981"
              onExport={openExportPage}
              onPrint={handlePrint}
            />
            <DataTable
              headers={['Product', 'Stock', 'Reorder Level', 'Status']}
              data={stockData}
              title="Stock Details"
              onExport={openExportPage}
              renderRow={(item, index) => (
                <tr key={index} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gradient-to-r hover:from-emerald-50/30 hover:to-orange-50/30 dark:hover:from-emerald-900/10 dark:hover:to-orange-900/10 transition-all duration-200 cursor-pointer" onClick={() => handleViewDetail({ title: item.product, value: `${item.stock} units`, subtitle: `Reorder at ${item.reorderLevel}` })}>
                  <td className="px-2 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] text-gray-800 dark:text-white truncate max-w-[80px] sm:max-w-none">{item.product}</td>
                  <td className={`px-2 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] text-center font-semibold ${item.status === 'critical' ? 'text-red-600 dark:text-red-400' : item.status === 'warning' ? 'text-yellow-600 dark:text-yellow-400' : 'text-emerald-600 dark:text-emerald-400'}`}>{item.stock}</td>
                  <td className="px-2 sm:px-5 py-2 sm:py-3 text-[8px] sm:text-[10px] text-center text-gray-500">{item.reorderLevel}</td>
                  <td className="px-2 sm:px-5 py-2 sm:py-3"><StatusBadge status={item.status} /></td>
                </tr>
              )}
            />
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-4 sm:space-y-6">
        {renderStatsCards()}
        
        <div className="flex flex-wrap gap-1.5 sm:gap-2 bg-white dark:bg-gray-800 p-1.5 sm:p-2 rounded-xl sm:rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 animate-slideUp">
          {['bar', 'line', 'pie'].map((type) => (
            <button
              key={type}
              onClick={() => setChartType(type)}
              className={`px-2.5 sm:px-4 py-1.5 sm:py-2 text-[8px] sm:text-xs font-medium rounded-lg sm:rounded-xl transition-all duration-300 hover:scale-105 flex items-center gap-1 sm:gap-2 ${
                chartType === type
                  ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {type === 'bar' && <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4" />}
              {type === 'line' && <LineChartIcon className="w-3 h-3 sm:w-4 sm:h-4" />}
              {type === 'pie' && <PieChartIcon className="w-3 h-3 sm:w-4 sm:h-4" />}
              <span className="hidden sm:inline">{type.charAt(0).toUpperCase() + type.slice(1)}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:gap-4">
          {chartType === 'bar' && (
            <BarChartComponent
              data={chartData.data}
              title={`${getCurrentReportLabel()} - Bar Chart`}
              xKey={chartData.xKey}
              yKey={chartData.yKey}
              color="#10B981"
              onExport={openExportPage}
              onPrint={handlePrint}
            />
          )}
          {chartType === 'line' && (
            <LineChartComponent
              data={chartData.data}
              title={`${getCurrentReportLabel()} - Trend`}
              xKey={chartData.xKey}
              yKey={chartData.yKey}
              color="#10B981"
              onExport={openExportPage}
              onPrint={handlePrint}
            />
          )}
          {chartType === 'pie' && (
            <PieChartComponent
              data={chartData.data}
              title={`${getCurrentReportLabel()} - Distribution`}
              labelKey={chartData.xKey}
              valueKey={chartData.yKey}
            />
          )}
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="space-y-4 sm:space-y-6 mt-12 sm:mt-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div><div className="h-8 sm:h-10 w-40 sm:w-56 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" /></div>
          <div className="h-10 sm:h-12 w-32 sm:w-40 bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl p-3 sm:p-5 h-20 sm:h-28 animate-pulse" />
          ))}
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl p-4 sm:p-6 h-64 sm:h-96 animate-pulse" />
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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 animate-slideUp -mt-10 sm:-mt-15">
        <div>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-xl sm:rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/25 animate-bounce-subtle">
              <BarChart3 className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h2 className="text-base sm:text-2xl lg:text-3xl font-bold">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-orange-500">
                  Reports & Analytics
                </span>
              </h2>
              <p className="text-[10px] sm:text-sm text-gray-400 dark:text-gray-500 flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="hidden xs:inline">Generate business insights and track performance</span>
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap w-full sm:w-auto">
          <button 
            onClick={handleRefresh}
            className="px-2.5 sm:px-4 py-1.5 sm:py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2 hover:scale-105 duration-300"
          >
            <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button 
            onClick={openExportPage}
            className="px-3 sm:px-4 py-1.5 sm:py-2.5 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg sm:rounded-xl hover:from-emerald-700 hover:to-orange-600 transition-all flex items-center gap-1 sm:gap-2 text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25 hover:scale-105 duration-300"
          >
            <Download className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="sm:inline">Export Report</span>
          </button>
        </div>
      </div>

      {/* ====== BREADCRUMB ====== */}
      <div className="flex items-center gap-1 sm:gap-2 text-[10px] sm:text-xs text-gray-400 animate-slideUp">
        <span>Reports</span>
        <ChevronRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
        <span className=" sm:inline">{getCurrentCategoryLabel()}</span>
        <ChevronRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
        <span className="text-gray-600 dark:text-gray-300 font-medium">{getCurrentReportLabel()}</span>
      </div>

      {/* ====== MAIN LAYOUT ====== */}
      <div className="grid grid-cols-12 gap-3 sm:gap-4">
        
        {/* Sidebar */}
        <div className={`col-span-12 md:col-span-3 lg:col-span-2 transition-all duration-300 ${sidebarCollapsed ? 'md:col-span-1 lg:col-span-1' : ''}`}>
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden sticky top-20 animate-slideUp">
            <div className="p-2 sm:p-3 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-emerald-50/30 to-orange-50/30 dark:from-emerald-900/10 dark:to-orange-900/10 flex items-center justify-between">
              {!sidebarCollapsed && (
                <h3 className="font-semibold text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Categories</h3>
              )}
              <button 
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="p-1 sm:p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-all hover:scale-110 duration-300"
                title={sidebarCollapsed ? "Expand" : "Collapse"}
              >
                {sidebarCollapsed ? <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500" /> : <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500" />}
              </button>
            </div>
            
            <div className="p-1.5 sm:p-2 space-y-0.5 sm:space-y-1">
              {categories.map((category) => (
                <div key={category.id}>
                  <button
                    onClick={() => {
                      setActiveCategory(category.id);
                      setActiveReport(category.reports[0].id);
                      showToast(`📊 Switched to ${category.label}`, 'info');
                    }}
                    className={`w-full flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-medium transition-all hover:scale-105 duration-300 ${
                      activeCategory === category.id
                        ? 'bg-gradient-to-r from-emerald-500/10 to-orange-500/10 dark:from-emerald-900/30 dark:to-orange-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                    title={sidebarCollapsed ? category.label : ''}
                  >
                    {category.icon}
                    {!sidebarCollapsed && <span className=" sm:inline">{category.label}</span>}
                  </button>
                  
                  {activeCategory === category.id && !sidebarCollapsed && (
                    <div className="ml-4 sm:ml-6 mt-0.5 sm:mt-1 space-y-0.5 border-l-2 border-emerald-200 dark:border-emerald-800 pl-1.5 sm:pl-2">
                      {category.reports.map((report) => (
                        <button
                          key={report.id}
                          onClick={() => {
                            setActiveReport(report.id);
                            showToast(`📊 ${report.label}`, 'info');
                          }}
                          className={`w-full text-left px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[8px] sm:text-[10px] transition-all hover:scale-105 duration-300 ${
                            activeReport === report.id
                              ? 'bg-gradient-to-r from-emerald-500 to-orange-500 text-white shadow-lg shadow-emerald-500/25 font-medium'
                              : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                          }`}
                        >
                          {report.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className={`col-span-12 md:col-span-9 lg:col-span-10 transition-all duration-300`}>
          <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-3 sm:p-4 animate-slideUp">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-3">
              <div>
                <h3 className="text-sm sm:text-lg font-bold text-gray-800 dark:text-white">
                  {getCurrentReportLabel()}
                </h3>
                <p className="text-[8px] sm:text-xs text-gray-400">
                  {getCurrentCategoryLabel()} • Last updated: {new Date().toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap w-full sm:w-auto">
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="px-2 sm:px-3 py-1 sm:py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg text-[8px] sm:text-xs bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:border-orange-400 w-full sm:w-auto"
                >
                  <option value="today">Today</option>
                  <option value="this_week">This Week</option>
                  <option value="this_month">This Month</option>
                  <option value="this_quarter">This Quarter</option>
                  <option value="this_year">This Year</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-3 sm:mt-4">
            {renderContent()}
          </div>
        </div>
      </div>

      {/* ====== EXPORT PAGE ====== */}
      <ExportPage
        isOpen={showExportPage}
        onClose={() => setShowExportPage(false)}
        onExport={handleExport}
        currentReport={getCurrentReportLabel()}
      />

      {/* ====== REPORT DETAIL MODAL ====== */}
      {showReportDetail && selectedReport && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4 animate-fadeIn mt-40">
          <div className="bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[90%] sm:max-w-md  lg:max-w-2xl max-h-[60vh] flex flex-col overflow-hidden border border-orange-200 dark:border-orange-800 animate-scaleIn">
            <div className="flex items-center justify-between p-4 sm:p-6 pb-3 sm:pb-4 border-b border-gray-100 dark:border-gray-700 flex-shrink-0 bg-gradient-to-r from-emerald-50/30 to-orange-50/30 dark:from-emerald-900/10 dark:to-orange-900/10">
              <h3 className="text-base sm:text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/25">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                Report Detail
              </h3>
              <button onClick={() => setShowReportDetail(false)} className="p-1.5 sm:p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all hover:rotate-90 duration-300">
                <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
              </button>
            </div>
            <div className="p-4 sm:p-6 overflow-y-auto flex-1">
              <div className="space-y-3 sm:space-y-4">
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700/30 dark:to-gray-800/30 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">Title</p>
                  <p className="font-semibold text-base sm:text-lg text-gray-800 dark:text-white">{selectedReport.title || 'Detail'}</p>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-900/20 dark:to-emerald-800/20 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-emerald-200/50 dark:border-emerald-800/50">
                    <p className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Value</p>
                    <p className="font-bold text-lg sm:text-2xl text-emerald-600 dark:text-emerald-400">
                      {selectedReport.value || 'N/A'}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-blue-200/50 dark:border-blue-800/50">
                    <p className="text-[8px] sm:text-xs text-gray-500 dark:text-gray-400">Subtitle</p>
                    <p className="font-bold text-xs sm:text-sm text-blue-600 dark:text-blue-400">{selectedReport.subtitle || 'N/A'}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 p-4 sm:p-6 pt-3 sm:pt-4 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
              <button onClick={() => setShowReportDetail(false)} className="flex-1 py-2 sm:py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg sm:rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all text-[10px] sm:text-sm">Close</button>
              <button onClick={() => { handleExport('pdf'); setShowReportDetail(false); }} className="flex-1 py-2 sm:py-3 bg-gradient-to-r from-emerald-600 to-orange-500 text-white rounded-lg sm:rounded-xl font-medium hover:from-emerald-700 hover:to-orange-600 transition-all text-[10px] sm:text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-1.5 sm:gap-2 hover:scale-105 duration-300">
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                Export
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====== FOOTER ====== */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-[10px] sm:text-xs text-gray-400 dark:text-gray-500 border-t border-gray-100 dark:border-gray-700 pt-3">
        <span className="flex items-center gap-1 sm:gap-2">
          <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-500" />
          <span>Reports & Analytics</span>
        </span>
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="flex items-center gap-0.5 sm:gap-1">
            <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            Live
          </span>
          <span>v2.0</span>
        </div>
      </div>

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
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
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
        .animate-bounce-subtle {
          animation: bounce-subtle 2s ease-in-out infinite;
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

export default ReportsAnalytics;