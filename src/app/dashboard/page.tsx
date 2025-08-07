'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/contexts/auth-context';
import { useMonthlyAnalytics, useTopCategory } from '@/lib/hooks/use-expenses';
import { Navbar } from '@/components/layout/navbar';
import { StatsCard } from '@/components/dashboard/stats-card';
import { ExpenseChart } from '@/components/dashboard/expense-chart';
import { NewExpenseModal } from '@/components/modals/new-expense-modal';
import { AllExpensesModal } from '@/components/modals/all-expenses-modal';
import { TrendingUp, DollarSign, Calendar, Plus, Eye } from 'lucide-react';

export default function DashboardPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [showNewExpense, setShowNewExpense] = useState(false);
  const [showAllExpenses, setShowAllExpenses] = useState(false);

  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1;

  const { data: monthlyData, isLoading: monthlyLoading } = useMonthlyAnalytics(currentYear, currentMonth);
  const { data: topCategoryData, isLoading: topCategoryLoading } = useTopCategory(currentYear, currentMonth);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
    }).format(amount);
  };

  const getMonthName = (month: number) => {
    const months = [
      'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
      'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
    ];
    return months[month - 1];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="mt-1 text-sm text-gray-600">
                  {getMonthName(currentMonth)} {currentYear} ayına ait harcama özetiniz
                </p>
              </div>
              
              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowNewExpense(true)}
                  className="inline-flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-sm"
                >
                  <Plus className="h-4 w-4" />
                  <span>Yeni Harcama</span>
                </button>
                
                <button
                  onClick={() => setShowAllExpenses(true)}
                  className="inline-flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors font-medium shadow-sm"
                >
                  <Eye className="h-4 w-4" />
                  <span>Tüm Harcamalar</span>
                </button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <StatsCard
              title="Bu Ay Toplam Harcama"
              value={monthlyData?.success && monthlyData.data?.total !== undefined ? formatCurrency(monthlyData.data.total) : '₺0'}
              icon={DollarSign}
              iconColor="text-blue-600"
              bgColor="bg-blue-100"
              isLoading={monthlyLoading}
            />
            
            <StatsCard
              title="En Çok Harcanan Kategori"
              value={topCategoryData?.success && topCategoryData.data?.category ? topCategoryData.data.category : 'Veri yok'}
              icon={TrendingUp}
              iconColor="text-green-600"
              bgColor="bg-green-100"
              isLoading={topCategoryLoading}
            />
            
            <StatsCard
              title="Bu Ay Harcama Sayısı"
              value={monthlyData?.success && monthlyData.data?.count !== undefined ? monthlyData.data.count.toString() : '0'}
              icon={Calendar}
              iconColor="text-purple-600"
              bgColor="bg-purple-100"
              isLoading={monthlyLoading}
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ExpenseChart />
            
            {/* Top Category Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                En Çok Harcanan Kategori Detayı
              </h3>
              {topCategoryLoading ? (
                <div className="flex items-center justify-center h-32">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600"></div>
                </div>
              ) : topCategoryData?.success && topCategoryData.data ? (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">
                          {topCategoryData.data.category || 'Bilinmeyen Kategori'}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {topCategoryData.data.count || 0} harcama
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-indigo-600">
                          {formatCurrency(topCategoryData.data.total || 0)}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500">
                    Bu kategoride bu ay toplam {topCategoryData.data.count || 0} adet harcama yaptınız.
                  </p>
                </div>
              ) : (
                <div className="flex items-center justify-center h-32 text-gray-500">
                  <p>Bu ay için kategori verisi bulunamadı</p>
                </div>
              )}
            </div>
          </div>


        </div>
      </main>
      
      {/* Modals */}
      <NewExpenseModal 
        isOpen={showNewExpense} 
        onClose={() => setShowNewExpense(false)} 
      />
      
      <AllExpensesModal 
        isOpen={showAllExpenses} 
        onClose={() => setShowAllExpenses(false)} 
      />
    </div>
  );
}
