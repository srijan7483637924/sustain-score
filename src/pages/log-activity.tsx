import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Car, Zap, Trash, Leaf, Calculator } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const LogActivity = () => {
  const { toast } = useToast();
  const [activityType, setActivityType] = useState('');
  const [calculating, setCalculating] = useState(false);

  const activityTypes = [
    { value: 'transport', label: 'Transport', icon: Car, color: 'text-destructive' },
    { value: 'energy', label: 'Energy Usage', icon: Zap, color: 'text-accent' },
    { value: 'waste', label: 'Waste Management', icon: Trash, color: 'text-muted-foreground' },
    { value: 'other', label: 'Other Activities', icon: Leaf, color: 'text-success' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCalculating(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setCalculating(false);
    toast({
      title: "Activity logged successfully! 🌱",
      description: "Your carbon footprint has been updated with this activity.",
    });
  };

  const transportOptions = [
    { value: 'car', label: 'Car (Gasoline)', factor: 0.21 },
    { value: 'car-electric', label: 'Car (Electric)', factor: 0.05 },
    { value: 'bus', label: 'Public Bus', factor: 0.08 },
    { value: 'train', label: 'Train', factor: 0.04 },
    { value: 'bike', label: 'Bicycle', factor: 0 },
    { value: 'walk', label: 'Walking', factor: 0 }
  ];

  const wasteTypes = [
    { value: 'plastic', label: 'Plastic', factor: 6.0 },
    { value: 'paper', label: 'Paper', factor: 3.3 },
    { value: 'glass', label: 'Glass', factor: 0.5 },
    { value: 'food', label: 'Food Waste', factor: 2.5 },
    { value: 'electronics', label: 'Electronics', factor: 50.0 }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Log Your Activity</h1>
          <p className="text-muted-foreground">Track your environmental impact to make better choices</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Activity Type Selection */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-gradient-card border-0">
              <h3 className="text-lg font-semibold text-foreground mb-4">Activity Type</h3>
              
              <div className="space-y-3">
                {activityTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.value}
                      onClick={() => setActivityType(type.value)}
                      className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left flex items-center gap-3 ${
                        activityType === type.value
                          ? 'border-secondary bg-secondary/10 shadow-eco'
                          : 'border-border hover:border-secondary/50 hover:bg-muted/30'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${type.color}`} />
                      <div>
                        <div className="font-medium text-foreground">{type.label}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quick Stats */}
              <div className="mt-8 p-4 bg-gradient-subtle rounded-lg">
                <h4 className="font-medium text-foreground mb-3">Your Impact This Week</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Transport</span>
                    <span className="text-foreground font-medium">8.4 kg CO₂</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Energy</span>
                    <span className="text-foreground font-medium">5.2 kg CO₂</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Waste</span>
                    <span className="text-foreground font-medium">2.1 kg CO₂</span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between font-medium">
                    <span className="text-foreground">Total</span>
                    <span className="text-secondary">15.7 kg CO₂</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Activity Form */}
          <div className="lg:col-span-2">
            <Card className="p-6 bg-gradient-card border-0">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Transport Form */}
                {activityType === 'transport' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Car className="w-5 h-5 text-destructive" />
                      Transport Activity
                    </h3>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="transport-type">Transport Method</Label>
                        <Select required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select transport method" />
                          </SelectTrigger>
                          <SelectContent>
                            {transportOptions.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="distance">Distance (km)</Label>
                        <Input
                          id="distance"
                          type="number"
                          step="0.1"
                          placeholder="0.0"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="notes">Notes (optional)</Label>
                      <Textarea
                        id="notes"
                        placeholder="e.g., Work commute, grocery shopping..."
                        rows={3}
                      />
                    </div>
                  </div>
                )}

                {/* Energy Form */}
                {activityType === 'energy' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Zap className="w-5 h-5 text-accent" />
                      Energy Usage
                    </h3>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="energy-type">Energy Source</Label>
                        <Select required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select energy source" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="grid">Grid Electricity</SelectItem>
                            <SelectItem value="solar">Solar Panels</SelectItem>
                            <SelectItem value="wind">Wind Power</SelectItem>
                            <SelectItem value="gas">Natural Gas</SelectItem>
                            <SelectItem value="coal">Coal</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="kwh">Usage (kWh)</Label>
                        <Input
                          id="kwh"
                          type="number"
                          step="0.1"
                          placeholder="0.0"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="duration">Duration (hours)</Label>
                      <Input
                        id="duration"
                        type="number"
                        step="0.5"
                        placeholder="1.0"
                      />
                    </div>
                  </div>
                )}

                {/* Waste Form */}
                {activityType === 'waste' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Trash className="w-5 h-5 text-muted-foreground" />
                      Waste Management
                    </h3>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="waste-type">Waste Type</Label>
                        <Select required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select waste type" />
                          </SelectTrigger>
                          <SelectContent>
                            {wasteTypes.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="weight">Weight (kg)</Label>
                        <Input
                          id="weight"
                          type="number"
                          step="0.1"
                          placeholder="0.0"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="disposal">Disposal Method</Label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="How was it disposed?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="recycle">Recycled</SelectItem>
                          <SelectItem value="compost">Composted</SelectItem>
                          <SelectItem value="landfill">Sent to Landfill</SelectItem>
                          <SelectItem value="incinerate">Incinerated</SelectItem>
                          <SelectItem value="reuse">Reused/Donated</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {/* Other Activities */}
                {activityType === 'other' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Leaf className="w-5 h-5 text-success" />
                      Other Environmental Activities
                    </h3>

                    <div>
                      <Label htmlFor="activity">Activity Description</Label>
                      <Textarea
                        id="activity"
                        placeholder="Describe your eco-friendly activity (e.g., planted trees, used reusable bags, etc.)"
                        rows={4}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="impact">Estimated Impact</Label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="How significant was the impact?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="high">High Impact (-2.0+ kg CO₂)</SelectItem>
                          <SelectItem value="medium">Medium Impact (-1.0 kg CO₂)</SelectItem>
                          <SelectItem value="low">Low Impact (-0.5 kg CO₂)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                {activityType && (
                  <div className="flex gap-4 pt-4">
                    <Button 
                      type="submit" 
                      variant="hero" 
                      size="lg" 
                      disabled={calculating}
                      className="flex-1"
                    >
                      {calculating ? (
                        <>
                          <Calculator className="w-4 h-4 animate-spin" />
                          Calculating Impact...
                        </>
                      ) : (
                        <>
                          <Leaf className="w-4 h-4" />
                          Log Activity
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogActivity;
