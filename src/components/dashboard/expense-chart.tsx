"use client";

import { useCategoryAnalytics } from "@/lib/hooks/use-expenses";
import { DoughnutChart } from "@/components/ui/chart";

export function ExpenseChart() {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1;

  const {
    data: categoryData,
    isLoading,
    error,
  } = useCategoryAnalytics(currentYear, currentMonth);

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Kategori Dağılımı
        </h3>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      </div>
    );
  }

  if (
    error ||
    !categoryData?.success ||
    !categoryData.data?.categories?.length
  ) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Kategori Dağılımı
        </h3>
        <div className="flex items-center justify-center h-64 text-gray-500">
          <p>Bu ay için kategori verisi bulunamadı</p>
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
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Kategori Dağılımı ({currentMonth}/{currentYear})
      </h3>
      <div className="h-64">
        <DoughnutChart data={chartData} options={options} />
      </div>
    </div>
  );
}
