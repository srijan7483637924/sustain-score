import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const CarbonFootprintChart = () => {
  const weeklyData = [
    { day: 'Mon', emissions: 2.4, target: 3.0 },
    { day: 'Tue', emissions: 1.8, target: 3.0 },
    { day: 'Wed', emissions: 3.2, target: 3.0 },
    { day: 'Thu', emissions: 2.1, target: 3.0 },
    { day: 'Fri', emissions: 1.6, target: 3.0 },
    { day: 'Sat', emissions: 2.8, target: 3.0 },
    { day: 'Sun', emissions: 1.9, target: 3.0 },
  ];

  const categoryData = [
    { name: 'Transport', value: 45, color: 'hsl(var(--destructive))' },
    { name: 'Electricity', value: 30, color: 'hsl(var(--accent))' },
    { name: 'Waste', value: 15, color: 'hsl(var(--secondary))' },
    { name: 'Other', value: 10, color: 'hsl(var(--muted))' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Weekly Emissions Chart */}
      <div className="bg-gradient-card rounded-xl p-6 shadow-subtle">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <div className="w-2 h-2 bg-secondary rounded-full"></div>
          Weekly Carbon Footprint
        </h3>
        
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Bar 
                dataKey="emissions" 
                fill="hsl(var(--secondary))"
                radius={[4, 4, 0, 0]}
              />
              <Bar 
                dataKey="target" 
                fill="hsl(var(--muted))"
                radius={[4, 4, 0, 0]}
                opacity={0.3}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <p className="text-sm text-muted-foreground mt-4">
          Daily emissions in kg CO₂. Target: 3.0 kg/day
        </p>
      </div>

      {/* Emissions by Category */}
      <div className="bg-gradient-card rounded-xl p-6 shadow-subtle">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <div className="w-2 h-2 bg-primary rounded-full"></div>
          Emissions by Category
        </h3>
        
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="grid grid-cols-2 gap-2 mt-4">
          {categoryData.map((category, index) => (
            <div key={index} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: category.color }}
              ></div>
              <span className="text-sm text-muted-foreground">
                {category.name}: {category.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CarbonFootprintChart;