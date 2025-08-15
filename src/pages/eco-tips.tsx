import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Lightbulb, Sparkles, TrendingUp, Share2, Heart, Leaf, Car, Zap, Trash, Home } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const EcoTips = () => {
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [likedTips, setLikedTips] = useState<number[]>([]);

  const categories = [
    { id: 'all', label: 'All Tips', icon: Lightbulb },
    { id: 'transport', label: 'Transport', icon: Car },
    { id: 'energy', label: 'Energy', icon: Zap },
    { id: 'waste', label: 'Waste', icon: Trash },
    { id: 'home', label: 'Home', icon: Home }
  ];

  const tips = [
    {
      id: 1,
      category: 'transport',
      title: 'Bike to Work Challenge',
      description: 'Replace 2 car trips per week with cycling to reduce your carbon footprint by 2.3 kg CO₂.',
      impact: 'High Impact',
      savings: '2.3 kg CO₂/week',
      difficulty: 'Easy',
      personalized: true,
      aiGenerated: true
    },
    {
      id: 2,
      category: 'energy',
      title: 'Smart Thermostat Optimization',
      description: 'Lower your thermostat by 2°C in winter and raise by 2°C in summer to save energy.',
      impact: 'Medium Impact',
      savings: '1.8 kg CO₂/week',
      difficulty: 'Easy',
      personalized: false,
      aiGenerated: false
    },
    {
      id: 3,
      category: 'waste',
      title: 'Meal Planning Revolution',
      description: 'Plan your meals weekly to reduce food waste by up to 40% and save money.',
      impact: 'Medium Impact',
      savings: '1.2 kg CO₂/week',
      difficulty: 'Medium',
      personalized: true,
      aiGenerated: true
    },
    {
      id: 4,
      category: 'home',
      title: 'LED Light Upgrade',
      description: 'Replace remaining incandescent bulbs with LED lights for 75% energy savings.',
      impact: 'Medium Impact',
      savings: '0.8 kg CO₂/week',
      difficulty: 'Easy',
      personalized: false,
      aiGenerated: false
    },
    {
      id: 5,
      category: 'transport',
      title: 'Carpool Network',
      description: 'Join a carpool network for your daily commute to halve your transport emissions.',
      impact: 'High Impact',
      savings: '3.1 kg CO₂/week',
      difficulty: 'Medium',
      personalized: true,
      aiGenerated: true
    },
    {
      id: 6,
      category: 'energy',
      title: 'Unplug Electronics',
      description: 'Unplug devices when not in use to eliminate phantom energy consumption.',
      impact: 'Low Impact',
      savings: '0.4 kg CO₂/week',
      difficulty: 'Easy',
      personalized: false,
      aiGenerated: false
    }
  ];

  const personalizedTip = {
    title: "Your Weekly AI Recommendation",
    description: "Based on your recent activities, you've been driving more than usual. Try combining errands into one trip to reduce your weekly emissions by 15%.",
    impact: "Reduces your weekly footprint by 1.8 kg CO₂",
    confidence: "94% match"
  };

  const filteredTips = selectedCategory === 'all' 
    ? tips 
    : tips.filter(tip => tip.category === selectedCategory);

  const handleLike = (tipId: number) => {
    if (likedTips.includes(tipId)) {
      setLikedTips(likedTips.filter(id => id !== tipId));
    } else {
      setLikedTips([...likedTips, tipId]);
    }
  };

  const handleShare = (tip: any) => {
    toast({
      title: "Tip shared! 🌱",
      description: `"${tip.title}" has been copied to your clipboard.`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-subtle py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">AI-Powered Eco Tips</h1>
          <p className="text-muted-foreground">Personalized suggestions to reduce your environmental impact</p>
        </div>

        {/* Personalized AI Recommendation */}
        <Card className="p-6 bg-gradient-hero text-white mb-8 border-0 shadow-glow">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-lg font-semibold">{personalizedTip.title}</h3>
                <Badge variant="secondary" className="text-xs bg-white/20 text-white border-white/20">
                  AI Powered
                </Badge>
              </div>
              <p className="text-white/90 mb-3">{personalizedTip.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm">
                  <span className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    {personalizedTip.impact}
                  </span>
                  <span className="text-white/70">
                    {personalizedTip.confidence} based on your habits
                  </span>
                </div>
                <Button variant="outline" size="sm" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
                  Try This Tip
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-gradient-card border-0">
              <h3 className="text-lg font-semibold text-foreground mb-4">Categories</h3>
              
              <div className="space-y-2">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full p-3 rounded-lg text-left flex items-center gap-3 transition-all duration-200 ${
                        selectedCategory === category.id
                          ? 'bg-secondary text-secondary-foreground shadow-eco'
                          : 'hover:bg-muted/30 text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="font-medium">{category.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Impact Summary */}
              <div className="mt-8 p-4 bg-gradient-subtle rounded-lg">
                <h4 className="font-medium text-foreground mb-3">Your Potential Impact</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Weekly Savings</span>
                    <span className="text-secondary font-medium">8.6 kg CO₂</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tips Tried</span>
                    <span className="text-foreground font-medium">3/12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Success Rate</span>
                    <span className="text-success font-medium">92%</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Tips Grid */}
          <div className="lg:col-span-3">
            <div className="grid md:grid-cols-2 gap-6">
              {filteredTips.map((tip) => (
                <Card key={tip.id} className="p-6 bg-gradient-card border-0 hover:shadow-eco transition-all duration-300 hover:scale-105">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      {tip.personalized && (
                        <Badge variant="outline" className="text-xs border-secondary text-secondary">
                          For You
                        </Badge>
                      )}
                      {tip.aiGenerated && (
                        <Badge variant="outline" className="text-xs border-accent text-accent">
                          <Sparkles className="w-3 h-3 mr-1" />
                          AI
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleLike(tip.id)}
                        className="p-2"
                      >
                        <Heart className={`w-4 h-4 ${likedTips.includes(tip.id) ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleShare(tip)}
                        className="p-2"
                      >
                        <Share2 className="w-4 h-4 text-muted-foreground" />
                      </Button>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-foreground mb-2">{tip.title}</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">{tip.description}</p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        tip.impact === 'High Impact' ? 'bg-success/20 text-success' :
                        tip.impact === 'Medium Impact' ? 'bg-accent/20 text-accent' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {tip.impact}
                      </span>
                      <span className="text-muted-foreground">{tip.difficulty}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-secondary font-medium">
                      <Leaf className="w-4 h-4" />
                      <span>{tip.savings}</span>
                    </div>
                    <Button variant="eco" size="sm">
                      Try This Tip
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {filteredTips.length === 0 && (
              <div className="text-center py-12">
                <Lightbulb className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No tips found</h3>
                <p className="text-muted-foreground">Try selecting a different category to see more tips.</p>
              </div>
            )}

            {/* Load More Button */}
            <div className="text-center mt-8">
              <Button variant="outline" size="lg">
                Load More Tips
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EcoTips;