import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Upload, X, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';

export default function VideoUpload({ onBack }) {
  const { dispatch } = useApp();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    courseId: '',
    accessLevel: 'free'
  });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.type.startsWith('video/')) {
        setFile(selectedFile);
      } else {
        alert('Please select a video file');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !formData.title) {
      alert('Please fill in all required fields and select a video file');
      return;
    }

    setUploading(true);
    
    // Simulate upload process
    setTimeout(() => {
      const newVideo = {
        title: formData.title,
        description: formData.description,
        uploadUrl: URL.createObjectURL(file),
        secureUrl: `https://secure.edustream.com/v/${Date.now()}`,
        status: 'processing',
        thumbnailUrl: '/api/placeholder/400/225',
        createdAt: new Date(),
        courseId: formData.courseId || null,
        duration: '00:00',
        views: 0
      };

      dispatch({ type: 'ADD_VIDEO', payload: newVideo });
      setUploading(false);
      setUploadComplete(true);

      // Simulate processing completion
      setTimeout(() => {
        dispatch({ 
          type: 'UPDATE_VIDEO', 
          payload: { ...newVideo, status: 'processed', duration: '12:30' }
        });
      }, 3000);
    }, 2000);
  };

  if (uploadComplete) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-text-primary mb-2">Upload Successful!</h2>
          <p className="text-text-secondary mb-6">
            Your video is being processed and will be available shortly.
          </p>
          <div className="space-y-3">
            <button onClick={onBack} className="btn-primary w-full">
              Back to Video Library
            </button>
            <button 
              onClick={() => {
                setUploadComplete(false);
                setFormData({ title: '', description: '', courseId: '', accessLevel: 'free' });
                setFile(null);
              }}
              className="btn-secondary w-full"
            >
              Upload Another Video
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6">
      <div className="mb-6">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-text-secondary hover:text-text-primary mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Library</span>
        </button>
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">Upload Video</h1>
        <p className="text-text-secondary">Add new educational content to your library</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* File Upload */}
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Video File *
          </label>
          <div 
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              file ? 'border-green-300 bg-green-50' : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <input
              type="file"
              accept="video/*"
              onChange={handleFileChange}
              className="hidden"
              id="video-upload"
              disabled={uploading}
            />
            <label htmlFor="video-upload" className="cursor-pointer">
              {file ? (
                <div className="flex items-center justify-center space-x-3">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                  <div>
                    <p className="text-green-700 font-medium">{file.name}</p>
                    <p className="text-sm text-green-600">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                </div>
              ) : (
                <div>
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-text-primary font-medium">Click to upload video</p>
                  <p className="text-sm text-text-secondary">MP4, WebM, or AVI up to 500MB</p>
                </div>
              )}
            </label>
          </div>
        </div>

        {/* Video Details */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="input"
              placeholder="Enter video title"
              required
              disabled={uploading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input min-h-[100px] resize-none"
              placeholder="Describe what students will learn"
              disabled={uploading}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Course (Optional)
              </label>
              <select
                value={formData.courseId}
                onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
                className="input"
                disabled={uploading}
              >
                <option value="">No Course</option>
                <option value="1">Complete React Mastery</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Access Level
              </label>
              <select
                value={formData.accessLevel}
                onChange={(e) => setFormData({ ...formData, accessLevel: e.target.value })}
                className="input"
                disabled={uploading}
              >
                <option value="free">Free</option>
                <option value="premium">Premium</option>
                <option value="subscriber">Subscriber Only</option>
              </select>
            </div>
          </div>
        </div>

        {/* Upload Progress */}
        {uploading && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
              <span className="text-blue-700 font-medium">Uploading and processing video...</span>
            </div>
            <div className="mt-3 bg-blue-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '45%' }}></div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!file || !formData.title || uploading}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? 'Uploading...' : 'Upload Video'}
        </button>
      </form>
    </div>
  );
}