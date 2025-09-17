import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useSubscription } from '../contexts/SubscriptionContext';
import { useAuth } from '../contexts/AuthContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PricingPage = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [loading, setLoading] = useState(null);
  const [paid, setPaid] = useState({});
  
  const { plans, subscribe } = useSubscription();
  const { user } = useAuth();
  const { createSession } = usePaymentContext();

  const handleSubscribe = async (planId) => {
    if (!user) {
      alert('Please sign in first');
      return;
    }

    setLoading(planId);
    
    try {
      // Use payment context for blockchain payment
      await createSession(`$${plans.find(p => p.planId === planId)?.price}`);
      await subscribe(user.userId, planId);
      setPaid(prev => ({ ...prev, [planId]: true }));
      alert('Subscription successful!');
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
    }
    
    setLoading(null);
  };

  const features = [
    'Video upload & hosting',
    'Secure private links', 
    'Basic analytics',
    'Email support',
    'Custom thumbnails',
    'Course creation',
    'Advanced analytics',
    'Priority support',
    'Custom branding',
    'API access',
    'White label solution',
    '24/7 support'
  ];

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            Choose Your Plan
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
            Start monetizing your educational content today with our flexible pricing options
          </p>
          
          {/* Billing Toggle */}
          <div className="inline-flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-white text-text-primary shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                billingCycle === 'yearly'
                  ? 'bg-white text-text-primary shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Yearly (Save 20%)
            </button>
          </div>
        </div>

        {/* Wallet Connection */}
        <div className="text-center mb-12">
          <p className="text-text-secondary mb-4">Connect your wallet to enable secure payments</p>
          <ConnectButton />
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => {
            const price = billingCycle === 'yearly' ? Math.floor(plan.price * 0.8) : plan.price;
            const isPopular = index === 1;
            
            return (
              <div
                key={plan.planId}
                className={`card overflow-hidden relative ${
                  isPopular ? 'ring-2 ring-primary-600 scale-105' : ''
                }`}
              >
                {isPopular && (
                  <div className="absolute top-0 left-0 right-0 bg-primary-600 text-white text-center py-2 text-sm font-medium">
                    Most Popular
                  </div>
                )}
                
                <div className={`p-8 ${isPopular ? 'pt-12' : ''}`}>
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-text-primary mb-2">
                      {plan.name}
                    </h3>
                    <div className="text-4xl font-bold text-text-primary mb-1">
                      ${price}
                      <span className="text-lg text-text-secondary font-normal">/mo</span>
                    </div>
                    {billingCycle === 'yearly' && (
                      <p className="text-sm text-green-600">Save ${plan.price * 12 - price * 12}/year</p>
                    )}
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-text-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleSubscribe(plan.planId)}
                    disabled={loading === plan.planId || paid[plan.planId]}
                    className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
                      isPopular
                        ? 'bg-primary-600 text-white hover:bg-primary-700'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {loading === plan.planId ? 'Processing...' : 
                     paid[plan.planId] ? 'Subscribed!' : 
                     'Get Started'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Comparison */}
        <div className="card overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="text-2xl font-bold text-text-primary text-center">
              Feature Comparison
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-text-primary">Feature</th>
                  {plans.map((plan) => (
                    <th key={plan.planId} className="text-center p-4 text-text-primary">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {features.map((feature, index) => (
                  <tr key={index} className="border-b border-border last:border-b-0">
                    <td className="p-4 text-text-secondary">{feature}</td>
                    {plans.map((plan, planIndex) => (
                      <td key={plan.planId} className="text-center p-4">
                        {planIndex >= Math.floor(index / 4) ? (
                          <Check className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-gray-300 mx-auto" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-text-primary mb-8">
            Frequently Asked Questions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div>
              <h3 className="font-semibold text-text-primary mb-2">
                Can I change plans later?
              </h3>
              <p className="text-text-secondary">
                Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-text-primary mb-2">
                Is there a free trial?
              </h3>
              <p className="text-text-secondary">
                Yes, all plans come with a 14-day free trial. No credit card required.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-text-primary mb-2">
                What payment methods do you accept?
              </h3>
              <p className="text-text-secondary">
                We accept crypto payments through your connected wallet for secure, decentralized transactions.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-text-primary mb-2">
                Can I cancel anytime?
              </h3>
              <p className="text-text-secondary">
                Yes, you can cancel your subscription at any time. You'll retain access until the end of your billing period.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;