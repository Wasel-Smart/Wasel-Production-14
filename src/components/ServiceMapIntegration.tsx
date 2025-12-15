import { useState, useEffect } from 'react';
import { MapPin, Car, Package, Users, Zap, Navigation } from 'lucide-react';
import { MapComponent } from './MapComponent';
import { LiveTripSharing } from './LiveTripSharing';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface ServiceLocation {
  lat: number;
  lng: number;
  label: string;
  type: 'start' | 'stop' | 'destination' | 'current' | 'driver' | 'passenger' | 'package';
  serviceType: 'ride' | 'delivery' | 'live-trip';
  status?: 'active' | 'completed' | 'pending';
}

interface ServiceMapIntegrationProps {
  currentUserId: string;
  activeServices: {
    rides: Array<{ id: string; route: ServiceLocation[]; status: string }>;
    deliveries: Array<{ id: string; route: ServiceLocation[]; status: string }>;
    liveTrips: Array<{ id: string; route: ServiceLocation[]; participants: number }>;
  };
}

export function ServiceMapIntegration({ 
  currentUserId, 
  activeServices 
}: ServiceMapIntegrationProps) {
  const [selectedService, setSelectedService] = useState<string>('overview');
  const [mapTheme, setMapTheme] = useState<'light' | 'dark' | 'neon'>('neon');
  const [allLocations, setAllLocations] = useState<ServiceLocation[]>([]);

  // Aggregate all service locations
  useEffect(() => {
    const locations: ServiceLocation[] = [];
    
    // Add ride locations
    activeServices.rides.forEach(ride => {
      locations.push(...ride.route.map(loc => ({
        ...loc,
        serviceType: 'ride' as const
      })));
    });

    // Add delivery locations
    activeServices.deliveries.forEach(delivery => {
      locations.push(...delivery.route.map(loc => ({
        ...loc,
        serviceType: 'delivery' as const
      })));
    });

    // Add live trip locations
    activeServices.liveTrips.forEach(trip => {
      locations.push(...trip.route.map(loc => ({
        ...loc,
        serviceType: 'live-trip' as const
      })));
    });

    setAllLocations(locations);
  }, [activeServices]);

  const getServiceIcon = (serviceType: string) => {
    switch (serviceType) {
      case 'ride': return <Car className="w-4 h-4" />;
      case 'delivery': return <Package className="w-4 h-4" />;
      case 'live-trip': return <Users className="w-4 h-4" />;
      default: return <MapPin className="w-4 h-4" />;
    }
  };

  const getServiceColor = (serviceType: string) => {
    switch (serviceType) {
      case 'ride': return 'bg-blue-500';
      case 'delivery': return 'bg-purple-500';
      case 'live-trip': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Service Overview Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-500" />
              Service Map Integration
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setMapTheme(mapTheme === 'neon' ? 'light' : mapTheme === 'light' ? 'dark' : 'neon')}
              >
                Theme: {mapTheme}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Active Rides */}
            <div className="flex items-center gap-3 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
              <div className="p-2 bg-blue-500 rounded-lg">
                <Car className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-blue-600">Active Rides</p>
                <p className="text-2xl font-bold">{activeServices.rides.length}</p>
              </div>
            </div>

            {/* Active Deliveries */}
            <div className="flex items-center gap-3 p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
              <div className="p-2 bg-purple-500 rounded-lg">
                <Package className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-purple-600">Deliveries</p>
                <p className="text-2xl font-bold">{activeServices.deliveries.length}</p>
              </div>
            </div>

            {/* Live Trips */}
            <div className="flex items-center gap-3 p-4 bg-green-500/10 rounded-lg border border-green-500/20">
              <div className="p-2 bg-green-500 rounded-lg">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-green-600">Live Trips</p>
                <p className="text-2xl font-bold">{activeServices.liveTrips.length}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Service Tabs */}
      <Tabs value={selectedService} onValueChange={setSelectedService}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="rides">Rides</TabsTrigger>
          <TabsTrigger value="deliveries">Deliveries</TabsTrigger>
          <TabsTrigger value="live-trips">Live Trips</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Services Map</CardTitle>
            </CardHeader>
            <CardContent>
              <MapComponent
                locations={allLocations}
                showRoute={true}
                futuristic={true}
                liveTracking={true}
                theme={mapTheme}
                height="600px"
              />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Rides Tab */}
        <TabsContent value="rides" className="space-y-4">
          {activeServices.rides.map((ride) => (
            <Card key={ride.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Car className="w-5 h-5 text-blue-500" />
                    Ride {ride.id.slice(-6)}
                  </CardTitle>
                  <Badge variant={ride.status === 'active' ? 'default' : 'secondary'}>
                    {ride.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <MapComponent
                  locations={ride.route}
                  showRoute={true}
                  futuristic={true}
                  theme={mapTheme}
                  height="400px"
                />
              </CardContent>
            </Card>
          ))}
          
          {activeServices.rides.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <Car className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-500">No active rides</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Deliveries Tab */}
        <TabsContent value="deliveries" className="space-y-4">
          {activeServices.deliveries.map((delivery) => (
            <Card key={delivery.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Package className="w-5 h-5 text-purple-500" />
                    Delivery {delivery.id.slice(-6)}
                  </CardTitle>
                  <Badge variant={delivery.status === 'active' ? 'default' : 'secondary'}>
                    {delivery.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <MapComponent
                  locations={delivery.route}
                  showRoute={true}
                  futuristic={true}
                  theme={mapTheme}
                  height="400px"
                />
              </CardContent>
            </Card>
          ))}
          
          {activeServices.deliveries.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <Package className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-500">No active deliveries</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Live Trips Tab */}
        <TabsContent value="live-trips" className="space-y-4">
          {activeServices.liveTrips.map((trip) => (
            <LiveTripSharing
              key={trip.id}
              tripId={trip.id}
              currentUserId={currentUserId}
              route={trip.route}
            />
          ))}
          
          {activeServices.liveTrips.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <Users className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-500">No active live trips</p>
                <Button className="mt-4">
                  <Navigation className="w-4 h-4 mr-2" />
                  Start Live Trip
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}