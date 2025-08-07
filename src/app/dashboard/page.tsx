'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/contexts/auth-context';
import { useMonthlyAnalytics, useTopCategory, useCategoryAnalytics, useExportCsv, useMonthlyPdfReport } from '@/lib/hooks/use-expenses';
import { Navbar } from '@/components/layout/navbar';
import { StatsCard } from '@/components/dashboard/stats-card';
import { ExpenseChart } from '@/components/dashboard/expense-chart';
import { NewExpenseModal } from '@/components/modals/new-expense-modal';
import { AllExpensesModal } from '@/components/modals/all-expenses-modal';
import { TrendingUp, DollarSign, Calendar, Plus, Eye, Download, FileText } from 'lucide-react';
import { downloadCsvFile, generateCsvFilename } from '@/lib/utils/csv-export';
import { downloadPdfReport, generatePdfFilename } from '@/lib/utils/pdf-export';
import { showSuccess, showError, showLoading, closeLoading } from '@/lib/utils/swal';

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
  const { data: categoryData, isLoading: categoryLoading } = useCategoryAnalytics(currentYear, currentMonth);
  const exportCsvMutation = useExportCsv();
  const pdfReportMutation = useMonthlyPdfReport();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  const handleExportCsv = async () => {
    try {
      showLoading('CSV Dışa Aktarılıyor...', 'Harcamalarınız hazırlanıyor...');
      
      const blob = await exportCsvMutation.mutateAsync();
      const filename = generateCsvFilename();
      
      downloadCsvFile(blob, filename);
      closeLoading();
      showSuccess('Başarılı!', 'Harcamalarınız CSV olarak indirildi.');
    } catch (error) {
      closeLoading();
      console.error('CSV export error:', error);
      showError('Hata!', 'CSV dışa aktarımında bir hata oluştu.');
    }
  };

  const handleExportPdf = async () => {
    try {
      showLoading('PDF Raporu Oluşturuluyor...', 'Aylık raporunuz hazırlanıyor...');
      
      const response = await pdfReportMutation.mutateAsync({ 
        year: currentYear, 
        month: currentMonth 
      });
      
      if (response.success) {
        const filename = generatePdfFilename(currentYear, currentMonth);
        downloadPdfReport(response.data, filename);
        closeLoading();
        showSuccess('Başarılı!', 'Aylık raporunuz PDF olarak indirildi.');
      } else {
        throw new Error(response.message || 'PDF raporu oluşturulamadı');
      }
    } catch (error) {
      closeLoading();
      console.error('PDF export error:', error);
      showError('Hata!', 'PDF raporu oluşturulurken bir hata oluştu.');
    }
  };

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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Navbar />
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-100/20 to-purple-100/20"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236366f1' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>
      
      <main className="relative max-w-7xl mx-auto py-4 sm:py-6 px-4 sm:px-6 lg:px-8">
        <div className="sm:px-0">
          <div className="mb-6 sm:mb-8">
            {/* Header */}
            <div className="mb-4">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="mt-1 text-xs sm:text-sm text-gray-600">
                {getMonthName(currentMonth)} {currentYear} ayına ait harcama özetiniz
              </p>
            </div>
            
            {/* Action Buttons - Mobile Optimized */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-3">
              <button
                onClick={() => setShowNewExpense(true)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center space-x-2 bg-indigo-600 text-white px-4 py-3 sm:py-2 rounded-xl hover:bg-indigo-700 transition-colors font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                <Plus className="h-5 w-5 sm:h-4 sm:w-4" />
                <span className="text-sm sm:text-base">Yeni Harcama</span>
              </button>
              
              <button
                onClick={() => setShowAllExpenses(true)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center space-x-2 bg-gray-600 text-white px-4 py-3 sm:py-2 rounded-xl hover:bg-gray-700 transition-colors font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                <Eye className="h-5 w-5 sm:h-4 sm:w-4" />
                <span className="text-sm sm:text-base">Tüm Harcamalar</span>
              </button>
              
              <button
                onClick={handleExportCsv}
                disabled={exportCsvMutation.isPending}
                className="flex-1 sm:flex-none inline-flex items-center justify-center space-x-2 bg-green-600 text-white px-4 py-3 sm:py-2 rounded-xl hover:bg-green-700 transition-colors font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="h-5 w-5 sm:h-4 sm:w-4" />
                <span className="text-sm sm:text-base">
                  {exportCsvMutation.isPending ? 'İndiriliyor...' : 'CSV İndir'}
                </span>
              </button>
              
              <button
                onClick={handleExportPdf}
                disabled={pdfReportMutation.isPending}
                className="flex-1 sm:flex-none inline-flex items-center justify-center space-x-2 bg-red-600 text-white px-4 py-3 sm:py-2 rounded-xl hover:bg-red-700 transition-colors font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FileText className="h-5 w-5 sm:h-4 sm:w-4" />
                <span className="text-sm sm:text-base">
                  {pdfReportMutation.isPending ? 'Oluşturuluyor...' : 'PDF Rapor'}
                </span>
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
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
              value={
                categoryData?.success && categoryData.data?.categories 
                  ? categoryData.data.categories.reduce((sum, cat) => sum + (cat.count || 0), 0).toString()
                  : monthlyData?.success && monthlyData.data?.count !== undefined 
                    ? monthlyData.data.count.toString() 
                    : '0'
              }
              icon={Calendar}
              iconColor="text-purple-600"
              bgColor="bg-purple-100"
              isLoading={monthlyLoading || categoryLoading}
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <ExpenseChart />
            
            {/* Top Category Details - Full Featured Mobile Responsive */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-4 sm:p-6 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                <div className="p-2 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl">
                  <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                    En Çok Harcanan Kategori
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500">Bu ayın detaylı analizi</p>
                </div>
              </div>
              
              {topCategoryLoading ? (
                <div className="flex items-center justify-center h-32 sm:h-40">
                  <div className="relative">
                    <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-emerald-600"></div>
                    <div className="absolute inset-0 animate-ping rounded-full h-6 w-6 sm:h-8 sm:w-8 border border-emerald-400 opacity-20"></div>
                  </div>
                </div>
              ) : topCategoryData?.success && topCategoryData.data ? (
                <div className="space-y-4 sm:space-y-6">
                  {/* Main Category Card */}
                  <div className="relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 rounded-xl blur-sm"></div>
                    <div className="relative bg-white/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/30">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                        <div className="flex items-center space-x-3 sm:space-x-4">
                          <div className="p-2 sm:p-3 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl shadow-lg">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-md flex items-center justify-center">
                              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-emerald-500 rounded-full"></div>
                            </div>
                          </div>
                          <div>
                            <h4 className="text-lg sm:text-xl font-bold text-gray-900">
                              {topCategoryData.data.category || 'Bilinmeyen Kategori'}
                            </h4>
                            <div className="flex items-center space-x-2 mt-1">
                              <div className="flex items-center space-x-1">
                                <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                                <span className="text-xs sm:text-sm text-gray-600">
                                  {topCategoryData.data.count || 0} işlem
                                </span>
                              </div>
                              <span className="text-gray-400">•</span>
                              <span className="text-xs sm:text-sm text-gray-600">
                                Bu ay
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-center sm:text-right">
                          <div className="flex items-center justify-center sm:justify-end space-x-1">
                            <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600" />
                            <span className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                              {formatCurrency(topCategoryData.data.total || 0)}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-gray-500 mt-1">Toplam Harcama</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-3 sm:p-4 border border-blue-100">
                      <div className="flex items-center space-x-2">
                        <div className="p-1 sm:p-1.5 bg-blue-100 rounded-lg">
                          <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-xs sm:text-sm font-medium text-gray-700">İşlem Sayısı</p>
                          <p className="text-base sm:text-lg font-bold text-blue-600">
                            {topCategoryData.data.count || 0}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-3 sm:p-4 border border-purple-100">
                      <div className="flex items-center space-x-2">
                        <div className="p-1 sm:p-1.5 bg-purple-100 rounded-lg">
                          <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-purple-600" />
                        </div>
                        <div>
                          <p className="text-xs sm:text-sm font-medium text-gray-700">Ortalama</p>
                          <p className="text-base sm:text-lg font-bold text-purple-600">
                            {formatCurrency((topCategoryData.data.total || 0) / (topCategoryData.data.count || 1))}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Insight - Mobile Responsive */}
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-3 sm:p-4 border border-amber-100">
                    <div className="flex items-start space-x-2 sm:space-x-3">
                      <div className="p-1 sm:p-1.5 bg-amber-100 rounded-lg mt-0.5">
                        <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-amber-600" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-medium text-amber-800 mb-1">💡 Analiz</p>
                        <p className="text-xs sm:text-sm text-amber-700 leading-relaxed">
                          <strong>{topCategoryData.data.category}</strong> kategorisinde bu ay <strong>{topCategoryData.data.count}</strong> adet harcama yaparak 
                          toplam <strong>{formatCurrency(topCategoryData.data.total || 0)}</strong> harcadınız.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-40 text-gray-500">
                  <div className="p-3 bg-gray-100 rounded-full mb-3">
                    <TrendingUp className="h-6 w-6 text-gray-400" />
                  </div>
                  <p className="text-center">
                    Bu ay için kategori verisi bulunamadı
                  </p>
                  <p className="text-sm text-gray-400 mt-1">
                    Harcama ekleyerek analiz başlatın
                  </p>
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
