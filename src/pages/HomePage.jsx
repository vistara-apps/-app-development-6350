import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Shield, DollarSign, BookOpen, ArrowRight, Check, Star } from 'lucide-react';

const HomePage = () => {
  const features = [
    {
      icon: Shield,
      title: 'Secure Video Hosting',
      description: 'Private, secure links with token-gated access control'
    },
    {
      icon: BookOpen,
      title: 'Learning Paths',
      description: 'Organize videos into structured courses and modules'
    },
    {
      icon: DollarSign,
      title: 'Monetization',
      description: 'Built-in payment processing and subscription management'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Online Educator',
      content: 'EduStream helped me organize my coding tutorials and earn $300/month in passive income.',
      rating: 5
    },
    {
      name: 'Mike Rodriguez',
      role: 'Fitness Coach',
      content: 'The secure video hosting and payment integration made it so easy to monetize my workout programs.',
      rating: 5
    },
    {
      name: 'Dr. Emma Wilson',
      role: 'Medical Trainer',
      content: 'Perfect for hosting sensitive medical training content with controlled access.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-blue-50 py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-6">
            Host, Organize & Monetize Your
            <span className="text-primary-600 block">Educational Videos</span>
          </h1>
          <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto leading-relaxed">
            Create secure learning experiences with private video hosting, structured courses, 
            and integrated payment processing. Start earning $100-$500+ MRR from your expertise.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/pricing" className="btn-primary text-lg px-8 py-3">
              Start Free Trial
            </Link>
            <button className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium">
              <Play className="h-5 w-5" />
              <span>Watch Demo</span>
            </button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">10,000+</div>
              <div className="text-text-secondary">Videos Hosted</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">$500K+</div>
              <div className="text-text-secondary">Creator Earnings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">99.9%</div>
              <div className="text-text-secondary">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Built specifically for educators who want to monetize their knowledge
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-8 text-center hover:shadow-lg transition-shadow duration-200">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-4">
                  {feature.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              How It Works
            </h2>
            <p className="text-xl text-text-secondary">
              Get started in minutes, not hours
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Upload Videos', desc: 'Drag and drop your educational content' },
              { step: 2, title: 'Create Courses', desc: 'Organize videos into learning paths' },
              { step: 3, title: 'Set Pricing', desc: 'Choose free or premium access levels' },
              { step: 4, title: 'Earn Revenue', desc: 'Get paid when students enroll' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="font-semibold text-text-primary mb-2">{item.title}</h3>
                <p className="text-text-secondary text-sm">{item.desc}</p>
                {index < 3 && (
                  <ArrowRight className="h-6 w-6 text-primary-600 mx-auto mt-4 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              What Creators Say
            </h2>
            <p className="text-xl text-text-secondary">
              Join thousands of successful educators
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card p-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-text-secondary mb-4 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-text-primary">{testimonial.name}</div>
                  <div className="text-sm text-text-secondary">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Monetize Your Knowledge?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Start your free trial today and join thousands of educators earning passive income
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/pricing" className="bg-white text-primary-600 font-medium px-8 py-3 rounded-md hover:bg-gray-50 transition-colors">
              Start Free Trial
            </Link>
            <Link to="/pricing" className="border border-white text-white font-medium px-8 py-3 rounded-md hover:bg-primary-700 transition-colors">
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;