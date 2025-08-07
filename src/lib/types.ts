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
  amount: number;
  category: string;
  description?: string;
  date?: string;
}

export interface UpdateExpenseDto {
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

// PDF Report Types
export interface MonthlyPdfReportData {
  reportInfo: {
    generatedAt: string;
    period: {
      year: number;
      month: number;
      monthName: string;
      startDate: string;
      endDate: string;
    };
    user: {
      name: string;
      email: string;
    };
  };
  summary: {
    totalAmount: number;
    totalTransactions: number;
    averageTransaction: number;
    highestTransaction: number;
    lowestTransaction: number;
    previousMonthTotal: number;
    monthOverMonthChange: number;
    monthOverMonthPercentage: number;
  };
  categoryBreakdown: {
    category: string;
    total: number;
    count: number;
    average: number;
    percentage: number;
  }[];
  weeklyBreakdown: {
    week: number;
    startDate: string;
    endDate: string;
    total: number;
    count: number;
    expenses: number;
  }[];
  dailySpending: {
    date: string;
    total: number;
    count: number;
  }[];
  topExpenses: {
    id: string;
    amount: number;
    category: string;
    description: string;
    date: string;
  }[];
  allExpenses: {
    id: string;
    amount: number;
    category: string;
    description: string;
    date: string;
    createdAt: string;
  }[];
  insights: {
    mostExpensiveCategory: string;
    mostFrequentCategory: string;
    averageDailySpending: number;
    spendingTrend: string;
  };
}

export interface MonthlyPdfReportResponse {
  success: boolean;
  message: string;
  data: MonthlyPdfReportData;
  timestamp: string;
}
