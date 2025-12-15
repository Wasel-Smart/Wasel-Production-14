import { useState, useEffect } from 'react';
import { Zap, MapPin, Battery, Leaf, DollarSign, Clock, Navigation, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface ChargingStation {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  distance: number;
  chargerTypes: string[];
  availability: number;
  pricing: number;
  fastCharge: boolean;
  rating: number;
}

interface EVBonus {
  type: string;
  multiplier: number;
  description: string;
  earnings: number;
}

export function ElectricVehicleHub() {
  const [batteryLevel, setBatteryLevel] = useState(75);
  const [currentLocation, setCurrentLocation] = useState({ lat: 25.2048, lng: 55.2708 });
  const [nearbyStations, setNearbyStations] = useState<ChargingStation[]>([]);
  const [selectedStation, setSelectedStation] = useState<ChargingStation | null>(null);
  const [evBonuses, setEvBonuses] = useState<EVBonus[]>([]);

  // Mock charging stations data
  useEffect(() => {
    const stations: ChargingStation[] = [
      {
        id: '1',
        name: 'DEWA Charging Station - Dubai Mall',
        address: 'Dubai Mall, Downtown Dubai',
        lat: 25.1972,
        lng: 55.2744,
        distance: 2.5,
        chargerTypes: ['Type 2', 'CCS', 'CHAdeMO'],
        availability: 8,
        pricing: 0.75,
        fastCharge: true,
        rating: 4.8,
      },
      {
        id: '2',
        name: 'ADNOC EV Station - Marina',
        address: 'Dubai Marina Mall',
        lat: 25.0657, 
        lng: 55.1413,
        distance: 1.2,
        chargerTypes: ['Type 2', 'CCS'],
        availability: 3,
        pricing: 0.65,
        fastCharge: true,
        rating: 4.6,
      },
      {
        id: '3',
        name: 'Tesla Supercharger - JBR',
        address: 'Jumeirah Beach Residence',
        lat: 25.0776,
        lng: 55.1390,
        distance: 0.8,
        chargerTypes: ['Tesla', 'CCS'],
        availability: 12,
        pricing: 0.85,
        fastCharge: true,
        rating: 4.9,
      },
    ];
    setNearbyStations(stations);

    // Mock EV bonuses
    const bonuses: EVBonus[] = [
      {
        type: 'Eco-Friendly Bonus',
        multiplier: 1.25,
        description: '25% extra for zero emissions',
        earnings: 15,
      },
      {
        type: 'Green Route Premium',
        multiplier: 1.15,
        description: '15% bonus for sustainable transport',
        earnings: 8,
      },
      {
        type: 'Carbon Offset Reward',
        multiplier: 1.10,
        description: '10% reward for environmental impact',
        earnings: 5,
      },
    ];
    setEvBonuses(bonuses);
  }, []);

  const calculateRange = (batteryLevel: number): number => {
    return Math.round((batteryLevel / 100) * 400); // Assuming 400km max range
  };

  const getChargingTime = (station: ChargingStation): string => {
    if (station.fastCharge) {
      return '20-45 min';
    }
    return '1-3 hours';
  };

  const getBatteryColor = (level: number): string => {
    if (level > 50) return 'text-green-600';
    if (level > 20) return 'text-yellow-600';
    return 'text-red-600';
  };

  const totalEVBonus = evBonuses.reduce((sum, bonus) => sum + bonus.earnings, 0);

  return (
    <div className="container mx-auto py-8 px-4 space-y-8 max-w-6xl">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight flex items-center justify-center gap-2">
          <Zap className="h-8 w-8 text-green-600" />
          Electric Vehicle Hub
        </h1>
        <p className="text-muted-foreground">Maximize earnings with eco-friendly rides and charging optimization</p>
      </div>

      {/* EV Status Dashboard */}
      <Card className="border-t-4 border-t-green-500">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Battery className="h-5 w-5" />
            Vehicle Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className={`text-4xl font-bold ${getBatteryColor(batteryLevel)} mb-2`}>
                {batteryLevel}%
              </div>
              <Progress value={batteryLevel} className="mb-2" />
              <p className="text-sm text-muted-foreground">Battery Level</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {calculateRange(batteryLevel)}km
              </div>
              <p className="text-sm text-muted-foreground">Estimated Range</p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">
                +AED {totalEVBonus}
              </div>
              <p className="text-sm text-muted-foreground">EV Bonus Today</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="bonuses" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="bonuses">EV Bonuses</TabsTrigger>
          <TabsTrigger value="charging">Charging Stations</TabsTrigger>
          <TabsTrigger value="tips">EV Tips</TabsTrigger>
        </TabsList>

        {/* EV Bonuses Tab */}
        <TabsContent value="bonuses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Leaf className="h-5 w-5 text-green-600" />
                Electric Vehicle Earnings Boost
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {evBonuses.map((bonus, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-green-800">{bonus.type}</h3>
                    <p className="text-sm text-green-600">{bonus.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-700">+AED {bonus.earnings}</div>
                    <Badge className="bg-green-500">{bonus.multiplier}x</Badge>
                  </div>
                </div>
              ))}
              
              <div className="mt-6 p-4 bg-gradient-to-r from-green-100 to-blue-100 rounded-lg">
                <h3 className="font-bold text-lg mb-2">Why Choose Electric?</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-green-600" />
                    <span>Up to 50% higher earnings per trip</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Leaf className="h-4 w-4 text-green-600" />
                    <span>Zero emissions, better for environment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-green-600" />
                    <span>Higher passenger ratings for eco-rides</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-green-600" />
                    <span>Lower operating costs</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Charging Stations Tab */}
        <TabsContent value="charging" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Nearby Charging Stations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {nearbyStations.map((station) => (
                <div 
                  key={station.id} 
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedStation?.id === station.id ? 'border-green-500 bg-green-50' : 'hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedStation(station)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold">{station.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{station.address}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-2">
                        {station.chargerTypes.map((type) => (
                          <Badge key={type} variant="outline" className="text-xs">
                            {type}
                          </Badge>
                        ))}
                        {station.fastCharge && (
                          <Badge className="bg-orange-500 text-xs">Fast Charge</Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Navigation className="h-3 w-3" />
                          {station.distance}km away
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {getChargingTime(station)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-500" />
                          {station.rating}
                        </span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-lg font-bold">AED {station.pricing}/kWh</div>
                      <div className="text-sm text-green-600">
                        {station.availability} available
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {selectedStation && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold mb-2">Charging Instructions for {selectedStation.name}:</h4>
                  <ol className="text-sm space-y-1 list-decimal list-inside">
                    <li>Park in designated EV charging bay</li>
                    <li>Use Wassel app to scan QR code or tap NFC</li>
                    <li>Select charging connector type: {selectedStation.chargerTypes.join(' or ')}</li>
                    <li>Connect cable to your vehicle</li>
                    <li>Charging will start automatically</li>
                    <li>Monitor progress in app - estimated time: {getChargingTime(selectedStation)}</li>
                    <li>Payment processed automatically via Wassel wallet</li>
                  </ol>
                  
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" className="bg-green-600">
                      <Navigation className="h-4 w-4 mr-1" />
                      Navigate Here
                    </Button>
                    <Button size="sm" variant="outline">
                      Reserve Spot
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* EV Tips Tab */}
        <TabsContent value="tips" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Charging Optimization</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <Zap className="h-4 w-4 text-blue-500 mt-0.5" />
                  <span>Charge during off-peak hours (11 PM - 6 AM) for 30% lower rates</span>
                </div>
                <div className="flex items-start gap-2">
                  <Battery className="h-4 w-4 text-green-500 mt-0.5" />
                  <span>Maintain 20-80% charge for optimal battery health</span>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="h-4 w-4 text-orange-500 mt-0.5" />
                  <span>Plan charging stops during passenger breaks</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-purple-500 mt-0.5" />
                  <span>Use route planning to optimize charging locations</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Earnings Maximization</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <DollarSign className="h-4 w-4 text-green-500 mt-0.5" />
                  <span>Advertise eco-friendly rides for premium pricing</span>
                </div>
                <div className="flex items-start gap-2">
                  <Leaf className="h-4 w-4 text-green-500 mt-0.5" />
                  <span>Target environmentally conscious passengers</span>
                </div>
                <div className="flex items-start gap-2">
                  <Star className="h-4 w-4 text-yellow-500 mt-0.5" />
                  <span>Maintain high ratings for EV bonus eligibility</span>
                </div>
                <div className="flex items-start gap-2">
                  <Zap className="h-4 w-4 text-blue-500 mt-0.5" />
                  <span>Combine trips near charging stations</span>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Emergency Charging Protocol</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-red-50 p-4 rounded-lg">
                <h4 className="font-semibold text-red-800 mb-2">If Battery Drops Below 15%:</h4>
                <ol className="text-sm space-y-1 list-decimal list-inside text-red-700">
                  <li>Immediately locate nearest charging station via app</li>
                  <li>Inform current passengers about brief charging stop</li>
                  <li>Use emergency fast-charging (higher cost but necessary)</li>
                  <li>Contact Wassel support for assistance if needed: +971-800-WASSEL</li>
                  <li>Enable "Low Battery Mode" in driver app for priority routing</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}