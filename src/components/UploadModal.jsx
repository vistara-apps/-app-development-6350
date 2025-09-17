import React, { useState, useRef } from 'react';
import { X, Upload, Video, Plus } from 'lucide-react';
import { useVideo } from '../contexts/VideoContext';
import { useAuth } from '../contexts/AuthContext';

const UploadModal = ({ isOpen, onClose, type = 'video' }) => {
  const [dragActive, setDragActive] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [accessLevel, setAccessLevel] = useState('free');
  const [price, setPrice] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  
  const fileInputRef = useRef();
  const { uploadVideo, createCourse } = useVideo();
  const { user } = useAuth();

  if (!isOpen) return null;

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    try {
      if (type === 'video' && selectedFile) {
        await uploadVideo({
          userId: user.userId,
          title,
          description,
          accessLevel,
          price: accessLevel === 'premium' ? parseFloat(price) : 0
        }, selectedFile);
      } else if (type === 'course') {
        await createCourse({
          userId: user.userId,
          title,
          description,
          accessLevel,
          price: accessLevel === 'premium' ? parseFloat(price) : 0
        });
      }
      
      onClose();
      // Reset form
      setTitle('');
      setDescription('');
      setAccessLevel('free');
      setPrice('');
      setSelectedFile(null);
    } catch (error) {
      console.error('Upload error:', error);
    }
    
    setUploading(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-surface border-b border-border p-6 flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-text-primary">
            {type === 'video' ? 'Upload Video' : 'Create Course'}
          </h2>
          <button onClick={onClose} className="text-text-secondary hover:text-text-primary">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* File Upload Area (only for videos) */}
          {type === 'video' && (
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Video File
              </label>
              <div
                className={`upload-area p-8 text-center cursor-pointer ${
                  dragActive ? 'dragover' : ''
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                
                {selectedFile ? (
                  <div className="space-y-2">
                    <Video className="h-12 w-12 mx-auto text-primary-600" />
                    <p className="text-text-primary font-medium">{selectedFile.name}</p>
                    <p className="text-text-secondary text-sm">
                      {(selectedFile.size / (1024 * 1024)).toFixed(1)} MB
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Upload className="h-12 w-12 mx-auto text-text-secondary" />
                    <p className="text-text-primary">Drop your video here or click to browse</p>
                    <p className="text-text-secondary text-sm">Support for MP4, MOV, AVI files</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input"
              placeholder={`Enter ${type} title`}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="input resize-none"
              placeholder={`Describe your ${type}`}
            />
          </div>

          {/* Access Level */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Access Level
            </label>
            <select
              value={accessLevel}
              onChange={(e) => setAccessLevel(e.target.value)}
              className="input"
            >
              <option value="free">Free</option>
              <option value="premium">Premium</option>
            </select>
          </div>

          {/* Price (if premium) */}
          {accessLevel === 'premium' && (
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Price ($)
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="input"
                placeholder="0.00"
                min="0"
                step="0.01"
                required
              />
            </div>
          )}

          {/* Submit Button */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading || (type === 'video' && !selectedFile)}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploading ? 'Processing...' : (type === 'video' ? 'Upload Video' : 'Create Course')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;