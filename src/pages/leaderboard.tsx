import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Trophy, Medal, Award, Crown, TrendingUp, Users, Zap } from 'lucide-react';

const Leaderboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const leaderboardData = [
    { 
      rank: 1, 
      name: 'EcoChampion_Sarah', 
      points: 2847, 
      reduction: 34.2,
      streak: 28,
      avatar: '🌱',
      badge: 'Climate Hero'
    },
    { 
      rank: 2, 
      name: 'GreenWarrior_Mike', 
      points: 2634, 
      reduction: 31.8,
      streak: 21,
      avatar: '🌿',
      badge: 'Carbon Crusher'
    },
    { 
      rank: 3, 
      name: 'SustainableLife_Alex', 
      points: 2521, 
      reduction: 29.5,
      streak: 19,
      avatar: '🍃',
      badge: 'Eco Expert'
    },
    { 
      rank: 4, 
      name: 'NatureNinja_Emma', 
      points: 2456, 
      reduction: 28.7,
      streak: 15,
      avatar: '🌳',
      badge: 'Green Guardian'
    },
    { 
      rank: 5, 
      name: 'EcoMaster_David', 
      points: 2389, 
      reduction: 27.3,
      streak: 12,
      avatar: '🌺',
      badge: 'Planet Protector'
    }
  ];

  // Your user data (rank 23)
  const currentUser = {
    rank: 23,
    name: 'You',
    points: 1247,
    reduction: 15.2,
    streak: 7,
    avatar: '🌟',
    badge: 'Rising Star'
  };

  const achievements = [
    { title: 'First Steps', description: 'Complete your first week', completed: true },
    { title: 'Streak Master', description: 'Maintain a 7-day streak', completed: true },
    { title: 'Carbon Reducer', description: 'Reduce emissions by 20%', completed: true },
    { title: 'Community Helper', description: 'Share 10 eco tips', completed: false },
    { title: 'Green Transport', description: 'Use eco transport for 30 days', completed: false },
    { title: 'Energy Saver', description: 'Reduce energy usage by 30%', completed: false }
  ];

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Award className="w-5 h-5 text-amber-600" />;
    return <span className="text-muted-foreground font-bold">#{rank}</span>;
  };

  const getBadgeColor = (badge: string) => {
    const colors: { [key: string]: string } = {
      'Climate Hero': 'bg-yellow-500/20 text-yellow-600',
      'Carbon Crusher': 'bg-red-500/20 text-red-600',
      'Eco Expert': 'bg-blue-500/20 text-blue-600',
      'Green Guardian': 'bg-green-500/20 text-green-600',
      'Planet Protector': 'bg-purple-500/20 text-purple-600',
      'Rising Star': 'bg-orange-500/20 text-orange-600'
    };
    return colors[badge] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="min-h-screen bg-gradient-subtle py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Community Leaderboard</h1>
          <p className="text-muted-foreground">Compete with eco-warriors around the world</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-gradient-card border-0 text-center">
            <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">15,847</div>
            <div className="text-muted-foreground">Active Members</div>
          </Card>

          <Card className="p-6 bg-gradient-card border-0 text-center">
            <div className="w-12 h-12 bg-success/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-success" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">2.3M kg</div>
            <div className="text-muted-foreground">CO₂ Reduced This Month</div>
          </Card>

          <Card className="p-6 bg-gradient-card border-0 text-center">
            <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-secondary" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">89,234</div>
            <div className="text-muted-foreground">Challenges Completed</div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Leaderboard */}
          <div className="lg:col-span-2">
            <Card className="bg-gradient-card border-0">
              <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-accent" />
                    Top Eco Warriors
                  </h2>
                  
                  <Tabs value={selectedPeriod} onValueChange={setSelectedPeriod}>
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="week">Week</TabsTrigger>
                      <TabsTrigger value="month">Month</TabsTrigger>
                      <TabsTrigger value="all">All Time</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  {leaderboardData.map((user, index) => (
                    <div 
                      key={user.rank}
                      className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-eco ${
                        index < 3 ? 'bg-gradient-subtle border-secondary/20' : 'bg-muted/20 border-border'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-10 h-10 flex-shrink-0">
                          {getRankIcon(user.rank)}
                        </div>
                        
                        <div className="text-2xl flex-shrink-0">{user.avatar}</div>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-foreground">{user.name}</span>
                            <Badge className={`text-xs ${getBadgeColor(user.badge)}`}>
                              {user.badge}
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {user.streak} day streak • {user.reduction} kg CO₂ reduced
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-lg font-bold text-secondary">{user.points.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">points</div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Your Position */}
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-dashed border-border"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="bg-background px-2 text-muted-foreground">Your Position</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-primary/10 border-2 border-primary/20">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-10 h-10 flex-shrink-0">
                        {getRankIcon(currentUser.rank)}
                      </div>
                      
                      <div className="text-2xl flex-shrink-0">{currentUser.avatar}</div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-foreground">{currentUser.name}</span>
                          <Badge className={`text-xs ${getBadgeColor(currentUser.badge)}`}>
                            {currentUser.badge}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {currentUser.streak} day streak • {currentUser.reduction} kg CO₂ reduced
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-lg font-bold text-secondary">{currentUser.points.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">points</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Achievements & Challenges */}
          <div className="space-y-6">
            {/* Achievements */}
            <Card className="p-6 bg-gradient-card border-0">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-accent" />
                Your Achievements
              </h3>
              
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center mt-1 flex-shrink-0 ${
                      achievement.completed ? 'bg-success' : 'bg-muted'
                    }`}>
                      {achievement.completed && <Award className="w-3 h-3 text-white" />}
                    </div>
                    <div className="flex-1">
                      <div className={`font-medium ${
                        achievement.completed ? 'text-foreground' : 'text-muted-foreground'
                      }`}>
                        {achievement.title}
                      </div>
                      <div className="text-sm text-muted-foreground">{achievement.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Weekly Challenge */}
            <Card className="p-6 bg-gradient-nature text-white border-0">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Weekly Challenge
              </h3>
              <div className="mb-4">
                <h4 className="font-medium mb-2">Zero Waste Week</h4>
                <p className="text-sm text-white/80 mb-3">
                  Reduce your waste by 50% this week and earn 500 bonus points!
                </p>
                <div className="bg-white/20 rounded-full h-2 mb-2">
                  <div className="bg-white rounded-full h-2" style={{ width: '68%' }}></div>
                </div>
                <div className="text-xs text-white/80">68% complete • 2 days left</div>
              </div>
              <Button variant="outline" size="sm" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
                View Details
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;