import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { expenseService } from '../services/expenses';
import { CreateExpenseDto, UpdateExpenseDto, ExpenseQueryParams } from '../types';

export const useExpenses = (params?: ExpenseQueryParams) => {
  return useQuery({
    queryKey: ['expenses', params],
    queryFn: () => expenseService.getExpenses(params),
  });
};

export const useExpense = (id: string) => {
  return useQuery({
    queryKey: ['expense', id],
    queryFn: () => expenseService.getExpenseById(id),
    enabled: !!id,
  });
};

export const useCreateExpense = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateExpenseDto) => expenseService.createExpense(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      queryClient.invalidateQueries({ queryKey: ['monthly-analytics'] });
      queryClient.invalidateQueries({ queryKey: ['category-analytics'] });
      queryClient.invalidateQueries({ queryKey: ['top-category'] });
    },
  });
};

export const useUpdateExpense = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateExpenseDto }) =>
      expenseService.updateExpense(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      queryClient.invalidateQueries({ queryKey: ['expense'] });
      queryClient.invalidateQueries({ queryKey: ['monthly-analytics'] });
      queryClient.invalidateQueries({ queryKey: ['category-analytics'] });
      queryClient.invalidateQueries({ queryKey: ['top-category'] });
    },
  });
};

export const useDeleteExpense = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => expenseService.deleteExpense(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] });
      queryClient.invalidateQueries({ queryKey: ['monthly-analytics'] });
      queryClient.invalidateQueries({ queryKey: ['category-analytics'] });
      queryClient.invalidateQueries({ queryKey: ['top-category'] });
    },
  });
};

export const useMonthlyAnalytics = (year?: number, month?: number) => {
  return useQuery({
    queryKey: ['monthly-analytics', year, month],
    queryFn: () => expenseService.getMonthlyAnalytics(year, month),
  });
};

export const useCategoryAnalytics = (year?: number, month?: number) => {
  return useQuery({
    queryKey: ['category-analytics', year, month],
    queryFn: () => expenseService.getCategoryAnalytics(year, month),
  });
};

export const useTopCategory = (year?: number, month?: number) => {
  return useQuery({
    queryKey: ['top-category', year, month],
    queryFn: () => expenseService.getTopCategory(year, month),
  });
};

export const useExportCsv = () => {
  return useMutation({
    mutationFn: (params?: ExpenseQueryParams) => expenseService.exportToCsv(params),
  });
};

export const useMonthlyPdfReport = () => {
  return useMutation({
    mutationFn: ({ year, month }: { year: number; month: number }) => 
      expenseService.getMonthlyPdfReport(year, month),
  });
};
