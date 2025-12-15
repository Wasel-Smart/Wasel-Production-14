import { useState } from 'react';
import { ServiceMapIntegration } from './ServiceMapIntegration';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Zap, MapPin, Car, Package, Users } from 'lucide-react';

export function MapDemo() {
  const [demoData] = useState({
    currentUserId: 'demo-user-123',
    activeServices: {
      rides: [
        {
          id: 'ride-001',
          status: 'active',
          route: [
            { lat: 25.2048, lng: 55.2708, label: 'Dubai Mall', type: 'start' as const },
            { lat: 25.1972, lng: 55.2744, label: 'Burj Khalifa', type: 'stop' as const },
            { lat: 25.1951, lng: 55.2820, label: 'Dubai Fountain', type: 'destination' as const }
          ]
        },
        {
          id: 'ride-002', 
          status: 'pending',
          route: [
            { lat: 25.2285, lng: 55.3273, label: 'Dubai Airport', type: 'start' as const },
            { lat: 25.2048, lng: 55.2708, label: 'Dubai Mall', type: 'destination' as const }
          ]
        }
      ],
      deliveries: [
        {
          id: 'delivery-001',
          status: 'active',
          route: [
            { lat: 25.2582, lng: 55.3047, label: 'Pickup: Restaurant', type: 'start' as const },
            { lat: 25.2285, lng: 55.2923, label: 'Customer Location', type: 'destination' as const }
          ]
        }
      ],
      liveTrips: [
        {
          id: 'live-trip-001',
          participants: 3,
          route: [
            { lat: 25.2048, lng: 55.2708, label: 'Meeting Point', type: 'start' as const },
            { lat: 25.1972, lng: 55.2744, label: 'Scenic Stop', type: 'stop' as const },
            { lat: 25.1951, lng: 55.2820, label: 'Final Destination', type: 'destination' as const }
          ]
        }
      ]
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="bg-black/20 backdrop-blur-sm border-green-400/30">
          <CardHeader>
            <CardTitle className="text-center text-3xl font-bold text-white flex items-center justify-center gap-3">
              <Zap className="w-8 h-8 text-yellow-400" />
              Wassel Futuristic Map System
              <Zap className="w-8 h-8 text-yellow-400" />
            </CardTitle>
            <p className="text-center text-gray-300 mt-2">
              Experience next-generation interactive mapping with live tracking, animations, and real-time collaboration
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-500/20 rounded-lg border border-blue-400/30">
                <Car className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                <p className="text-blue-300 font-semibold">Smart Routing</p>
                <p className="text-xs text-gray-400">AI-powered route optimization</p>
              </div>
              <div className="text-center p-4 bg-green-500/20 rounded-lg border border-green-400/30">
                <MapPin className="w-8 h-8 mx-auto mb-2 text-green-400" />
                <p className="text-green-300 font-semibold">Live Tracking</p>
                <p className="text-xs text-gray-400">Real-time location sharing</p>
              </div>
              <div className="text-center p-4 bg-purple-500/20 rounded-lg border border-purple-400/30">
                <Package className="w-8 h-8 mx-auto mb-2 text-purple-400" />
                <p className="text-purple-300 font-semibold">Multi-Service</p>
                <p className="text-xs text-gray-400">Rides, deliveries, and more</p>
              </div>
              <div className="text-center p-4 bg-yellow-500/20 rounded-lg border border-yellow-400/30">
                <Users className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
                <p className="text-yellow-300 font-semibold">Collaboration</p>
                <p className="text-xs text-gray-400">Share trips with friends</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features List */}
        <Card className="bg-black/20 backdrop-blur-sm border-green-400/30">
          <CardHeader>
            <CardTitle className="text-white">🚀 Enhanced Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <h4 className="font-semibold text-green-400">✨ Visual Enhancements</h4>
                <ul className="space-y-1 text-gray-300">
                  <li>• Futuristic neon-themed UI</li>
                  <li>• Animated route drawing</li>
                  <li>• Glowing markers with pulse effects</li>
                  <li>• Dark/Light/Neon theme switching</li>
                  <li>• Gradient backgrounds and borders</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-blue-400">🔧 Functional Features</h4>
                <ul className="space-y-1 text-gray-300">
                  <li>• Real-time location tracking</li>
                  <li>• Live trip sharing with codes</li>
                  <li>• Multi-participant collaboration</li>
                  <li>• Service integration (rides/deliveries)</li>
                  <li>• Presence detection and status</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Demo */}
        <ServiceMapIntegration
          currentUserId={demoData.currentUserId}
          activeServices={demoData.activeServices}
        />

        {/* Instructions */}
        <Card className="bg-black/20 backdrop-blur-sm border-green-400/30">
          <CardHeader>
            <CardTitle className="text-white">🎮 How to Use</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-300">
              <div>
                <h4 className="font-semibold text-yellow-400 mb-2">1. Navigation</h4>
                <p>Switch between Overview, Rides, Deliveries, and Live Trips tabs to explore different services.</p>
              </div>
              <div>
                <h4 className="font-semibold text-yellow-400 mb-2">2. Live Tracking</h4>
                <p>Click "Start Live Tracking" to share your real-time location with other participants.</p>
              </div>
              <div>
                <h4 className="font-semibold text-yellow-400 mb-2">3. Trip Sharing</h4>
                <p>Use the share button to invite others to join your trip using the generated code.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}