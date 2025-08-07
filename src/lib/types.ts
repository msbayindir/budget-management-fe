export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    accessToken: string;
    refreshToken: string;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  name?: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  description?: string;
  date: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExpenseDto {
  title: string;
  amount: number;
  category: string;
  description?: string;
  date?: string;
}

export interface UpdateExpenseDto {
  title?: string;
  amount?: number;
  category?: string;
  description?: string;
  date?: string;
}

export interface ExpenseQueryParams {
  category?: string;
  search?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}

export interface ExpensesResponse {
  success: boolean;
  message: string;
  data: {
    expenses: Expense[];
    pagination: {
      currentPage: number;
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

export interface MonthlyAnalytics {
  month: number;
  year: number;
  total: number;
  count: number;
}

export interface CategoryAnalytics {
  category: string;
  total: number;
  count: number;
  percentage: number;
}

export interface CategoryAnalyticsResponse {
  success: boolean;
  message: string;
  data: {
    categories: CategoryAnalytics[];
    totalAmount: number;
    period: string;
  };
}

export interface TopCategoryResponse {
  success: boolean;
  message: string;
  data: {
    category: string;
    total: number;
    count: number;
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
}
