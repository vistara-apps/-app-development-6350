import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { CreditCard, CheckCircle, Zap, Star, Crown } from 'lucide-react';

export default function Billing() {
  const { state } = useApp();
  const { subscriptions, user } = state;
  const { createSession, isConnected } = usePaymentContext();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [upgrading, setUpgrading] = useState(false);

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: 15,
      interval: 'month',
      videos: '10',
      viewers: '50',
      features: ['10 video uploads', '50 viewers/month', 'Basic analytics', 'Email support'],
      icon: Zap,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      id: 'growth',
      name: 'Growth',
      price: 45,
      interval: 'month',
      videos: '50',
      viewers: '200',
      features: ['50 video uploads', '200 viewers/month', 'Advanced analytics', 'Priority support', 'Custom branding'],
      icon: Star,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      popular: true
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 99,
      interval: 'month',
      videos: 'Unlimited',
      viewers: '1000',
      features: ['Unlimited videos', '1000 viewers/month', 'Full analytics suite', '24/7 support', 'White-label solution', 'API access'],
      icon: Crown,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    }
  ];

  const handleUpgrade = async (plan) => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setSelectedPlan(plan.id);
    setUpgrading(true);

    try {
      const amount = `$${plan.price}`;
      await createSession(amount);
      alert(`Successfully upgraded to ${plan.name} plan!`);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setUpgrading(false);
      setSelectedPlan(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Billing & Plans</h1>
        <p className="text-text-secondary">Choose the perfect plan for your educational content needs</p>
      </div>

      {/* Current Plan */}
      <div className="card mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-1">Current Plan</h3>
            <p className="text-text-secondary">
              You are currently on the <span className="font-medium text-text-primary">{user.plan}</span> plan
            </p>
            <p className="text-sm text-text-secondary mt-1">
              Next billing date: February 1, 2024
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <div className="text-2xl font-bold text-text-primary">
                ${subscriptions[user.plan.toLowerCase()]?.price}
              </div>
              <div className="text-sm text-text-secondary">/month</div>
            </div>
            <CheckCircle className="w-6 h-6 text-green-500" />
          </div>
        </div>
      </div>

      {/* Pricing Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const isCurrentPlan = user.plan.toLowerCase() === plan.id;
          
          return (
            <div 
              key={plan.id} 
              className={`relative border-2 rounded-xl p-6 transition-all duration-200 ${
                plan.popular 
                  ? 'border-primary shadow-lg scale-105' 
                  : `${plan.borderColor} hover:shadow-md`
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className={`inline-flex p-3 rounded-lg ${plan.bgColor} mb-4`}>
                  <Icon className={`w-6 h-6 ${plan.color}`} />
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-text-primary">${plan.price}</span>
                  <span className="text-text-secondary">/{plan.interval}</span>
                </div>
                <p className="text-sm text-text-secondary">
                  {plan.videos} videos • {plan.viewers} viewers/month
                </p>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm text-text-secondary">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleUpgrade(plan)}
                disabled={isCurrentPlan || upgrading}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                  isCurrentPlan
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : plan.popular
                    ? 'bg-primary text-white hover:opacity-90'
                    : 'bg-surface border border-border text-text-primary hover:bg-gray-50'
                } ${upgrading && selectedPlan === plan.id ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {upgrading && selectedPlan === plan.id ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                    <span>Processing...</span>
                  </div>
                ) : isCurrentPlan ? (
                  'Current Plan'
                ) : (
                  `Upgrade to ${plan.name}`
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Wallet Connection Notice */}
      {!isConnected && (
        <div className="card bg-blue-50 border-blue-200">
          <div className="flex items-start space-x-3">
            <CreditCard className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-1">Connect Wallet for Payments</h3>
              <p className="text-blue-700 text-sm mb-3">
                Connect your crypto wallet to make secure payments and upgrade your plan.
              </p>
              <p className="text-xs text-blue-600">
                We use secure blockchain technology for transparent and fast transactions.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Usage Statistics */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Current Usage</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="text-2xl font-bold text-text-primary mb-1">3</div>
            <div className="text-sm text-text-secondary">Videos uploaded</div>
            <div className="text-xs text-text-secondary">
              {subscriptions[user.plan.toLowerCase()]?.videos === 'Unlimited' 
                ? 'Unlimited available' 
                : `${subscriptions[user.plan.toLowerCase()]?.videos - 3} remaining`
              }
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-text-primary mb-1">579</div>
            <div className="text-sm text-text-secondary">Total views this month</div>
            <div className="text-xs text-text-secondary">
              {subscriptions[user.plan.toLowerCase()]?.viewers - 579} remaining
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-text-primary mb-1">1</div>
            <div className="text-sm text-text-secondary">Active courses</div>
            <div className="text-xs text-text-secondary">Unlimited available</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-text-primary mb-1">87</div>
            <div className="text-sm text-text-secondary">Total enrollments</div>
            <div className="text-xs text-text-secondary">+12 this month</div>
          </div>
        </div>
      </div>
    </div>
  );
}