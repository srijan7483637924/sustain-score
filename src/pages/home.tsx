import React from 'react';
import HeroSection from '../components/hero-section';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Zap, Target, Users, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import dashboardPreview from '@/assets/dashboard-preview.jpg';

const Home = () => {
  const features = [
    {
      icon: Zap,
      title: 'Track Your Impact',
      description: 'Monitor your daily carbon footprint across transport, energy, and waste.',
      color: 'text-secondary'
    },
    {
      icon: Target,
      title: 'Set Goals',
      description: 'Create personalized sustainability targets and track your progress.',
      color: 'text-accent'
    },
    {
      icon: Users,
      title: 'Community Challenge',
      description: 'Compete with friends and see who can reduce their footprint the most.',
      color: 'text-success'
    },
    {
      icon: Award,
      title: 'AI Powered Tips',
      description: 'Get personalized suggestions to improve your environmental impact.',
      color: 'text-primary'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <HeroSection />
      
      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Everything You Need to Go Green
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Track, compete, and improve your environmental impact with our comprehensive sustainability platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="p-6 text-center hover:shadow-eco transition-all duration-300 hover:scale-105 bg-gradient-card border-0">
                <div className="w-12 h-12 mx-auto mb-4 bg-gradient-subtle rounded-xl flex items-center justify-center">
                  <Icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            );
          })}
        </div>

        {/* Dashboard Preview */}
        <div className="bg-gradient-card rounded-2xl p-8 lg:p-12 shadow-eco">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-6">
                Your Personal Sustainability Dashboard
              </h3>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Get real-time insights into your environmental impact with beautiful visualizations, 
                progress tracking, and personalized recommendations powered by AI.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span className="text-foreground">Real-time carbon footprint tracking</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-foreground">Interactive charts and progress bars</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span className="text-foreground">Community leaderboards</span>
                </div>
              </div>
              
              <Link to="/dashboard">
                <Button variant="hero" size="lg" className="group">
                  View Dashboard
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
            
            <div className="relative">
              <img 
                src={dashboardPreview} 
                alt="EcoTrack Dashboard Preview" 
                className="rounded-xl shadow-glow w-full h-auto"
              />
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-secondary rounded-full animate-eco-pulse opacity-60"></div>
              <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-accent rounded-full animate-eco-pulse opacity-80" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-hero py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of eco-warriors tracking their impact and creating positive change for our planet.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard">
              <Button variant="outline" size="lg" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
                Start Tracking Now
              </Button>
            </Link>
            <Link to="/log-activity">
              <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                Log Your First Activity
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;