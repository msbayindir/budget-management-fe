"use client";

import { useState } from 'react';
import { useCategoryAnalytics } from "@/lib/hooks/use-expenses";
import { DoughnutChart } from "@/components/ui/chart";
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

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
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-lg font-semibold text-gray-900">
        Kategori Dağılımı
      </h3>
      
      {/* Date Controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={handlePreviousMonth}
          className="p-1 hover:bg-gray-100 rounded transition-colors"
          disabled={isLoading}
        >
          <ChevronLeft className="h-4 w-4 text-gray-600" />
        </button>
        
        <div className="flex items-center space-x-1">
          <select
            value={selectedMonth}
            onChange={handleMonthChange}
            className="text-sm border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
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
            className="text-sm border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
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
          className="p-1 hover:bg-gray-100 rounded transition-colors"
          disabled={isLoading}
        >
          <ChevronRight className="h-4 w-4 text-gray-600" />
        </button>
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

  const colors = [
    "#3B82F6", // blue
    "#EF4444", // red
    "#10B981", // green
    "#F59E0B", // yellow
    "#8B5CF6", // purple
    "#F97316", // orange
    "#06B6D4", // cyan
    "#84CC16", // lime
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
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      {renderDateControls()}
      
      <div className="h-64">
        <DoughnutChart data={chartData} options={options} />
      </div>
      
      {/* Period Info */}
      <div className="mt-4 text-center">
        <div className="flex items-center justify-center space-x-1 text-sm text-gray-500">
          <Calendar className="h-4 w-4" />
          <span>{monthNames[selectedMonth - 1]} {selectedYear}</span>
          {categoryData?.success && categoryData.data?.totalAmount && (
            <span className="ml-2 px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">
              Toplam: {new Intl.NumberFormat('tr-TR', {
                style: 'currency',
                currency: 'TRY',
              }).format(categoryData.data.totalAmount)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
