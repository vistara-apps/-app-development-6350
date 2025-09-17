import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Play, Upload, Eye, Clock, Share2, Trash2, Edit, Plus } from 'lucide-react';
import VideoUpload from './VideoUpload';

export default function VideoLibrary() {
  const { state, dispatch } = useApp();
  const { videos } = state;
  const [showUpload, setShowUpload] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredVideos = videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || video.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleDeleteVideo = (videoId) => {
    if (window.confirm('Are you sure you want to delete this video?')) {
      dispatch({ type: 'DELETE_VIDEO', payload: videoId });
    }
  };

  const copySecureLink = async (secureUrl) => {
    try {
      await navigator.clipboard.writeText(secureUrl);
      alert('Secure link copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  if (showUpload) {
    return <VideoUpload onBack={() => setShowUpload(false)} />;
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">Video Library</h1>
            <p className="text-text-secondary">Manage your educational video content</p>
          </div>
          <button 
            onClick={() => setShowUpload(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Video</span>
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search videos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input flex-1"
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input sm:w-auto"
          >
            <option value="all">All Status</option>
            <option value="processed">Processed</option>
            <option value="processing">Processing</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      {/* Video Grid */}
      {filteredVideos.length === 0 ? (
        <div className="text-center py-12">
          <Video className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No videos found</h3>
          <p className="text-text-secondary mb-4">
            {searchTerm || filterStatus !== 'all' 
              ? 'Try adjusting your search or filter criteria'
              : 'Upload your first educational video to get started'
            }
          </p>
          {!searchTerm && filterStatus === 'all' && (
            <button 
              onClick={() => setShowUpload(true)}
              className="btn-primary"
            >
              Upload Your First Video
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <div key={video.id} className="card group hover:shadow-lg transition-all duration-200">
              {/* Thumbnail */}
              <div className="relative mb-4">
                <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <Play className="w-8 h-8 text-gray-400" />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
                    <Play className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-all duration-200" />
                  </div>
                </div>
                <div className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-medium ${
                  video.status === 'processed' 
                    ? 'bg-green-100 text-green-800' 
                    : video.status === 'processing'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {video.status}
                </div>
              </div>

              {/* Content */}
              <div className="space-y-3">
                <h3 className="font-semibold text-text-primary line-clamp-2">{video.title}</h3>
                <p className="text-sm text-text-secondary line-clamp-2">{video.description}</p>
                
                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-text-secondary">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span>{video.views}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{video.duration}</span>
                    </div>
                  </div>
                  <span>{new Date(video.createdAt).toLocaleDateString()}</span>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <button
                    onClick={() => copySecureLink(video.secureUrl)}
                    className="flex items-center space-x-1 text-sm text-primary hover:text-blue-700"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </button>
                  <div className="flex items-center space-x-2">
                    <button className="p-1 text-gray-400 hover:text-text-primary">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDeleteVideo(video.id)}
                      className="p-1 text-gray-400 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}