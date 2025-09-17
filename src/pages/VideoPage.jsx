import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Lock, Play, Share, Eye, Calendar } from 'lucide-react';
import { useVideo } from '../contexts/VideoContext';
import { useAuth } from '../contexts/AuthContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import VideoPlayer from '../components/VideoPlayer';

const VideoPage = () => {
  const { videoId } = useParams();
  const [paid, setPaid] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { videos } = useVideo();
  const { user } = useAuth();
  const { createSession } = usePaymentContext();
  
  const video = videos.find(v => v.videoId === videoId);

  if (!video) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-4">Video Not Found</h1>
          <Link to="/" className="btn-primary">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  const canAccess = video.accessLevel === 'free' || 
                   (user && video.userId === user.userId) || 
                   paid;

  const handlePayment = async () => {
    setLoading(true);
    try {
      await createSession('$0.01'); // Simplified payment for demo
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
    setLoading(false);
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Video Player */}
            <div className="mb-6">
              {canAccess ? (
                <VideoPlayer video={video} />
              ) : (
                <div className="video-container">
                  <div className="video-player bg-black relative flex items-center justify-center">
                    <img 
                      src={video.thumbnailUrl} 
                      alt={video.title}
                      className="w-full h-full object-cover opacity-50"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center text-white text-center p-8">
                      <Lock className="h-16 w-16 mb-4" />
                      <h3 className="text-2xl font-bold mb-2">Premium Content</h3>
                      <p className="text-lg mb-6">
                        This video requires payment to access
                      </p>
                      <button
                        onClick={handlePayment}
                        disabled={loading}
                        className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-md font-medium transition-colors disabled:opacity-50"
                      >
                        {loading ? 'Processing...' : 'Pay to Watch - $0.01'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Video Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-text-primary mb-4">
                  {video.title}
                </h1>
                
                <div className="flex items-center space-x-6 text-text-secondary mb-4">
                  <div className="flex items-center space-x-1">
                    <Eye className="h-4 w-4" />
                    <span>{video.views || 0} views</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(video.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className={`px-2 py-1 rounded text-xs ${
                    video.accessLevel === 'premium' ? 'bg-accent text-white' : 'bg-green-100 text-green-800'
                  }`}>
                    {video.accessLevel === 'premium' ? 'Premium' : 'Free'}
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button className="btn-primary flex items-center space-x-2">
                    <Share className="h-4 w-4" />
                    <span>Share</span>
                  </button>
                </div>
              </div>

              {/* Description */}
              <div className="card p-6">
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  About this video
                </h2>
                <p className="text-text-secondary leading-relaxed">
                  {video.description || 'No description available.'}
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Secure Link */}
            <div className="card p-6">
              <h3 className="font-semibold text-text-primary mb-4">Secure Link</h3>
              <div className="bg-gray-50 p-3 rounded-md">
                <code className="text-sm text-text-secondary break-all">
                  {video.secureUrl}
                </code>
              </div>
              <button className="btn-outline w-full mt-3">
                Copy Link
              </button>
            </div>

            {/* Video Stats */}
            <div className="card p-6">
              <h3 className="font-semibold text-text-primary mb-4">Statistics</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Status:</span>
                  <span className={`font-medium ${
                    video.status === 'ready' ? 'text-green-600' : 'text-yellow-600'
                  }`}>
                    {video.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Duration:</span>
                  <span className="font-medium text-text-primary">{video.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Views:</span>
                  <span className="font-medium text-text-primary">{video.views || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Uploaded:</span>
                  <span className="font-medium text-text-primary">
                    {new Date(video.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Related Videos */}
            <div className="card p-6">
              <h3 className="font-semibold text-text-primary mb-4">Related Videos</h3>
              <div className="space-y-4">
                {videos
                  .filter(v => v.videoId !== videoId)
                  .slice(0, 3)
                  .map((relatedVideo) => (
                    <Link
                      key={relatedVideo.videoId}
                      to={`/video/${relatedVideo.videoId}`}
                      className="block hover:bg-gray-50 rounded-md p-2 transition-colors"
                    >
                      <div className="flex space-x-3">
                        <img
                          src={relatedVideo.thumbnailUrl}
                          alt={relatedVideo.title}
                          className="w-20 h-12 object-cover rounded"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-text-primary truncate">
                            {relatedVideo.title}
                          </p>
                          <p className="text-xs text-text-secondary">
                            {relatedVideo.duration}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPage;