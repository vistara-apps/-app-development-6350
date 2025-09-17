import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Clock, Lock } from 'lucide-react';

const CourseCard = ({ course, videoCount = 0, compact = false }) => {
  if (compact) {
    return (
      <Link 
        to={`/course/${course.courseId}`}
        className="card p-4 hover:shadow-md transition-shadow duration-200 block"
      >
        <div className="flex items-center space-x-3">
          <img 
            src={course.thumbnailUrl} 
            alt={course.title}
            className="w-16 h-16 object-cover rounded-md"
          />
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-text-primary truncate">{course.title}</h3>
            <p className="text-sm text-text-secondary truncate">{videoCount} videos</p>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <div className="card overflow-hidden hover:shadow-lg transition-shadow duration-200">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gray-200">
        <img 
          src={course.thumbnailUrl} 
          alt={course.title}
          className="w-full h-full object-cover"
        />
        
        {/* Access level indicator */}
        {course.accessLevel === 'premium' && (
          <div className="absolute top-2 left-2 bg-accent text-white px-2 py-1 rounded text-xs flex items-center space-x-1">
            <Lock className="h-3 w-3" />
            <span>Premium</span>
          </div>
        )}

        {/* Price */}
        {course.price > 0 && (
          <div className="absolute top-2 right-2 bg-primary-600 text-white px-2 py-1 rounded text-sm font-medium">
            ${course.price}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <Link 
          to={`/course/${course.courseId}`}
          className="block hover:text-primary-600 transition-colors"
        >
          <h3 className="font-semibold text-text-primary mb-2 line-clamp-2">
            {course.title}
          </h3>
        </Link>
        
        <p className="text-text-secondary text-sm mb-4 line-clamp-2">
          {course.description}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-text-secondary">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <BookOpen className="h-4 w-4" />
              <span>{videoCount} videos</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{course.studentCount || 0}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{new Date(course.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;