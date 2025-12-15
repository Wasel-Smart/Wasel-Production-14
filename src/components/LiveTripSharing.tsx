import { useState, useEffect, useRef } from 'react';
import { Share2, Users, MapPin, Zap, Eye, EyeOff } from 'lucide-react';
import { FuturisticMap } from './FuturisticMap';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { supabase } from '../lib/supabase';

interface Participant {
  id: string;
  name: string;
  role: 'driver' | 'passenger';
  location?: { lat: number; lng: number };
  lastSeen: Date;
  isOnline: boolean;
}

interface LiveTripSharingProps {
  tripId: string;
  currentUserId: string;
  route: Array<{ lat: number; lng: number; label: string }>;
  onParticipantUpdate?: (participants: Participant[]) => void;
}

export function LiveTripSharing({ 
  tripId, 
  currentUserId, 
  route,
  onParticipantUpdate 
}: LiveTripSharingProps) {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [isSharing, setIsSharing] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [shareCode, setShareCode] = useState<string>('');
  const [isVisible, setIsVisible] = useState(true);
  const channelRef = useRef<any>(null);

  // Generate shareable trip code
  useEffect(() => {
    const code = `WASSEL-${tripId.slice(-6).toUpperCase()}`;
    setShareCode(code);
  }, [tripId]);

  // Initialize real-time channel
  useEffect(() => {
    const channel = supabase.channel(`trip-${tripId}`, {
      config: { presence: { key: currentUserId } }
    });

    // Track presence
    channel
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState();
        const activeParticipants: Participant[] = [];
        
        Object.keys(state).forEach(userId => {
          const presence = state[userId][0];
          activeParticipants.push({
            id: userId,
            name: presence.name || 'Unknown User',
            role: presence.role || 'passenger',
            location: presence.location,
            lastSeen: new Date(presence.lastSeen),
            isOnline: true
          });
        });
        
        setParticipants(activeParticipants);
        onParticipantUpdate?.(activeParticipants);
      })
      .on('presence', { event: 'join' }, ({ key, newPresences }) => {
        console.log('User joined:', key, newPresences);
      })
      .on('presence', { event: 'leave' }, ({ key, leftPresences }) => {
        console.log('User left:', key, leftPresences);
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await channel.track({
            name: 'Current User', // Replace with actual user name
            role: 'passenger', // Replace with actual role
            location: currentLocation,
            lastSeen: new Date().toISOString()
          });
        }
      });

    channelRef.current = channel;

    return () => {
      channel.unsubscribe();
    };
  }, [tripId, currentUserId, currentLocation]);

  // Start location sharing
  const startSharing = () => {
    if (!navigator.geolocation) return;

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        
        setCurrentLocation(location);
        setIsSharing(true);

        // Update presence with new location
        if (channelRef.current) {
          channelRef.current.track({
            name: 'Current User',
            role: 'passenger',
            location,
            lastSeen: new Date().toISOString()
          });
        }
      },
      (error) => {
        console.error('Location error:', error);
        setIsSharing(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 1000
      }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  };

  // Prepare map locations
  const mapLocations = [
    ...route.map((loc, index) => ({
      ...loc,
      type: index === 0 ? 'start' : index === route.length - 1 ? 'destination' : 'stop',
      animated: false,
      pulse: false
    })),
    ...participants.map(participant => ({
      lat: participant.location?.lat || 0,
      lng: participant.location?.lng || 0,
      label: `${participant.name} (${participant.role})`,
      type: participant.role,
      animated: true,
      pulse: participant.isOnline
    })).filter(p => p.lat !== 0 && p.lng !== 0)
  ];

  // Share trip function
  const shareTrip = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join my Wassel trip!',
          text: `Track my live location and join the trip using code: ${shareCode}`,
          url: `${window.location.origin}/join-trip/${shareCode}`
        });
      } catch (error) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`Join my Wassel trip! Code: ${shareCode}\n${window.location.origin}/join-trip/${shareCode}`);
    }
  };

  return (
    <div className="space-y-4">
      {/* Trip Sharing Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-500" />
              Live Trip Sharing
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsVisible(!isVisible)}
              >
                {isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </Button>
              <Badge variant="outline" className="font-mono">
                {shareCode}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={shareTrip}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share Trip
            </Button>
            
            {!isSharing ? (
              <Button
                onClick={startSharing}
                variant="outline"
                className="border-green-500 text-green-500 hover:bg-green-500/10"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Start Live Tracking
              </Button>
            ) : (
              <Button
                onClick={() => setIsSharing(false)}
                variant="outline"
                className="border-red-500 text-red-500 hover:bg-red-500/10"
              >
                Stop Tracking
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Participants List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-500" />
            Trip Participants ({participants.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {participants.map((participant) => (
              <div
                key={participant.id}
                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className={`
                    w-3 h-3 rounded-full
                    ${participant.isOnline ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}
                  `} />
                  <div>
                    <p className="font-medium">{participant.name}</p>
                    <p className="text-sm text-muted-foreground capitalize">
                      {participant.role}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant={participant.role === 'driver' ? 'default' : 'secondary'}>
                    {participant.role}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">
                    {participant.isOnline ? 'Online' : 'Last seen: ' + participant.lastSeen.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            
            {participants.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No participants yet</p>
                <p className="text-sm">Share your trip code to invite others</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Live Map */}
      {isVisible && (
        <Card>
          <CardContent className="p-0">
            <FuturisticMap
              locations={mapLocations}
              showRoute={true}
              liveTracking={isSharing}
              theme="neon"
              height="600px"
              onLocationUpdate={setCurrentLocation}
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}