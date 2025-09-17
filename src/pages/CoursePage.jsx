import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Play, Lock, Plus, BookOpen, Users, Clock } from 'lucide-react';
import { useVideo } from '../contexts/VideoContext';
import { useAuth } from '../contexts/AuthContext';
import VideoCard from '../components/VideoCard';

const CoursePage = () => {
  const { courseId } = useParams();
  const [selectedVideo, setSelectedVideo] = useState(null);
  
  const { courses, getVideosByCourse, addVideoToCourse, videos } = useVideo();
  const { user } = useAuth();
  
  const course = courses.find(c => c.courseId === courseId);
  const courseVideos = getVideosByCourse(courseId);
  const isOwner = user && course && course.userId === user.userId;

  if (!course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-4">Course Not Found</h1>
          <Link to="/" className="btn-primary">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  const availableVideos = videos.filter(v => 
    v.userId === user?.userId && 
    !course.videos?.includes(v.videoId)
  );

  const handleAddVideo = (videoId) => {
    addVideoToCourse(courseId, videoId);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link 
          to="/dashboard" 
          className="inline-flex items-center space-x-2 text-text-secondary hover:text-text-primary mb-6"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Dashboard</span>
        </Link>

        {/* Course Header */}
        <div className="card mb-8 overflow-hidden">
          <div className="aspect-video bg-gray-200 relative">
            <img 
              src={course.thumbnailUrl} 
              alt={course.title}
              className="w-full h-full object-cover"
            />
            {course.accessLevel === 'premium' && (
              <div className="absolute top-4 left-4 bg-accent text-white px-3 py-1 rounded-full text-sm flex items-center space-x-1">
                <Lock className="h-4 w-4" />
                <span>Premium Course</span>
              </div>
            )}
            {course.price > 0 && (
              <div className="absolute top-4 right-4 bg-primary-600 text-white px-4 py-2 rounded-md text-lg font-bold">
                ${course.price}
              </div>
            )}
          </div>
          
          <div className="p-8">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1 mb-6 lg:mb-0 lg:pr-8">
                <h1 className="text-3xl font-bold text-text-primary mb-4">
                  {course.title}
                </h1>
                <p className="text-text-secondary text-lg leading-relaxed mb-6">
                  {course.description}
                </p>
                
                <div className="flex flex-wrap gap-6 text-text-secondary">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="h-5 w-5" />
                    <span>{courseVideos.length} videos</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-5 w-5" />
                    <span>{course.studentCount || 0} students</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5" />
                    <span>Created {new Date(course.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              
              {!isOwner && (
                <div className="lg:w-80">
                  <div className="card p-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-text-primary mb-2">
                        ${course.price || 'Free'}
                      </div>
                      <button className="btn-primary w-full mb-4">
                        {course.price > 0 ? 'Enroll Now' : 'Start Learning'}
                      </button>
                      <p className="text-sm text-text-secondary">
                        30-day money-back guarantee
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Course Content */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-text-primary">
                  Course Content
                </h2>
                {isOwner && (
                  <button className="btn-outline text-sm">
                    Reorder Videos
                  </button>
                )}
              </div>

              {courseVideos.length > 0 ? (
                <div className="space-y-4">
                  {courseVideos.map((video, index) => (
                    <div
                      key={video.videoId}
                      className="flex items-center space-x-4 p-4 border border-border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-medium">
                        {index + 1}
                      </div>
                      
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="w-20 h-12 object-cover rounded"
                      />
                      
                      <div className="flex-1">
                        <h3 className="font-medium text-text-primary mb-1">
                          {video.title}
                        </h3>
                        <p className="text-sm text-text-secondary">
                          {video.duration} • {video.status}
                        </p>
                      </div>
                      
                      <Link
                        to={`/video/${video.videoId}`}
                        className="flex items-center space-x-1 text-primary-600 hover:text-primary-700"
                      >
                        <Play className="h-4 w-4" />
                        <span>Watch</span>
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="h-16 w-16 text-text-secondary mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-text-primary mb-2">
                    No videos in this course yet
                  </h3>
                  <p className="text-text-secondary">
                    {isOwner ? 'Add videos to start building your course' : 'This course is still being developed'}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Add Videos (Owner Only) */}
            {isOwner && (
              <div className="card p-6">
                <h3 className="font-semibold text-text-primary mb-4">Add Videos</h3>
                {availableVideos.length > 0 ? (
                  <div className="space-y-3">
                    {availableVideos.slice(0, 5).map((video) => (
                      <div key={video.videoId} className="flex items-center justify-between p-2 border border-border rounded">
                        <div className="flex-1 min-w-0 mr-2">
                          <p className="text-sm font-medium text-text-primary truncate">
                            {video.title}
                          </p>
                          <p className="text-xs text-text-secondary">
                            {video.duration}
                          </p>
                        </div>
                        <button
                          onClick={() => handleAddVideo(video.videoId)}
                          className="btn-outline text-xs p-1"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-text-secondary text-sm">
                    No available videos to add
                  </p>
                )}
              </div>
            )}

            {/* Course Stats */}
            <div className="card p-6">
              <h3 className="font-semibold text-text-primary mb-4">Course Statistics</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Total Videos:</span>
                  <span className="font-medium text-text-primary">{courseVideos.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Students:</span>
                  <span className="font-medium text-text-primary">{course.studentCount || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Revenue:</span>
                  <span className="font-medium text-text-primary">
                    ${(course.price * (course.studentCount || 0)).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Share Course */}
            <div className="card p-6">
              <h3 className="font-semibold text-text-primary mb-4">Share Course</h3>
              <div className="bg-gray-50 p-3 rounded-md mb-3">
                <code className="text-sm text-text-secondary break-all">
                  {window.location.href}
                </code>
              </div>
              <button className="btn-outline w-full">
                Copy Link
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursePage;