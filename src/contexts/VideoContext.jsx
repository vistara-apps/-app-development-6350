import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const VideoContext = createContext();

export const useVideo = () => {
  const context = useContext(VideoContext);
  if (!context) {
    throw new Error('useVideo must be used within a VideoProvider');
  }
  return context;
};

export const VideoProvider = ({ children }) => {
  const [videos, setVideos] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load saved data
    const savedVideos = localStorage.getItem('edustream_videos');
    const savedCourses = localStorage.getItem('edustream_courses');
    
    if (savedVideos) {
      setVideos(JSON.parse(savedVideos));
    }
    if (savedCourses) {
      setCourses(JSON.parse(savedCourses));
    }
  }, []);

  const uploadVideo = async (videoData, file) => {
    setLoading(true);
    
    // Simulate video upload and processing
    const video = {
      videoId: uuidv4(),
      userId: videoData.userId,
      title: videoData.title,
      description: videoData.description,
      uploadUrl: URL.createObjectURL(file),
      secureUrl: `https://secure.edustream.com/video/${uuidv4()}`,
      status: 'processing',
      thumbnailUrl: 'https://picsum.photos/320/180',
      createdAt: new Date().toISOString(),
      duration: '5:30',
      views: 0,
      accessLevel: videoData.accessLevel || 'free'
    };

    // Simulate processing time
    setTimeout(() => {
      const updatedVideo = { ...video, status: 'ready' };
      const newVideos = [...videos, updatedVideo];
      setVideos(newVideos);
      localStorage.setItem('edustream_videos', JSON.stringify(newVideos));
      setLoading(false);
    }, 2000);

    return video;
  };

  const createCourse = async (courseData) => {
    const course = {
      courseId: uuidv4(),
      userId: courseData.userId,
      title: courseData.title,
      description: courseData.description,
      accessLevel: courseData.accessLevel || 'free',
      createdAt: new Date().toISOString(),
      videos: [],
      thumbnailUrl: 'https://picsum.photos/400/225',
      price: courseData.price || 0,
      studentCount: 0
    };

    const newCourses = [...courses, course];
    setCourses(newCourses);
    localStorage.setItem('edustream_courses', JSON.stringify(newCourses));
    
    return course;
  };

  const addVideoToCourse = (courseId, videoId) => {
    const updatedCourses = courses.map(course => {
      if (course.courseId === courseId) {
        return {
          ...course,
          videos: [...course.videos, videoId]
        };
      }
      return course;
    });
    
    setCourses(updatedCourses);
    localStorage.setItem('edustream_courses', JSON.stringify(updatedCourses));
  };

  const getVideosByCourse = (courseId) => {
    const course = courses.find(c => c.courseId === courseId);
    if (!course) return [];
    
    return course.videos.map(videoId => 
      videos.find(v => v.videoId === videoId)
    ).filter(Boolean);
  };

  const value = {
    videos,
    courses,
    loading,
    uploadVideo,
    createCourse,
    addVideoToCourse,
    getVideosByCourse
  };

  return (
    <VideoContext.Provider value={value}>
      {children}
    </VideoContext.Provider>
  );
};