import React from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import CarbonFootprintChart from '../components/carbon-footprint-chart';
import { TrendingDown, TrendingUp, Target, Award, Zap, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import carbonIcon from '@/assets/carbon-footprint-icon.png';

const Dashboard = () => {
  const currentFootprint = 2.1; // kg CO₂ today
  const weeklyAverage = 2.3;
  const monthlyTarget = 60; // kg CO₂ for the month
  const currentMonth = 42.5; // kg CO₂ so far this month
  const points = 1247;
  const rank = 23;
  const streak = 7;

  const achievements = [
    { id: 1, title: 'Carbon Reducer', description: 'Reduced emissions by 20%', completed: true },
    { id: 2, title: 'Green Transport', description: 'Use eco transport 5 days', completed: true },
    { id: 3, title: 'Energy Saver', description: 'Reduce electricity usage', completed: false },
    { id: 4, title: 'Waste Warrior', description: 'Zero waste day achieved', completed: false },
  ];

  const recentActivities = [
    { type: 'transport', action: 'Biked to work', impact: '-1.2 kg CO₂', time: '2 hours ago' },
    { type: 'energy', action: 'Used renewable energy', impact: '-0.8 kg CO₂', time: '5 hours ago' },
    { type: 'waste', action: 'Recycled 2kg materials', impact: '-0.3 kg CO₂', time: '1 day ago' },
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Your Sustainability Dashboard</h1>
          <p className="text-muted-foreground">Track your environmental impact and compete with the community</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Today's Footprint */}
          <Card className="p-6 bg-gradient-card border-0 hover:shadow-eco transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-hero rounded-xl flex items-center justify-center">
                <img src={carbonIcon} alt="Carbon" className="w-6 h-6" />
              </div>
              {currentFootprint < weeklyAverage ? 
                <TrendingDown className="w-5 h-5 text-success" /> :
                <TrendingUp className="w-5 h-5 text-destructive" />
              }
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{currentFootprint} kg</div>
            <div className="text-sm text-muted-foreground">Today's CO₂ emissions</div>
            <div className={`text-xs mt-2 ${currentFootprint < weeklyAverage ? 'text-success' : 'text-destructive'}`}>
              {currentFootprint < weeklyAverage ? '↓' : '↑'} {Math.abs(currentFootprint - weeklyAverage).toFixed(1)} vs weekly avg
            </div>
          </Card>

          {/* Monthly Progress */}
          <Card className="p-6 bg-gradient-card border-0 hover:shadow-eco transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-secondary" />
              </div>
              <span className="text-xs text-success font-medium">On Track</span>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{currentMonth} kg</div>
            <div className="text-sm text-muted-foreground mb-3">Monthly emissions</div>
            <Progress value={(currentMonth / monthlyTarget) * 100} className="h-2" />
            <div className="text-xs text-muted-foreground mt-2">
              {monthlyTarget - currentMonth} kg remaining to reach goal
            </div>
          </Card>

          {/* Points & Rank */}
          <Card className="p-6 bg-gradient-card border-0 hover:shadow-eco transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-accent" />
              </div>
              <span className="text-xs text-accent font-medium">#{rank}</span>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{points.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Eco Points</div>
            <div className="text-xs text-muted-foreground mt-2">
              Rank #{rank} in community
            </div>
          </Card>

          {/* Streak */}
          <Card className="p-6 bg-gradient-card border-0 hover:shadow-eco transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-success/20 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-success" />
              </div>
              <Leaf className="w-5 h-5 text-success" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{streak} days</div>
            <div className="text-sm text-muted-foreground">Eco Streak</div>
            <div className="text-xs text-success mt-2">
              Keep it up! 🌱
            </div>
          </Card>
        </div>

        {/* Charts */}
        <div className="mb-8">
          <CarbonFootprintChart />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Activities */}
          <div className="lg:col-span-2">
            <Card className="p-6 bg-gradient-card border-0">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-foreground">Recent Activities</h3>
                <Link to="/log-activity">
                  <Button variant="eco" size="sm">Log Activity</Button>
                </Link>
              </div>
              
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                    <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-secondary rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-foreground">{activity.action}</div>
                      <div className="text-sm text-muted-foreground">{activity.time}</div>
                    </div>
                    <div className="text-success font-medium">{activity.impact}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Achievements */}
          <div>
            <Card className="p-6 bg-gradient-card border-0">
              <h3 className="text-lg font-semibold text-foreground mb-6">Achievements</h3>
              
              <div className="space-y-4">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="flex items-start gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center mt-1 ${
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
              
              <Link to="/leaderboard" className="block mt-6">
                <Button variant="outline" className="w-full">View All Achievements</Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;