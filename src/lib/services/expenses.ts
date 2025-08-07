import api from '../api';
import {
  Expense,
  CreateExpenseDto,
  UpdateExpenseDto,
  ExpenseQueryParams,
  ExpensesResponse,
  MonthlyAnalytics,
  CategoryAnalytics,
  CategoryAnalyticsResponse,
  TopCategoryResponse,
  ApiResponse,
  MonthlyPdfReportResponse,
} from '../types';

export const expenseService = {
  // CRUD Operations
  createExpense: async (data: CreateExpenseDto): Promise<ApiResponse<Expense>> => {
    const response = await api.post('/api/expenses', data);
    return response.data;
  },

  getExpenses: async (params?: ExpenseQueryParams): Promise<ExpensesResponse> => {
    const response = await api.get('/api/expenses', { params });
    return response.data;
  },

  getExpenseById: async (id: string): Promise<ApiResponse<Expense>> => {
    const response = await api.get(`/api/expenses/${id}`);
    return response.data;
  },

  updateExpense: async (id: string, data: UpdateExpenseDto): Promise<ApiResponse<Expense>> => {
    const response = await api.put(`/api/expenses/${id}`, data);
    return response.data;
  },

  deleteExpense: async (id: string): Promise<ApiResponse> => {
    const response = await api.delete(`/api/expenses/${id}`);
    return response.data;
  },

  // Analytics
  getMonthlyAnalytics: async (year?: number, month?: number): Promise<ApiResponse<MonthlyAnalytics>> => {
    const params = { year, month };
    const response = await api.get('/api/expenses/analytics/monthly', { params });
    return response.data;
  },

  getCategoryAnalytics: async (year?: number, month?: number): Promise<CategoryAnalyticsResponse> => {
    const params = { year, month };
    const response = await api.get('/api/expenses/analytics/categories', { params });
    return response.data;
  },

  getTopCategory: async (year?: number, month?: number): Promise<TopCategoryResponse> => {
    const params = { year, month };
    const response = await api.get('/api/expenses/analytics/top-category', { params });
    return response.data;
  },

  // Export
  exportToCsv: async (params?: ExpenseQueryParams): Promise<Blob> => {
    const response = await api.get('/api/expenses/export/csv', {
      params,
      responseType: 'blob', // Important for file download
    });
    return response.data;
  },

  // PDF Report
  getMonthlyPdfReport: async (year: number, month: number): Promise<MonthlyPdfReportResponse> => {
    const params = { year, month };
    const response = await api.get('/api/expenses/reports/monthly-pdf', { params });
    return response.data;
  },
};
