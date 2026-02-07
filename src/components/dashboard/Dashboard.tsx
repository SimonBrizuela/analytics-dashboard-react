import React, { useState, useEffect } from 'react';
import { StatCard } from './StatCard';
import { LineChart } from '../charts/LineChart';
import { BarChart } from '../charts/BarChart';
import { PieChart } from '../charts/PieChart';
import { DoughnutChart } from '../charts/DoughnutChart';
import { mockAnalyticsData, mockRevenueData, mockUserData, mockCategoryData } from '../../services/mockData';
import { FiDollarSign, FiUsers, FiTrendingUp, FiShoppingCart } from 'react-icons/fi';

export const Dashboard: React.FC = () => {
  const [analytics, setAnalytics] = useState(mockAnalyticsData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setAnalytics(mockAnalyticsData);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Analytics Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Real-time business metrics and insights
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Revenue"
            value={`$${analytics.totalRevenue.toLocaleString()}`}
            change={analytics.revenueGrowth}
            icon={<FiDollarSign className="w-6 h-6" />}
            color="blue"
          />
          <StatCard
            title="Active Users"
            value={analytics.activeUsers.toLocaleString()}
            change={analytics.userGrowth}
            icon={<FiUsers className="w-6 h-6" />}
            color="green"
          />
          <StatCard
            title="Conversion Rate"
            value={`${analytics.conversionRate}%`}
            change={0.4}
            icon={<FiTrendingUp className="w-6 h-6" />}
            color="purple"
          />
          <StatCard
            title="Avg Order Value"
            value={`$${analytics.averageOrderValue}`}
            change={5.2}
            icon={<FiShoppingCart className="w-6 h-6" />}
            color="orange"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-card p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Revenue Trend
            </h2>
            <div className="h-80">
              <LineChart data={mockRevenueData} />
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-card p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              User Growth
            </h2>
            <div className="h-80">
              <BarChart data={mockUserData} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-card p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Sales by Category
            </h2>
            <div className="h-80">
              <PieChart data={mockCategoryData} />
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-card p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Revenue Distribution
            </h2>
            <div className="h-80">
              <DoughnutChart data={mockCategoryData} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
