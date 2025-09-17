import React from 'react';
import { useApp } from '../context/AppContext';
import { Play, Users, DollarSign, TrendingUp, Video, BookOpen, Eye } from 'lucide-react';

export default function Dashboard() {
  const { state } = useApp();
  const { videos, courses, user } = state;

  const stats = [
    {
      title: 'Total Videos',
      value: videos.length,
      icon: Video,
      change: '+12%',
      color: 'text-blue-600'
    },
    {
      title: 'Total Views',
      value: videos.reduce((sum, video) => sum + video.views, 0).toLocaleString(),
      icon: Eye,
      change: '+25%',
      color: 'text-green-600'
    },
    {
      title: 'Active Courses',
      value: courses.length,
      icon: BookOpen,
      change: '+8%',
      color: 'text-purple-600'
    },
    {
      title: 'Monthly Revenue',
      value: '$1,247',
      icon: DollarSign,
      change: '+15%',
      color: 'text-emerald-600'
    }
  ];

  const recentVideos = videos.slice(-3);

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">
          Welcome back! 👋
        </h1>
        <p className="text-text-secondary">
          Here's what's happening with your educational content today.
        </p>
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
              <div className={`p-3 rounded-lg bg-gray-50`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Videos */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Videos</h3>
          <div className="space-y-4">
            {recentVideos.map((video) => (
              <div key={video.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-16 h-12 bg-gray-200 rounded flex items-center justify-center">
                  <Play className="w-4 h-4 text-gray-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-text-primary truncate">
                    {video.title}
                  </h4>
                  <p className="text-xs text-text-secondary">
                    {video.views} views • {video.duration}
                  </p>
                </div>
                <div className={`px-2 py-1 rounded text-xs font-medium ${
                  video.status === 'processed' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {video.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full btn-primary text-left flex items-center space-x-3">
              <Video className="w-5 h-5" />
              <span>Upload New Video</span>
            </button>
            <button className="w-full btn-secondary text-left flex items-center space-x-3">
              <BookOpen className="w-5 h-5" />
              <span>Create Course</span>
            </button>
            <button className="w-full btn-secondary text-left flex items-center space-x-3">
              <TrendingUp className="w-5 h-5" />
              <span>View Analytics</span>
            </button>
            <button className="w-full btn-secondary text-left flex items-center space-x-3">
              <Users className="w-5 h-5" />
              <span>Manage Subscribers</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}