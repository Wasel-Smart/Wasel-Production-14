import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, Navigation, Zap, Users, Car, Package } from 'lucide-react';

interface MapLocation {
  lat: number;
  lng: number;
  label: string;
  type: 'start' | 'stop' | 'destination' | 'current' | 'driver' | 'passenger' | 'package';
  animated?: boolean;
  pulse?: boolean;
}

interface FuturisticMapProps {
  locations: MapLocation[];
  showRoute?: boolean;
  liveTracking?: boolean;
  theme?: 'dark' | 'light' | 'neon';
  height?: string;
  onLocationUpdate?: (location: { lat: number; lng: number }) => void;
}

export function FuturisticMap({ 
  locations, 
  showRoute = true, 
  liveTracking = false,
  theme = 'dark',
  height = '500px',
  onLocationUpdate 
}: FuturisticMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [isTracking, setIsTracking] = useState(false);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const mapCenter = locations.length > 0 
      ? [locations[0].lat, locations[0].lng] as [number, number]
      : [25.2048, 55.2708] as [number, number];

    const map = L.map(mapContainerRef.current, {
      zoomControl: false,
      attributionControl: false,
    }).setView(mapCenter, 12);

    // Futuristic tile layers based on theme
    const tileUrls = {
      dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      light: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
      neon: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    };

    L.tileLayer(tileUrls[theme], {
      maxZoom: 19,
    }).addTo(map);

    // Add custom zoom control
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    mapRef.current = map;

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      map.remove();
      mapRef.current = null;
    };
  }, [theme]);

  // Create futuristic markers
  const createFuturisticMarker = (location: MapLocation) => {
    const colors = {
      start: '#00ff88',
      destination: '#ff0088',
      stop: '#ffaa00',
      current: '#00aaff',
      driver: '#ff4444',
      passenger: '#4444ff',
      package: '#aa44ff'
    };

    const icons = {
      start: '🚀',
      destination: '🎯',
      stop: '⭐',
      current: '📍',
      driver: '🚗',
      passenger: '👤',
      package: '📦'
    };

    const color = colors[location.type] || '#00ff88';
    const icon = icons[location.type] || '📍';
    const pulseClass = location.pulse ? 'animate-pulse' : '';

    return L.divIcon({
      className: 'futuristic-marker',
      html: `
        <div class="relative ${pulseClass}">
          <div class="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white to-transparent opacity-20 animate-spin"></div>
          <div style="
            background: linear-gradient(135deg, ${color}aa, ${color});
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: 2px solid ${color};
            box-shadow: 0 0 20px ${color}66, inset 0 0 10px ${color}33;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            animation: ${location.animated ? 'glow 2s ease-in-out infinite alternate' : 'none'};
          ">
            ${icon}
          </div>
          ${location.pulse ? `
            <div style="
              position: absolute;
              top: -5px;
              left: -5px;
              width: 50px;
              height: 50px;
              border: 2px solid ${color};
              border-radius: 50%;
              animation: pulse-ring 2s ease-out infinite;
            "></div>
          ` : ''}
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 20],
      popupAnchor: [0, -20],
    });
  };

  // Animate route drawing
  const animateRoute = (routePoints: [number, number][]) => {
    if (!mapRef.current || routePoints.length < 2) return;

    const map = mapRef.current;
    let currentIndex = 0;
    const animatedPoints: [number, number][] = [];

    const drawSegment = () => {
      if (currentIndex < routePoints.length - 1) {
        animatedPoints.push(routePoints[currentIndex]);
        
        // Remove previous polyline
        map.eachLayer((layer) => {
          if (layer instanceof L.Polyline && layer.options.className === 'animated-route') {
            map.removeLayer(layer);
          }
        });

        // Draw current route segment with glow effect
        const polyline = L.polyline(animatedPoints, {
          color: theme === 'neon' ? '#00ff88' : '#0ea5e9',
          weight: 4,
          opacity: 0.8,
          className: 'animated-route',
        }).addTo(map);

        // Add glow effect
        const glowLine = L.polyline(animatedPoints, {
          color: theme === 'neon' ? '#00ff88' : '#0ea5e9',
          weight: 8,
          opacity: 0.3,
          className: 'route-glow',
        }).addTo(map);

        currentIndex++;
        animationFrameRef.current = requestAnimationFrame(() => {
          setTimeout(drawSegment, 100);
        });
      }
    };

    drawSegment();
  };

  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;

    // Clear existing layers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker || layer instanceof L.Polyline) {
        map.removeLayer(layer);
      }
    });

    const markers: L.Marker[] = [];
    const routePoints: [number, number][] = [];

    // Add futuristic markers
    locations.forEach((location) => {
      const marker = L.marker([location.lat, location.lng], {
        icon: createFuturisticMarker(location)
      }).addTo(map);

      marker.bindPopup(`
        <div style="
          background: linear-gradient(135deg, #1a1a2e, #16213e);
          color: #00ff88;
          border: 1px solid #00ff88;
          border-radius: 8px;
          padding: 12px;
          min-width: 200px;
          box-shadow: 0 0 20px #00ff8833;
        ">
          <div style="font-weight: bold; margin-bottom: 8px;">${location.label}</div>
          <div style="color: #aaa; font-size: 12px;">${location.type.toUpperCase()}</div>
          <div style="color: #666; font-size: 10px; margin-top: 4px;">
            ${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}
          </div>
        </div>
      `, {
        className: 'futuristic-popup'
      });

      markers.push(marker);
      routePoints.push([location.lat, location.lng]);
    });

    // Animate route if enabled
    if (showRoute && routePoints.length > 1) {
      animateRoute(routePoints);
    }

    // Fit bounds with animation
    if (markers.length > 0) {
      const group = L.featureGroup(markers);
      map.fitBounds(group.getBounds().pad(0.1));
    }

  }, [locations, showRoute, theme]);

  // Live tracking functionality
  useEffect(() => {
    if (!liveTracking || !onLocationUpdate) return;

    let watchId: number;

    const startTracking = () => {
      if (navigator.geolocation) {
        watchId = navigator.geolocation.watchPosition(
          (position) => {
            const location = {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            };
            onLocationUpdate(location);
            setIsTracking(true);
          },
          (error) => {
            console.error('Geolocation error:', error);
            setIsTracking(false);
          },
          {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 1000
          }
        );
      }
    };

    startTracking();

    return () => {
      if (watchId) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, [liveTracking, onLocationUpdate]);

  return (
    <div className="relative">
      <div 
        ref={mapContainerRef}
        style={{ height, width: '100%' }}
        className={`
          rounded-lg overflow-hidden border-2 
          ${theme === 'dark' ? 'border-gray-800' : 
            theme === 'neon' ? 'border-green-400 shadow-lg shadow-green-400/20' : 
            'border-gray-300'}
        `}
      />
      
      {/* Live tracking indicator */}
      {liveTracking && (
        <div className={`
          absolute top-4 right-4 px-3 py-2 rounded-full text-xs font-medium
          ${isTracking 
            ? 'bg-green-500/20 text-green-400 border border-green-400' 
            : 'bg-red-500/20 text-red-400 border border-red-400'
          }
        `}>
          <div className={`inline-block w-2 h-2 rounded-full mr-2 ${
            isTracking ? 'bg-green-400 animate-pulse' : 'bg-red-400'
          }`} />
          {isTracking ? 'Live Tracking' : 'Tracking Offline'}
        </div>
      )}

      {/* Map controls overlay */}
      <div className="absolute bottom-4 left-4 space-y-2">
        <button 
          className={`
            p-2 rounded-lg backdrop-blur-sm border
            ${theme === 'neon' 
              ? 'bg-black/50 border-green-400 text-green-400 hover:bg-green-400/10' 
              : 'bg-white/10 border-gray-400 text-gray-300 hover:bg-white/20'
            }
          `}
          onClick={() => mapRef.current?.setView([25.2048, 55.2708], 12)}
        >
          <Navigation className="w-4 h-4" />
        </button>
      </div>

      <style jsx>{`
        @keyframes glow {
          from { box-shadow: 0 0 20px currentColor; }
          to { box-shadow: 0 0 30px currentColor, 0 0 40px currentColor; }
        }
        
        @keyframes pulse-ring {
          0% { transform: scale(0.8); opacity: 1; }
          100% { transform: scale(2); opacity: 0; }
        }
        
        .futuristic-popup .leaflet-popup-content-wrapper {
          background: transparent !important;
          box-shadow: none !important;
        }
        
        .futuristic-popup .leaflet-popup-tip {
          background: #00ff88 !important;
        }
      `}</style>
    </div>
  );
}