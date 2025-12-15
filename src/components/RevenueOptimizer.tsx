import { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, Users, Package, MapPin, Clock, Target, Zap, Route, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';

interface RouteOpportunity {
  id: string;
  from: string;
  to: string;
  estimatedRevenue: number;
  passengerDemand: number;
  packageDemand: number;
  distance: number;
  duration: number;
  peakMultiplier: number;
  confidence: number;
}

interface EarningsBreakdown {
  passengers: number;
  packages: number;
  peakBonus: number;
  total: number;
}

export function RevenueOptimizer() {
  const [selectedRoute, setSelectedRoute] = useState<RouteOpportunity | null>(null);
  const [currentEarnings, setCurrentEarnings] = useState(0);
  const [dailyTarget] = useState(500);

  // Mock high-revenue route opportunities
  const topRoutes: RouteOpportunity[] = [
    {
      id: '1',
      from: 'Dubai Airport',
      to: 'Downtown Dubai',
      estimatedRevenue: 180,
      passengerDemand: 95,
      packageDemand: 80,
      distance: 15,
      duration: 25,
      peakMultiplier: 1.8,
      confidence: 92
    },
    {
      id: '2', 
      from: 'Business Bay',
      to: 'Dubai Marina',
      estimatedRevenue: 145,
      passengerDemand: 85,
      packageDemand: 70,
      distance: 12,
      duration: 20,
      peakMultiplier: 1.5,
      confidence: 88
    },
    {
      id: '3',
      from: 'DIFC',
      to: 'Mall of Emirates',
      estimatedRevenue: 120,
      passengerDemand: 75,
      packageDemand: 90,
      distance: 18,
      duration: 30,
      peakMultiplier: 1.3,
      confidence: 85
    }
  ];

  const calculateEarnings = (route: RouteOpportunity): EarningsBreakdown => {
    const basePassenger = 60;
    const basePackage = 35;
    const passengers = Math.floor(basePassenger * (route.passengerDemand / 100) * route.peakMultiplier);
    const packages = Math.floor(basePackage * (route.packageDemand / 100));
    const peakBonus = Math.floor((passengers + packages) * (route.peakMultiplier - 1));
    
    return {
      passengers,
      packages,
      peakBonus,
      total: passengers + packages + peakBonus
    };
  };

  const selectRoute = (route: RouteOpportunity) => {
    setSelectedRoute(route);
  };

  const startOptimizedRide = () => {
    if (selectedRoute) {
      const earnings = calculateEarnings(selectedRoute);
      setCurrentEarnings(prev => prev + earnings.total);
      setSelectedRoute(null);
    }
  };

  return (
    <div className="container mx-auto py-8 px-4 space-y-8 max-w-6xl">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Revenue Optimizer</h1>
        <p className="text-muted-foreground">Maximize your earnings with intelligent route suggestions</p>
      </div>

      {/* Daily Progress */}
      <Card className="border-t-4 border-t-green-500">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Daily Earnings Progress
            </span>
            <span className="text-2xl font-bold text-green-600">AED {currentEarnings}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Progress to target</span>
              <span>{Math.round((currentEarnings / dailyTarget) * 100)}%</span>
            </div>
            <Progress value={(currentEarnings / dailyTarget) * 100} className="h-3" />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Current: AED {currentEarnings}</span>
              <span>Target: AED {dailyTarget}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Top Revenue Routes */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          High-Revenue Opportunities
        </h2>
        
        <div className="grid gap-4">
          {topRoutes.map((route, index) => {
            const earnings = calculateEarnings(route);
            return (
              <Card 
                key={route.id} 
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedRoute?.id === route.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => selectRoute(route)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-lg">
                        #{index + 1}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{route.from} → {route.to}</h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {route.distance}km
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {route.duration}min
                          </span>
                          <Badge variant="outline" className="text-green-600">
                            {route.confidence}% confidence
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-3xl font-bold text-green-600">
                        AED {earnings.total}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Est. revenue per trip
                      </div>
                    </div>
                  </div>
                  
                  <Separator className="my-4" />
                  
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-blue-600 mb-1">
                        <Users className="h-4 w-4" />
                        <span className="font-semibold">Passengers</span>
                      </div>
                      <div className="text-lg font-bold">AED {earnings.passengers}</div>
                      <div className="text-xs text-muted-foreground">{route.passengerDemand}% demand</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-orange-600 mb-1">
                        <Package className="h-4 w-4" />
                        <span className="font-semibold">Packages</span>
                      </div>
                      <div className="text-lg font-bold">AED {earnings.packages}</div>
                      <div className="text-xs text-muted-foreground">{route.packageDemand}% demand</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-purple-600 mb-1">
                        <Zap className="h-4 w-4" />
                        <span className="font-semibold">Peak Bonus</span>
                      </div>
                      <div className="text-lg font-bold">AED {earnings.peakBonus}</div>
                      <div className="text-xs text-muted-foreground">{route.peakMultiplier}x multiplier</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Selected Route Details */}
      {selectedRoute && (
        <Card className="border-t-4 border-t-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Route className="h-5 w-5" />
              Optimize This Route
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg">
              <h3 className="font-bold text-lg mb-2">{selectedRoute.from} → {selectedRoute.to}</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Distance:</span>
                  <div className="font-semibold">{selectedRoute.distance}km</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Duration:</span>
                  <div className="font-semibold">{selectedRoute.duration}min</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Peak Multiplier:</span>
                  <div className="font-semibold text-purple-600">{selectedRoute.peakMultiplier}x</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Confidence:</span>
                  <div className="font-semibold text-green-600">{selectedRoute.confidence}%</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold">Revenue Optimization Tips:</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                  <Users className="h-4 w-4 text-blue-600" />
                  <span>Accept 2-3 passengers for maximum seat utilization</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-orange-50 rounded">
                  <Package className="h-4 w-4 text-orange-600" />
                  <span>Carry 1-2 packages in trunk space for extra income</span>
                </div>
                <div className="flex items-center gap-2 p-2 bg-purple-50 rounded">
                  <Zap className="h-4 w-4 text-purple-600" />
                  <span>Peak hours active - {selectedRoute.peakMultiplier}x earnings multiplier</span>
                </div>
              </div>
            </div>
            
            <Button 
              size="lg" 
              className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
              onClick={startOptimizedRide}
            >
              <DollarSign className="mr-2 h-5 w-5" />
              Start Optimized Ride - Earn AED {calculateEarnings(selectedRoute).total}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Revenue Insights */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Today's Best Opportunities
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Airport Routes</span>
                <Badge className="bg-green-500">High Demand</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Business District</span>
                <Badge className="bg-orange-500">Peak Hours</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Mall Deliveries</span>
                <Badge className="bg-blue-500">Package Heavy</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Earnings Potential
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm">Hourly Rate Potential:</span>
                <span className="font-bold text-green-600">AED 85-120</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Daily Target:</span>
                <span className="font-bold">AED {dailyTarget}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Weekly Potential:</span>
                <span className="font-bold text-blue-600">AED 3,500+</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}