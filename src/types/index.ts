export interface AnalyticsData {
  totalRevenue: number;
  activeUsers: number;
  conversionRate: number;
  averageOrderValue: number;
  revenueGrowth: number;
  userGrowth: number;
}

export interface ChartDataPoint {
  label: string;
  value: number;
}

export interface RevenueData {
  date: string;
  revenue: number;
  orders: number;
}

export interface UserData {
  date: string;
  users: number;
  newUsers: number;
}

export interface CategoryData {
  category: string;
  value: number;
  percentage: number;
}

export interface DateRange {
  startDate: Date;
  endDate: Date;
}

export type TimeFrame = '7d' | '30d' | '90d' | 'custom';

export interface FilterOptions {
  timeFrame: TimeFrame;
  dateRange?: DateRange;
  category?: string;
  status?: string;
}
