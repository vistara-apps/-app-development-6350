import React from 'react';
import { useApp } from '../context/AppContext';
import { TrendingUp, Eye, Users, DollarSign, Play, Calendar } from 'lucide-react';

export default function Analytics() {
  const { state } = useApp();
  const { videos, courses } = state;

  // Mock analytics data
  const analyticsData = {
    totalViews: videos.reduce((sum, video) => sum + video.views, 0),
    totalRevenue: 1247,
    conversionRate: 12.5,
    avgWatchTime: '8:45',
    topVideo: videos.reduce((top, video) => video.views > top.views ? video : top, videos[0]),
    recentActivity: [
      { type: 'view', video: 'React Fundamentals', user: 'john@example.com', time: '2 hours ago' },
      { type: 'purchase', course: 'Complete React Mastery', user: 'jane@example.com', time: '4 hours ago' },
      { type: 'view', video: 'Advanced Hooks', user: 'bob@example.com', time: '6 hours ago' },
    ]
  };

  const stats = [
    {
      title: 'Total Views',
      value: analyticsData.totalViews.toLocaleString(),
      icon: Eye,
      change: '+23%',
      color: 'text-blue-600'
    },
    {
      title: 'Monthly Revenue',
      value: `$${analyticsData.totalRevenue}`,
      icon: DollarSign,
      change: '+15%',
      color: 'text-green-600'
    },
    {
      title: 'Conversion Rate',
      value: `${analyticsData.conversionRate}%`,
      icon: TrendingUp,
      change: '+3.2%',
      color: 'text-purple-600'
    },
    {
      title: 'Avg. Watch Time',
      value: analyticsData.avgWatchTime,
      icon: Play,
      change: '+12%',
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Analytics</h1>
        <p className="text-text-secondary">Track your content performance and revenue</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                <p className={`text-sm ${stat.color} mt-1`}>{stat.change} from last month</p>
              </div>
              <div className="p-3 rounded-lg bg-gray-50">
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Views Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Views Over Time</h3>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-text-secondary">Chart visualization would go here</p>
              <p className="text-sm text-text-secondary">Integration with charting library needed</p>
            </div>
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Revenue Breakdown</h3>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <DollarSign className="w-12 h-12 text-gray-300 mx-auto mb-2" />
              <p className="text-text-secondary">Revenue chart would go here</p>
              <p className="text-sm text-text-secondary">Shows subscription vs one-time payments</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performing Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Videos */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Top Performing Videos</h3>
          <div className="space-y-4">
            {videos.sort((a, b) => b.views - a.views).slice(0, 5).map((video, index) => (
              <div key={video.id} className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-text-primary truncate">
                    {video.title}
                  </h4>
                  <p className="text-xs text-text-secondary">
                    {video.views} views • {video.duration}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-text-primary">{video.views}</div>
                  <div className="text-xs text-text-secondary">views</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {analyticsData.recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'purchase' ? 'bg-green-500' : 'bg-blue-500'
                }`}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text-primary">
                    <span className="font-medium">{activity.user}</span>
                    {activity.type === 'purchase' ? ' purchased ' : ' watched '}
                    <span className="font-medium">
                      {activity.video || activity.course}
                    </span>
                  </p>
                  <p className="text-xs text-text-secondary">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}