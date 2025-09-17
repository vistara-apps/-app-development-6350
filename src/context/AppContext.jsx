import React, { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

const initialState = {
  user: {
    id: '1',
    email: 'creator@example.com',
    subscriptionStatus: 'active',
    plan: 'Growth'
  },
  videos: [
    {
      id: '1',
      title: 'React Fundamentals',
      description: 'Learn the basics of React including components, props, and state management.',
      uploadUrl: '/placeholder-video.mp4',
      secureUrl: 'https://secure.edustream.com/v/abc123',
      status: 'processed',
      thumbnailUrl: '/api/placeholder/400/225',
      createdAt: new Date('2024-01-15'),
      courseId: '1',
      duration: '45:30',
      views: 234
    },
    {
      id: '2',
      title: 'Advanced Hooks',
      description: 'Deep dive into custom hooks, useEffect, and performance optimization.',
      uploadUrl: '/placeholder-video.mp4',
      secureUrl: 'https://secure.edustream.com/v/def456',
      status: 'processed',
      thumbnailUrl: '/api/placeholder/400/225',
      createdAt: new Date('2024-01-20'),
      courseId: '1',
      duration: '38:15',
      views: 189
    },
    {
      id: '3',
      title: 'State Management',
      description: 'Understanding Redux, Context API, and modern state management patterns.',
      uploadUrl: '/placeholder-video.mp4',
      secureUrl: 'https://secure.edustream.com/v/ghi789',
      status: 'processing',
      thumbnailUrl: '/api/placeholder/400/225',
      createdAt: new Date('2024-01-25'),
      courseId: '1',
      duration: '52:40',
      views: 156
    }
  ],
  courses: [
    {
      id: '1',
      title: 'Complete React Mastery',
      description: 'Master React from basics to advanced concepts',
      accessLevel: 'premium',
      price: 49.99,
      createdAt: new Date('2024-01-15'),
      videoCount: 3,
      enrollments: 87
    }
  ],
  subscriptions: {
    starter: { name: 'Starter', price: 15, videos: 10, viewers: 50 },
    growth: { name: 'Growth', price: 45, videos: 50, viewers: 200 },
    pro: { name: 'Pro', price: 99, videos: 'Unlimited', viewers: 1000 }
  }
};

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_VIDEO':
      return {
        ...state,
        videos: [...state.videos, { ...action.payload, id: Date.now().toString() }]
      };
    case 'UPDATE_VIDEO':
      return {
        ...state,
        videos: state.videos.map(video => 
          video.id === action.payload.id ? { ...video, ...action.payload } : video
        )
      };
    case 'DELETE_VIDEO':
      return {
        ...state,
        videos: state.videos.filter(video => video.id !== action.payload)
      };
    case 'ADD_COURSE':
      return {
        ...state,
        courses: [...state.courses, { ...action.payload, id: Date.now().toString() }]
      };
    case 'UPDATE_COURSE':
      return {
        ...state,
        courses: state.courses.map(course => 
          course.id === action.payload.id ? { ...course, ...action.payload } : course
        )
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}