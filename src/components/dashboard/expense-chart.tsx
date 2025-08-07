"use client";

import { useState } from 'react';
import { useCategoryAnalytics } from "@/lib/hooks/use-expenses";
import { DoughnutChart } from "@/components/ui/chart";
import { Calendar, ChevronLeft, ChevronRight, TrendingUp, PieChart } from 'lucide-react';

export function ExpenseChart() {
  const currentDate = new Date();
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth() + 1);

  const { data: categoryData, isLoading, error } = useCategoryAnalytics(selectedYear, selectedMonth);

  const monthNames = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];

  const handlePreviousMonth = () => {
    if (selectedMonth === 1) {
      setSelectedMonth(12);
      setSelectedYear(selectedYear - 1);
    } else {
      setSelectedMonth(selectedMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (selectedMonth === 12) {
      setSelectedMonth(1);
      setSelectedYear(selectedYear + 1);
    } else {
      setSelectedMonth(selectedMonth + 1);
    }
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedMonth(parseInt(e.target.value));
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedYear(parseInt(e.target.value));
  };

  // Generate year options (current year ± 5 years)
  const yearOptions: number[] = [];
  const currentYear = new Date().getFullYear();
  for (let i = currentYear - 5; i <= currentYear + 2; i++) {
    yearOptions.push(i);
  }

  const renderDateControls = () => (
    <div className="mb-4 sm:mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
          Kategori Dağılımı
        </h3>
        
        {/* Date Controls - Mobile Optimized */}
        <div className="flex items-center justify-center sm:justify-end">
          <div className="flex items-center bg-white rounded-xl shadow-sm border border-gray-200 p-1">
            <button
              onClick={handlePreviousMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors touch-manipulation"
              disabled={isLoading}
            >
              <ChevronLeft className="h-4 w-4 text-gray-600" />
            </button>
            
            <div className="flex items-center space-x-1 px-2">
              <select
                value={selectedMonth}
                onChange={handleMonthChange}
                className="text-sm font-medium border-0 bg-transparent focus:ring-0 focus:outline-none cursor-pointer"
                disabled={isLoading}
              >
                {monthNames.map((month, index) => (
                  <option key={index + 1} value={index + 1}>
                    {month}
                  </option>
                ))}
              </select>
              
              <select
                value={selectedYear}
                onChange={handleYearChange}
                className="text-sm font-medium border-0 bg-transparent focus:ring-0 focus:outline-none cursor-pointer"
                disabled={isLoading}
              >
                {yearOptions.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
            
            <button
              onClick={handleNextMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors touch-manipulation"
              disabled={isLoading}
            >
              <ChevronRight className="h-4 w-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        {renderDateControls()}
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      </div>
    );
  }

  if (error || !categoryData?.success || !categoryData.data?.categories?.length) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        {renderDateControls()}
        <div className="flex items-center justify-center h-64 text-gray-500">
          <p>Bu dönem için kategori verisi bulunamadı</p>
        </div>
        <div className="mt-4 text-center">
          <div className="flex items-center justify-center space-x-1 text-sm text-gray-500">
            <Calendar className="h-4 w-4" />
            <span>{monthNames[selectedMonth - 1]} {selectedYear}</span>
          </div>
        </div>
      </div>
    );
  }

  // Modern gradient color palette
  const colors = [
    "#6366F1", // indigo
    "#EC4899", // pink
    "#10B981", // emerald
    "#F59E0B", // amber
    "#8B5CF6", // violet
    "#06B6D4", // cyan
    "#F97316", // orange
    "#84CC16", // lime
  ];

  const gradientColors = [
    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
    "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
  ];

  const chartData = {
    labels: categoryData.data.categories.map((item) => item.category),
    datasets: [
      {
        data: categoryData.data.categories.map((item) => item.total),
        backgroundColor: colors.slice(0, categoryData.data.categories.length),
        borderColor: colors.slice(0, categoryData.data.categories.length),
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
          font: {
            size: window.innerWidth < 640 ? 10 : 12,
            weight: '500' as const,
          },
          color: '#374151',
          generateLabels: function(chart: any) {
            const data = chart.data;
            if (data.labels.length && data.datasets.length) {
              return data.labels.map((label: string, i: number) => {
                const value = data.datasets[0].data[i];
                const total = data.datasets[0].data.reduce((a: number, b: number) => a + b, 0);
                const percentage = ((value / total) * 100).toFixed(1);
                return {
                  text: `${label} (${percentage}%)`,
                  fillStyle: data.datasets[0].backgroundColor[i],
                  strokeStyle: data.datasets[0].backgroundColor[i],
                  lineWidth: 0,
                  pointStyle: 'circle',
                  hidden: false,
                  index: i
                };
              });
            }
            return [];
          }
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          label: function(context: any) {
            const label = context.label || '';
            const value = context.parsed;
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ${new Intl.NumberFormat('tr-TR', {
              style: 'currency',
              currency: 'TRY',
            }).format(value)} (${percentage}%)`;
          }
        }
      }
    },
    animation: {
      animateRotate: true,
      animateScale: true,
      duration: 1000,
      easing: 'easeInOutQuart' as const,
    },
    elements: {
      arc: {
        borderWidth: 3,
        borderColor: '#ffffff',
        hoverBorderWidth: 4,
        hoverBorderColor: '#ffffff',
      }
    },
    cutout: '60%',
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-6 hover:shadow-2xl transition-all duration-300">
      {renderDateControls()}
      
      {/* Chart Container with Glass Effect */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 rounded-xl blur-sm"></div>
        <div className="relative bg-white/80 backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-white/30">
          <div className="h-64 sm:h-72">
            <DoughnutChart data={chartData} options={options} />
          </div>
        </div>
      </div>
      
      {/* Enhanced Period Info */}
      <div className="mt-6">
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <PieChart className="h-4 w-4 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">
                  {monthNames[selectedMonth - 1]} {selectedYear}
                </p>
                <p className="text-xs text-gray-500">
                  Kategori Dağılımı
                </p>
              </div>
            </div>
            
            {categoryData?.success && categoryData.data?.totalAmount && (
              <div className="text-right">
                <div className="flex items-center space-x-1">
                  <TrendingUp className="h-4 w-4 text-emerald-600" />
                  <span className="text-lg font-bold text-gray-900">
                    {new Intl.NumberFormat('tr-TR', {
                      style: 'currency',
                      currency: 'TRY',
                    }).format(categoryData.data.totalAmount)}
                  </span>
                </div>
                <p className="text-xs text-gray-500">Toplam Harcama</p>
              </div>
            )}
          </div>
          
          {/* Category Count */}
          {categoryData?.success && categoryData.data?.categories && (
            <div className="mt-3 pt-3 border-t border-indigo-200">
              <div className="flex items-center justify-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
                  <span className="text-gray-600">
                    {categoryData.data.categories.length} kategori
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                  <span className="text-gray-600">
                    {categoryData.data.categories.reduce((sum, cat) => sum + (cat.count || 0), 0)} harcama
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
