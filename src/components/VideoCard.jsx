import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Eye, Clock, Lock } from 'lucide-react';

const VideoCard = ({ video, showCourseInfo = false }) => {
  return (
    <div className="card overflow-hidden hover:shadow-lg transition-shadow duration-200">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gray-200">
        <img 
          src={video.thumbnailUrl} 
          alt={video.title}
          className="w-full h-full object-cover"
        />
        
        {/* Play overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center group">
          <div className="bg-primary-600 bg-opacity-80 text-white rounded-full p-3 transform scale-0 group-hover:scale-100 transition-transform duration-200">
            <Play className="h-6 w-6 ml-1" />
          </div>
        </div>

        {/* Duration */}
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
          {video.duration}
        </div>

        {/* Access level indicator */}
        {video.accessLevel === 'premium' && (
          <div className="absolute top-2 left-2 bg-accent text-white px-2 py-1 rounded text-xs flex items-center space-x-1">
            <Lock className="h-3 w-3" />
            <span>Premium</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <Link 
          to={`/video/${video.videoId}`}
          className="block hover:text-primary-600 transition-colors"
        >
          <h3 className="font-semibold text-text-primary mb-2 line-clamp-2">
            {video.title}
          </h3>
        </Link>
        
        <p className="text-text-secondary text-sm mb-3 line-clamp-2">
          {video.description}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-text-secondary">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Eye className="h-4 w-4" />
              <span>{video.views || 0}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{new Date(video.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          
          <div className={`px-2 py-1 rounded text-xs ${
            video.status === 'ready' ? 'bg-green-100 text-green-800' :
            video.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {video.status}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;