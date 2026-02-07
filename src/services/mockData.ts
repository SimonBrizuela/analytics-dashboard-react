import { AnalyticsData, RevenueData, UserData, CategoryData } from '../types';

export const mockAnalyticsData: AnalyticsData = {
  totalRevenue: 125750.50,
  activeUsers: 8234,
  conversionRate: 3.24,
  averageOrderValue: 89.99,
  revenueGrowth: 12.5,
  userGrowth: 8.3
};

export const mockRevenueData: RevenueData[] = [
  { date: '2024-01-01', revenue: 12500, orders: 145 },
  { date: '2024-01-02', revenue: 15200, orders: 178 },
  { date: '2024-01-03', revenue: 13800, orders: 156 },
  { date: '2024-01-04', revenue: 16500, orders: 192 },
  { date: '2024-01-05', revenue: 14200, orders: 165 },
  { date: '2024-01-06', revenue: 18900, orders: 215 },
  { date: '2024-01-07', revenue: 17600, orders: 201 }
];

export const mockUserData: UserData[] = [
  { date: '2024-01-01', users: 1200, newUsers: 85 },
  { date: '2024-01-02', users: 1350, newUsers: 92 },
  { date: '2024-01-03', users: 1180, newUsers: 78 },
  { date: '2024-01-04', users: 1420, newUsers: 105 },
  { date: '2024-01-05', users: 1290, newUsers: 88 },
  { date: '2024-01-06', users: 1560, newUsers: 118 },
  { date: '2024-01-07', users: 1480, newUsers: 112 }
];

export const mockCategoryData: CategoryData[] = [
  { category: 'Electronics', value: 45250, percentage: 36 },
  { category: 'Clothing', value: 32100, percentage: 25.5 },
  { category: 'Home & Garden', value: 25800, percentage: 20.5 },
  { category: 'Sports', value: 15600, percentage: 12.4 },
  { category: 'Books', value: 7000, percentage: 5.6 }
];
