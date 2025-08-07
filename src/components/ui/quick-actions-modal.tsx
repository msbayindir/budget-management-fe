'use client';

import { useState } from 'react';
import { Plus, Eye, X, Zap } from 'lucide-react';
import { NewExpenseModal } from '@/components/modals/new-expense-modal';
import { AllExpensesModal } from '@/components/modals/all-expenses-modal';

interface QuickActionsModalProps {
  trigger?: React.ReactNode;
}

export function QuickActionsModal({ trigger }: QuickActionsModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showNewExpense, setShowNewExpense] = useState(false);
  const [showAllExpenses, setShowAllExpenses] = useState(false);

  const handleNewExpense = () => {
    setIsOpen(false);
    setShowNewExpense(true);
  };

  const handleViewExpenses = () => {
    setIsOpen(false);
    setShowAllExpenses(true);
  };

  const defaultTrigger = (
    <button
      onClick={() => setIsOpen(true)}
      className="inline-flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-sm"
    >
      <Zap className="h-4 w-4" />
      <span>Hızlı İşlemler</span>
    </button>
  );

  return (
    <>
      {/* Trigger Button */}
      <div onClick={() => setIsOpen(true)}>
        {trigger || defaultTrigger}
      </div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal Content */}
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative bg-white rounded-xl shadow-xl max-w-md w-full p-6 transform transition-all">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <div className="bg-indigo-100 p-2 rounded-lg">
                    <Zap className="h-5 w-5 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Hızlı İşlemler
                  </h3>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                {/* New Expense */}
                <button
                  onClick={handleNewExpense}
                  className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-indigo-50 to-indigo-100 rounded-lg hover:from-indigo-100 hover:to-indigo-200 transition-all duration-200 group"
                >
                  <div className="bg-indigo-600 p-2 rounded-lg group-hover:scale-110 transition-transform">
                    <Plus className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <h4 className="font-medium text-gray-900">Yeni Harcama Ekle</h4>
                    <p className="text-sm text-gray-600">Hızlıca yeni bir harcama kaydı oluşturun</p>
                  </div>
                </button>

                {/* View Expenses */}
                <button
                  onClick={handleViewExpenses}
                  className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg hover:from-gray-100 hover:to-gray-200 transition-all duration-200 group"
                >
                  <div className="bg-gray-600 p-2 rounded-lg group-hover:scale-110 transition-transform">
                    <Eye className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <h4 className="font-medium text-gray-900">Tüm Harcamaları Görüntüle</h4>
                    <p className="text-sm text-gray-600">Harcama listesini inceleyin ve düzenleyin</p>
                  </div>
                </button>
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-500 text-center">
                  Bu işlemler size zaman kazandırmak için tasarlandı
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <NewExpenseModal 
        isOpen={showNewExpense} 
        onClose={() => setShowNewExpense(false)} 
      />
      
      <AllExpensesModal 
        isOpen={showAllExpenses} 
        onClose={() => setShowAllExpenses(false)} 
      />
    </>
  );
}
