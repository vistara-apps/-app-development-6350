import React, { useState } from 'react';
import { Plus, Video, BookOpen, BarChart3, DollarSign, Users, Eye } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useVideo } from '../contexts/VideoContext';
import VideoCard from '../components/VideoCard';
import CourseCard from '../components/CourseCard';
import UploadModal from '../components/UploadModal';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [uploadModalType, setUploadModalType] = useState(null);
  const { user } = useAuth();
  const { videos, courses, loading } = useVideo();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-text-secondary">Please sign in to access your dashboard.</p>
      </div>
    );
  }

  const userVideos = videos.filter(v => v.userId === user.userId);
  const userCourses = courses.filter(c => c.userId === user.userId);
  
  const stats = {
    totalVideos: userVideos.length,
    totalViews: userVideos.reduce((sum, v) => sum + (v.views || 0), 0),
    totalEarnings: userCourses.reduce((sum, c) => sum + (c.price * (c.studentCount || 0)), 0),
    totalStudents: userCourses.reduce((sum, c) => sum + (c.studentCount || 0), 0)
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'videos', label: 'Videos', icon: Video },
    { id: 'courses', label: 'Courses', icon: BookOpen }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">Dashboard</h1>
            <p className="text-text-secondary">Welcome back, {user.email}</p>
          </div>
          
          <div className="flex space-x-3 mt-4 sm:mt-0">
            <button
              onClick={() => setUploadModalType('video')}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Upload Video</span>
            </button>
            <button
              onClick={() => setUploadModalType('course')}
              className="btn-outline flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Create Course</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">Total Videos</p>
                <p className="text-2xl font-bold text-text-primary">{stats.totalVideos}</p>
              </div>
              <Video className="h-8 w-8 text-primary-600" />
            </div>
          </div>
          
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">Total Views</p>
                <p className="text-2xl font-bold text-text-primary">{stats.totalViews.toLocaleString()}</p>
              </div>
              <Eye className="h-8 w-8 text-primary-600" />
            </div>
          </div>
          
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">Total Earnings</p>
                <p className="text-2xl font-bold text-text-primary">${stats.totalEarnings}</p>
              </div>
              <DollarSign className="h-8 w-8 text-primary-600" />
            </div>
          </div>
          
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm">Students</p>
                <p className="text-2xl font-bold text-text-primary">{stats.totalStudents}</p>
              </div>
              <Users className="h-8 w-8 text-primary-600" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border mb-8">
          <div className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-3 px-1 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-text-secondary hover:text-text-primary'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Recent Videos */}
            <div>
              <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Videos</h2>
              {userVideos.length > 0 ? (
                <div className="video-grid">
                  {userVideos.slice(0, 3).map((video) => (
                    <VideoCard key={video.videoId} video={video} />
                  ))}
                </div>
              ) : (
                <div className="card p-8 text-center">
                  <Video className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-text-primary mb-2">No videos yet</h3>
                  <p className="text-text-secondary mb-4">Upload your first video to get started</p>
                  <button
                    onClick={() => setUploadModalType('video')}
                    className="btn-primary"
                  >
                    Upload Video
                  </button>
                </div>
              )}
            </div>

            {/* Recent Courses */}
            <div>
              <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Courses</h2>
              {userCourses.length > 0 ? (
                <div className="course-grid">
                  {userCourses.slice(0, 3).map((course) => (
                    <CourseCard 
                      key={course.courseId} 
                      course={course} 
                      videoCount={course.videos?.length || 0} 
                    />
                  ))}
                </div>
              ) : (
                <div className="card p-8 text-center">
                  <BookOpen className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-text-primary mb-2">No courses yet</h3>
                  <p className="text-text-secondary mb-4">Create your first course to organize your content</p>
                  <button
                    onClick={() => setUploadModalType('course')}
                    className="btn-primary"
                  >
                    Create Course
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'videos' && (
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-6">All Videos</h2>
            {userVideos.length > 0 ? (
              <div className="video-grid">
                {userVideos.map((video) => (
                  <VideoCard key={video.videoId} video={video} />
                ))}
              </div>
            ) : (
              <div className="card p-8 text-center">
                <Video className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">No videos uploaded</h3>
                <p className="text-text-secondary mb-4">Start by uploading your first educational video</p>
                <button
                  onClick={() => setUploadModalType('video')}
                  className="btn-primary"
                >
                  Upload Video
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'courses' && (
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-6">All Courses</h2>
            {userCourses.length > 0 ? (
              <div className="course-grid">
                {userCourses.map((course) => (
                  <CourseCard 
                    key={course.courseId} 
                    course={course} 
                    videoCount={course.videos?.length || 0} 
                  />
                ))}
              </div>
            ) : (
              <div className="card p-8 text-center">
                <BookOpen className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">No courses created</h3>
                <p className="text-text-secondary mb-4">Organize your videos into structured learning paths</p>
                <button
                  onClick={() => setUploadModalType('course')}
                  className="btn-primary"
                >
                  Create Course
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Upload Modal */}
      <UploadModal
        isOpen={!!uploadModalType}
        onClose={() => setUploadModalType(null)}
        type={uploadModalType}
      />
    </div>
  );
};

export default Dashboard;