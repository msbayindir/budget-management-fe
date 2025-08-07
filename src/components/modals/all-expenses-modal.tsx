'use client';

import { useState } from 'react';
import { X, Eye, Edit, Trash2, Search, Filter } from 'lucide-react';
import { useExpenses, useDeleteExpense } from '@/lib/hooks/use-expenses';
import { Expense } from '@/lib/types';
import { EditExpenseModal } from '@/components/modals/edit-expense-modal';
import { showDeleteConfirm, showSuccess, showError } from '@/lib/utils/swal';

interface AllExpensesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AllExpensesModal({ isOpen, onClose }: AllExpensesModalProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  
  const { data: expensesData, isLoading } = useExpenses({
    page: currentPage,
    limit: 10,
    search: searchTerm || undefined,
    category: selectedCategory || undefined,
  });

  const deleteExpenseMutation = useDeleteExpense();

  const categories = [
    'Yemek',
    'Ulaşım',
    'Alışveriş',
    'Sağlık',
    'Eğlence',
    'Faturalar',
    'Diğer',
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('tr-TR');
  };

  const handleDelete = async (id: string, expenseName?: string) => {
    const result = await showDeleteConfirm(expenseName || 'Bu harcama');
    
    if (result.isConfirmed) {
      try {
        await deleteExpenseMutation.mutateAsync(id);
        showSuccess('Başarılı!', 'Harcama başarıyla silindi.');
      } catch (error) {
        console.error('Error deleting expense:', error);
        showError('Hata!', 'Harcama silinirken bir hata oluştu.');
      }
    }
  };

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
  };

  const handleEditClose = () => {
    setEditingExpense(null);
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
        />

        {/* Modal Content */}
        <div className="flex min-h-full items-center justify-center p-4">
          <div className="relative bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <div className="bg-gray-100 p-2 rounded-lg">
                  <Eye className="h-5 w-5 text-gray-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Tüm Harcamalar
                </h3>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Filters */}
            <div className="p-6 border-b border-gray-200 bg-gray-50">
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Search */}
                <div className="flex-1">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900 placeholder-gray-400"
                      placeholder="Harcama ara..."
                    />
                  </div>
                </div>

                {/* Category Filter */}
                <div className="sm:w-48">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Filter className="h-4 w-4 text-gray-400" />
                    </div>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                    >
                      <option value="">Tüm Kategoriler</option>
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-96">
              {isLoading ? (
                <div className="flex items-center justify-center h-32">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                </div>
              ) : expensesData?.success && expensesData.data?.expenses?.length ? (
                <div className="space-y-3">
                  {expensesData.data.expenses.map((expense) => (
                    <div
                      key={expense.id}
                      className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <div>
                              <h4 className="font-medium text-gray-900">{expense.title}</h4>
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full text-xs">
                                  {expense.category}
                                </span>
                                <span>{formatDate(expense.date)}</span>
                              </div>
                              {expense.description && (
                                <p className="text-sm text-gray-600 mt-1">{expense.description}</p>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">
                              {formatCurrency(expense.amount)}
                            </p>
                          </div>
                          
                          <div className="flex space-x-1">
                            <button
                              onClick={() => handleEdit(expense)}
                              className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-colors"
                              title="Düzenle"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(expense.id, expense.description)}
                              disabled={deleteExpenseMutation.isPending}
                              className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors disabled:opacity-50"
                              title="Sil"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex items-center justify-center h-32 text-gray-500">
                  <p>Harcama bulunamadı</p>
                </div>
              )}
            </div>

            {/* Pagination */}
            {expensesData?.success && expensesData.data?.pagination && expensesData.data.pagination.totalPages > 1 && (
              <div className="p-6 border-t border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Sayfa {expensesData.data.pagination.currentPage} / {expensesData.data.pagination.totalPages}
                  </p>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setCurrentPage(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Önceki
                    </button>
                    <button
                      onClick={() => setCurrentPage(currentPage + 1)}
                      disabled={currentPage === expensesData.data.pagination.totalPages}
                      className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Sonraki
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {editingExpense && (
        <EditExpenseModal
          isOpen={!!editingExpense}
          onClose={handleEditClose}
          expense={editingExpense}
        />
      )}
    </>
  );
}
