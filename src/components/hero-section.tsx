import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Leaf, BarChart3, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import ecoHero from '@/assets/eco-hero.jpg';

const HeroSection = () => {
  const stats = [
    { icon: Leaf, label: 'CO₂ Reduced', value: '2.3M kg', color: 'text-success' },
    { icon: BarChart3, label: 'Active Users', value: '15,847', color: 'text-secondary' },
    { icon: Trophy, label: 'Challenges Completed', value: '89,234', color: 'text-accent' }
  ];

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${ecoHero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/60 to-secondary/70"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="animate-slide-up">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
            Turn Your Actions Into{' '}
            <span className="bg-gradient-to-r from-accent to-yellow-300 bg-clip-text text-transparent">
              Impact
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Track your carbon footprint, compete with friends, and get AI-powered suggestions 
            to make a real difference for our planet.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/dashboard">
              <Button variant="hero" size="lg" className="group text-lg px-8 py-4">
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            
            <Link to="/eco-tips">
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 bg-white/20 border-white/30 text-white hover:bg-white/30">
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 animate-slide-up">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index}
                className="bg-white/15 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105"
              >
                <Icon className={`w-8 h-8 ${stat.color} mb-4 mx-auto`} />
                <div className="text-2xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-white/80 text-sm">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-10 w-3 h-3 bg-accent rounded-full animate-eco-pulse opacity-60"></div>
      <div className="absolute bottom-32 left-16 w-2 h-2 bg-secondary rounded-full animate-eco-pulse opacity-80" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 right-20 w-4 h-4 bg-success rounded-full animate-eco-pulse opacity-50" style={{ animationDelay: '2s' }}></div>
    </div>
  );
};

export default HeroSection;