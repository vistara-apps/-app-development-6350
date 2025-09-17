import React, { createContext, useContext, useState } from 'react';

const SubscriptionContext = createContext();

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};

export const SubscriptionProvider = ({ children }) => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [plans] = useState([
    {
      planId: 'starter',
      name: 'Starter',
      price: 15,
      features: ['10 videos', '50 viewers/month', 'Basic analytics', 'Email support'],
      videoLimit: 10,
      viewerLimit: 50
    },
    {
      planId: 'growth',
      name: 'Growth',
      price: 45,
      features: ['50 videos', '200 viewers/month', 'Advanced analytics', 'Priority support', 'Custom branding'],
      videoLimit: 50,
      viewerLimit: 200
    },
    {
      planId: 'pro',
      name: 'Pro',
      price: 99,
      features: ['Unlimited videos', '1000 viewers/month', 'Full analytics suite', '24/7 support', 'API access', 'White label'],
      videoLimit: -1,
      viewerLimit: 1000
    }
  ]);

  const subscribe = async (userId, planId) => {
    const plan = plans.find(p => p.planId === planId);
    if (!plan) throw new Error('Plan not found');

    const subscription = {
      subscriptionId: `sub_${Date.now()}`,
      userId,
      planId,
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'active',
      paymentIntentId: `pi_${Date.now()}`
    };

    setSubscriptions(prev => [...prev, subscription]);
    return subscription;
  };

  const getUserSubscription = (userId) => {
    return subscriptions.find(sub => sub.userId === userId && sub.status === 'active');
  };

  const value = {
    plans,
    subscriptions,
    subscribe,
    getUserSubscription
  };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
};