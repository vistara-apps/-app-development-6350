import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, BookOpen, Video, DragHandleDots2Icon, Edit, Trash2, Users } from 'lucide-react';

export default function CourseBuilder() {
  const { state, dispatch } = useApp();
  const { courses, videos } = state;
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    accessLevel: 'premium',
    price: 49.99
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const courseData = {
      ...formData,
      createdAt: new Date(),
      videoCount: 0,
      enrollments: 0
    };

    if (editingCourse) {
      dispatch({ type: 'UPDATE_COURSE', payload: { ...courseData, id: editingCourse.id } });
      setEditingCourse(null);
    } else {
      dispatch({ type: 'ADD_COURSE', payload: courseData });
    }

    setFormData({ title: '', description: '', accessLevel: 'premium', price: 49.99 });
    setShowCreateForm(false);
  };

  const handleEdit = (course) => {
    setEditingCourse(course);
    setFormData({
      title: course.title,
      description: course.description,
      accessLevel: course.accessLevel,
      price: course.price
    });
    setShowCreateForm(true);
  };

  const getCourseVideos = (courseId) => {
    return videos.filter(video => video.courseId === courseId);
  };

  if (showCreateForm) {
    return (
      <div className="max-w-2xl mx-auto p-4 sm:p-6">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
            {editingCourse ? 'Edit Course' : 'Create New Course'}
          </h1>
          <p className="text-text-secondary">
            {editingCourse ? 'Update your course details' : 'Build a structured learning path for your students'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Course Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="input"
              placeholder="e.g., Complete React Mastery"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input min-h-[120px] resize-none"
              placeholder="Describe what students will learn in this course"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Access Level
              </label>
              <select
                value={formData.accessLevel}
                onChange={(e) => setFormData({ ...formData, accessLevel: e.target.value })}
                className="input"
              >
                <option value="free">Free</option>
                <option value="premium">Premium</option>
                <option value="subscriber">Subscriber Only</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Price ($)
              </label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                className="input"
                min="0"
                step="0.01"
                disabled={formData.accessLevel === 'free'}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button type="submit" className="btn-primary flex-1">
              {editingCourse ? 'Update Course' : 'Create Course'}
            </button>
            <button 
              type="button"
              onClick={() => {
                setShowCreateForm(false);
                setEditingCourse(null);
                setFormData({ title: '', description: '', accessLevel: 'premium', price: 49.99 });
              }}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">Course Builder</h1>
            <p className="text-text-secondary">Create and manage your educational courses</p>
          </div>
          <button 
            onClick={() => setShowCreateForm(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create Course</span>
          </button>
        </div>
      </div>

      {courses.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No courses yet</h3>
          <p className="text-text-secondary mb-4">
            Create your first course to organize your videos into structured learning paths
          </p>
          <button 
            onClick={() => setShowCreateForm(true)}
            className="btn-primary"
          >
            Create Your First Course
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {courses.map((course) => {
            const courseVideos = getCourseVideos(course.id);
            return (
              <div key={course.id} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      {course.title}
                    </h3>
                    <p className="text-text-secondary text-sm line-clamp-2">
                      {course.description}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button 
                      onClick={() => handleEdit(course)}
                      className="p-1 text-gray-400 hover:text-text-primary"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-gray-400 hover:text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Course Stats */}
                <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-border">
                  <div className="text-center">
                    <div className="text-xl font-bold text-text-primary">{courseVideos.length}</div>
                    <div className="text-xs text-text-secondary">Videos</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-text-primary">{course.enrollments}</div>
                    <div className="text-xs text-text-secondary">Students</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-text-primary">
                      {course.accessLevel === 'free' ? 'Free' : `$${course.price}`}
                    </div>
                    <div className="text-xs text-text-secondary">Price</div>
                  </div>
                </div>

                {/* Course Videos */}
                <div className="mt-4">
                  <h4 className="text-sm font-medium text-text-primary mb-3">Course Content</h4>
                  {courseVideos.length === 0 ? (
                    <div className="text-center py-4 bg-gray-50 rounded-lg">
                      <Video className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                      <p className="text-sm text-text-secondary">No videos added yet</p>
                      <button className="text-xs text-primary hover:underline mt-1">
                        Add videos to this course
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {courseVideos.slice(0, 3).map((video, index) => (
                        <div key={video.id} className="flex items-center space-x-3 p-2 bg-gray-50 rounded">
                          <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs">
                            {index + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-text-primary truncate">
                              {video.title}
                            </p>
                            <p className="text-xs text-text-secondary">{video.duration}</p>
                          </div>
                        </div>
                      ))}
                      {courseVideos.length > 3 && (
                        <p className="text-xs text-text-secondary text-center py-2">
                          +{courseVideos.length - 3} more videos
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <button className="btn-primary flex-1 text-sm">
                      Manage Content
                    </button>
                    <button className="btn-secondary flex-1 text-sm">
                      View Analytics
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}