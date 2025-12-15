import { useState, useEffect } from 'react';
import { MapPin, Calendar, Package, Truck, Weight, Info, Search, Camera, Shield, Clock, Plus, Star, Building, Zap, MapIcon, History, Save, Bell, FileText, RotateCcw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { toast } from 'sonner@2.0.3';
import { tripsAPI } from '../services/api';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MapComponent } from './MapComponent';

interface DeliveryResult {
  id: string;
  driver: string;
  rating: number;
  departureTime: string;
  price: number;
  dropoffType: 'door-to-door' | 'station-to-station';
  isExpress?: boolean;
  supportsInsurance?: boolean;
  maxStops?: number;
}

interface PackageTemplate {
  id: string;
  name: string;
  size: 'small' | 'medium' | 'large';
  description: string;
  from: string;
  to: string;
}

interface DeliveryHistory {
  id: string;
  date: string;
  from: string;
  to: string;
  status: 'delivered' | 'in-transit' | 'pending';
  trackingId: string;
}

interface TrackingUpdate {
  timestamp: string;
  status: string;
  location: string;
  photo?: string;
}

export function PackageDelivery() {
  const [step, setStep] = useState<'search' | 'results' | 'details' | 'tracking'>('search');
  const [packageSize, setPackageSize] = useState<'small' | 'medium' | 'large'>('small');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [selectedDriver, setSelectedDriver] = useState<DeliveryResult | null>(null);
  const [activeTab, setActiveTab] = useState('new');
  const [isExpress, setIsExpress] = useState(false);
  const [needsInsurance, setNeedsInsurance] = useState(false);
  const [insuranceValue, setInsuranceValue] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('');
  const [stops, setStops] = useState<string[]>(['']);
  const [isBulkShipping, setIsBulkShipping] = useState(false);
  const [recipientPhone, setRecipientPhone] = useState('');
  const [packageDescription, setPackageDescription] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<PackageTemplate | null>(null);
  const [trackingId, setTrackingId] = useState('');
  const [trackingUpdates, setTrackingUpdates] = useState<TrackingUpdate[]>([]);
  const [currentLocation, setCurrentLocation] = useState({ lat: 25.2048, lng: 55.2708 });

  // Mock geocoding logic
  const geocodeLocation = (location: string): { lat: number; lng: number } => {
    const mockCoordinates: Record<string, { lat: number; lng: number }> = {
      'dubai': { lat: 25.2048, lng: 55.2708 },
      'abu dhabi': { lat: 24.4539, lng: 54.3773 },
      'riyadh': { lat: 24.7136, lng: 46.6753 },
    };
    const key = location.toLowerCase();
    return mockCoordinates[key] || { lat: 25.2048, lng: 55.2708 }; // Default
  };

  const handleSearch = () => {
    if (!from || !to) {
      toast.error("Please enter pickup and dropoff locations");
      return;
    }
    if (stops.some(stop => stop && !stop.trim())) {
      toast.error("Please fill all stop locations or remove empty ones");
      return;
    }
    setTimeout(() => {
      setStep('results');
    }, 1000);
  };

  const addStop = () => {
    if (stops.length < 5) {
      setStops([...stops, '']);
    }
  };

  const removeStop = (index: number) => {
    setStops(stops.filter((_, i) => i !== index));
  };

  const updateStop = (index: number, value: string) => {
    const newStops = [...stops];
    newStops[index] = value;
    setStops(newStops);
  };

  const useTemplate = (template: PackageTemplate) => {
    setFrom(template.from);
    setTo(template.to);
    setPackageSize(template.size);
    setPackageDescription(template.description);
    setSelectedTemplate(template);
    toast.success(`Template "${template.name}" applied`);
  };

  const saveAsTemplate = () => {
    if (!from || !to || !packageDescription) {
      toast.error("Please fill all fields before saving template");
      return;
    }
    toast.success("Template saved successfully!");
  };

  const handleBook = (driver: DeliveryResult) => {
    setSelectedDriver(driver);
    setStep('details');
  };

  const confirmBooking = async () => {
    try {
      let totalPrice = selectedDriver?.price || 0;
      if (needsInsurance && insuranceValue) {
        totalPrice += Math.ceil(parseFloat(insuranceValue) * 0.02); // 2% insurance fee
      }
      if (stops.filter(s => s.trim()).length > 0) {
        totalPrice += stops.filter(s => s.trim()).length * 10; // AED 10 per extra stop
      }
      
      const data = await tripsAPI.calculatePrice(
        'package',
        packageSize === 'small' ? 1 : packageSize === 'medium' ? 10 : 25,
        120,
        totalPrice
      );
      
      const newTrackingId = 'WD' + Math.random().toString().substr(2, 6);
      setTrackingId(newTrackingId);
      
      toast.success(`Delivery booked! Tracking ID: ${newTrackingId}`);
      setStep('tracking');
    } catch (e) {
      toast.error("Booking failed");
    }
  };

  // Mock data
  const templates: PackageTemplate[] = [
    { id: '1', name: 'Office Documents', size: 'small', description: 'Important papers', from: 'Dubai Marina', to: 'Business Bay' },
    { id: '2', name: 'Laptop Delivery', size: 'medium', description: 'Electronics', from: 'DIFC', to: 'JLT' },
  ];

  const deliveryHistory: DeliveryHistory[] = [
    { id: '1', date: '2024-01-15', from: 'Dubai Mall', to: 'JBR', status: 'delivered', trackingId: 'WD001234' },
    { id: '2', date: '2024-01-10', from: 'DIFC', to: 'Marina', status: 'delivered', trackingId: 'WD001235' },
  ];

  const results: DeliveryResult[] = [
    { id: '1', driver: 'Ahmed K.', rating: 4.9, departureTime: '14:00', price: isExpress ? 50 : 35, dropoffType: 'door-to-door', isExpress: true, supportsInsurance: true, maxStops: 3 },
    { id: '2', driver: 'Sarah M.', rating: 4.8, departureTime: '15:30', price: isExpress ? 40 : 25, dropoffType: 'station-to-station', supportsInsurance: true, maxStops: 2 },
    { id: '3', driver: 'Faisal R.', rating: 5.0, departureTime: '16:45', price: isExpress ? 60 : 40, dropoffType: 'door-to-door', isExpress: true, supportsInsurance: true, maxStops: 5 },
  ];

  // Mock tracking updates
  useEffect(() => {
    if (step === 'tracking') {
      const updates: TrackingUpdate[] = [
        { timestamp: '14:00', status: 'Package picked up', location: from, photo: 'pickup.jpg' },
        { timestamp: '14:30', status: 'In transit', location: 'Sheikh Zayed Road' },
        { timestamp: '15:00', status: 'Delivered', location: to, photo: 'delivery.jpg' },
      ];
      setTrackingUpdates(updates);
    }
  }, [step, from, to]);

  return (
    <div className="container mx-auto py-8 px-4 space-y-8 max-w-5xl">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        
        {/* Main Content */}
        <div className="flex-1 w-full space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Wassel Delivery</h1>
            <p className="text-muted-foreground mt-2">
              Send packages securely with trusted Captains travelling your way.
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="new">New Delivery</TabsTrigger>
              <TabsTrigger value="templates">Templates</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
              <TabsTrigger value="bulk">Business</TabsTrigger>
            </TabsList>

            <TabsContent value="templates" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Saved Templates</CardTitle>
                  <CardDescription>Quick access to your frequent deliveries</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {templates.map((template) => (
                    <div key={template.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-semibold">{template.name}</h3>
                        <p className="text-sm text-muted-foreground">{template.from} → {template.to}</p>
                        <Badge variant="outline" className="mt-1">{template.size}</Badge>
                      </div>
                      <Button size="sm" onClick={() => { useTemplate(template); setActiveTab('new'); }}>Use Template</Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Delivery History</CardTitle>
                  <CardDescription>Track your past deliveries</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {deliveryHistory.map((delivery) => (
                    <div key={delivery.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-semibold">{delivery.from} → {delivery.to}</h3>
                        <p className="text-sm text-muted-foreground">{delivery.date}</p>
                        <Badge variant={delivery.status === 'delivered' ? 'default' : 'secondary'} className="mt-1">
                          {delivery.status}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-mono">{delivery.trackingId}</p>
                        <Button size="sm" variant="outline" onClick={() => { setTrackingId(delivery.trackingId); setStep('tracking'); }}>Track</Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="bulk" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="h-5 w-5" />
                    Business Shipping
                  </CardTitle>
                  <CardDescription>Volume discounts and corporate features</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Card className="p-4">
                      <h3 className="font-semibold mb-2">Bulk Shipping</h3>
                      <p className="text-sm text-muted-foreground mb-3">Send multiple packages with volume discounts</p>
                      <Button className="w-full">Start Bulk Order</Button>
                    </Card>
                    <Card className="p-4">
                      <h3 className="font-semibold mb-2">Corporate Account</h3>
                      <p className="text-sm text-muted-foreground mb-3">Monthly billing and dedicated support</p>
                      <Button variant="outline" className="w-full">Learn More</Button>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="new">

          {step === 'search' && (
            <Card className="border-t-4 border-t-primary">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Ship a Package
                  <Button size="sm" variant="outline" onClick={saveAsTemplate}>
                    <Save className="h-4 w-4 mr-1" /> Save Template
                  </Button>
                </CardTitle>
                <CardDescription>Choose pickup, dropoff, and package options.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Pickup Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                      <Input 
                        placeholder="City, District, or Landmark" 
                        className="pl-10" 
                        value={from}
                        onChange={(e) => setFrom(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Dropoff Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                      <Input 
                        placeholder="City, District, or Landmark" 
                        className="pl-10"
                        value={to}
                        onChange={(e) => setTo(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Multi-stop routing */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Additional Stops (Optional)</Label>
                    <Button size="sm" variant="outline" onClick={addStop} disabled={stops.length >= 5}>
                      <Plus className="h-4 w-4 mr-1" /> Add Stop
                    </Button>
                  </div>
                  {stops.map((stop, index) => (
                    <div key={index} className="flex gap-2">
                      <div className="relative flex-1">
                        <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input 
                          placeholder={`Stop ${index + 1}`}
                          className="pl-9"
                          value={stop}
                          onChange={(e) => updateStop(index, e.target.value)}
                        />
                      </div>
                      <Button size="sm" variant="outline" onClick={() => removeStop(index)}>
                        ×
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <Label>Package Size</Label>
                  <RadioGroup value={packageSize} onValueChange={(v) => setPackageSize(v as any)} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="relative">
                      <RadioGroupItem value="small" id="small" className="peer sr-only" />
                      <Label htmlFor="small" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                        <Package className="mb-2 h-6 w-6" />
                        <div className="text-center">
                          <div className="font-semibold">Small</div>
                          <div className="text-xs text-muted-foreground">&lt; 2kg (Docs)</div>
                        </div>
                      </Label>
                    </div>
                    <div className="relative">
                      <RadioGroupItem value="medium" id="medium" className="peer sr-only" />
                      <Label htmlFor="medium" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                        <Package className="mb-2 h-8 w-8" />
                        <div className="text-center">
                          <div className="font-semibold">Medium</div>
                          <div className="text-xs text-muted-foreground">2 - 18kg</div>
                        </div>
                      </Label>
                    </div>
                    <div className="relative">
                      <RadioGroupItem value="large" id="large" className="peer sr-only" />
                      <Label htmlFor="large" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                        <Truck className="mb-2 h-10 w-10" />
                        <div className="text-center">
                          <div className="font-semibold">Large</div>
                          <div className="text-xs text-muted-foreground">&gt; 20kg</div>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Delivery Date</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                      <Input 
                        type="date" 
                        className="pl-10" 
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Preferred Time</Label>
                    <Select value={deliveryTime} onValueChange={setDeliveryTime}>
                      <SelectTrigger>
                        <SelectValue placeholder="Any time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">Morning (8AM-12PM)</SelectItem>
                        <SelectItem value="afternoon">Afternoon (12PM-6PM)</SelectItem>
                        <SelectItem value="evening">Evening (6PM-10PM)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Package Description</Label>
                    <Textarea 
                      placeholder="Describe your package contents (required for insurance)"
                      value={packageDescription}
                      onChange={(e) => setPackageDescription(e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Recipient Phone (for delivery notifications)</Label>
                    <Input 
                      placeholder="+971 50 123 4567"
                      value={recipientPhone}
                      onChange={(e) => setRecipientPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
                  <h3 className="font-semibold">Delivery Options</h3>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-orange-500" />
                      <Label>Express Delivery (Same Day)</Label>
                    </div>
                    <Switch checked={isExpress} onCheckedChange={setIsExpress} />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-blue-500" />
                      <Label>Package Insurance</Label>
                    </div>
                    <Switch checked={needsInsurance} onCheckedChange={setNeedsInsurance} />
                  </div>
                  
                  {needsInsurance && (
                    <div className="space-y-2">
                      <Label>Package Value (AED)</Label>
                      <Input 
                        type="number" 
                        placeholder="1000"
                        value={insuranceValue}
                        onChange={(e) => setInsuranceValue(e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground">
                        Insurance fee: AED {insuranceValue ? Math.ceil(parseFloat(insuranceValue) * 0.02) : 0} (2% of value)
                      </p>
                    </div>
                  )}
                </div>

                <Button size="lg" className="w-full" onClick={handleSearch}>
                  <Search className="mr-2 h-4 w-4" /> Find Captains
                </Button>
              </CardContent>
            </Card>
          )}
            </TabsContent>
          </Tabs>

          {step === 'results' && (
            <div className="space-y-4">
               <Button variant="ghost" onClick={() => setStep('search')} className="mb-2">← Back to Search</Button>
               <h2 className="text-xl font-semibold">Available Captains</h2>
               {results.map((res) => (
                 <Card key={res.id} className="hover:shadow-md transition-shadow">
                   <CardContent className="flex items-center justify-between p-6">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                          {res.driver.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold">{res.driver}</h3>
                            {res.isExpress && <Badge className="bg-orange-500"><Zap className="h-3 w-3 mr-1" />Express</Badge>}
                          </div>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <span className="text-yellow-500 mr-1">★</span> {res.rating}
                            <span className="mx-2">•</span>
                            Leaving at {res.departureTime}
                          </div>
                          <div className="flex gap-2 mt-1">
                            <Badge variant="outline">{res.dropoffType}</Badge>
                            {res.supportsInsurance && <Badge variant="outline"><Shield className="h-3 w-3 mr-1" />Insured</Badge>}
                            <Badge variant="outline">Max {res.maxStops} stops</Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">AED {res.price}</div>
                        {stops.filter(s => s.trim()).length > 0 && (
                          <p className="text-xs text-muted-foreground">+AED {stops.filter(s => s.trim()).length * 10} for stops</p>
                        )}
                        {needsInsurance && insuranceValue && (
                          <p className="text-xs text-muted-foreground">+AED {Math.ceil(parseFloat(insuranceValue) * 0.02)} insurance</p>
                        )}
                        <Button size="sm" className="mt-2" onClick={() => handleBook(res)}>Book Delivery</Button>
                      </div>
                   </CardContent>
                 </Card>
               ))}
            </div>
          )}

          {step === 'details' && selectedDriver && (
             <Card>
               <CardHeader>
                 <CardTitle>Confirm Delivery</CardTitle>
               </CardHeader>
               <CardContent className="space-y-6">
                 <div className="bg-muted/30 p-4 rounded-lg space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">From:</span>
                      <span className="font-medium">{from}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">To:</span>
                      <span className="font-medium">{to}</span>
                    </div>
                    {stops.filter(s => s.trim()).length > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Stops:</span>
                        <span className="font-medium">{stops.filter(s => s.trim()).join(', ')}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Captain:</span>
                      <span className="font-medium">{selectedDriver.driver}</span>
                    </div>
                    {deliveryDate && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date:</span>
                        <span className="font-medium">{deliveryDate} {deliveryTime && `(${deliveryTime})`}</span>
                      </div>
                    )}
                    <Separator />
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span>Base Price:</span>
                        <span>AED {selectedDriver.price}</span>
                      </div>
                      {stops.filter(s => s.trim()).length > 0 && (
                        <div className="flex justify-between text-sm">
                          <span>Extra Stops ({stops.filter(s => s.trim()).length}):</span>
                          <span>AED {stops.filter(s => s.trim()).length * 10}</span>
                        </div>
                      )}
                      {needsInsurance && insuranceValue && (
                        <div className="flex justify-between text-sm">
                          <span>Insurance:</span>
                          <span>AED {Math.ceil(parseFloat(insuranceValue) * 0.02)}</span>
                        </div>
                      )}
                      <Separator />
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span>AED {selectedDriver.price + (stops.filter(s => s.trim()).length * 10) + (needsInsurance && insuranceValue ? Math.ceil(parseFloat(insuranceValue) * 0.02) : 0)}</span>
                      </div>
                    </div>
                 </div>
                 
                 <div className="space-y-4">
                   <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                     <Camera className="h-5 w-5 text-blue-600" />
                     <div className="text-sm">
                       <p className="font-medium text-blue-900">Photo Verification Included</p>
                       <p className="text-blue-700">Pickup and delivery photos will be taken for security</p>
                     </div>
                   </div>
                   
                   {recipientPhone && (
                     <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                       <Bell className="h-5 w-5 text-green-600" />
                       <div className="text-sm">
                         <p className="font-medium text-green-900">SMS Notifications Enabled</p>
                         <p className="text-green-700">Updates will be sent to {recipientPhone}</p>
                       </div>
                     </div>
                   )}
                 </div>
                 
                 <Button className="w-full" size="lg" onClick={confirmBooking}>Confirm & Pay</Button>
               </CardContent>
             </Card>
          )}

          {step === 'tracking' && (
            <div className="space-y-6">
              <Button variant="ghost" onClick={() => setStep('search')} className="mb-2">← New Delivery</Button>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapIcon className="h-5 w-5" />
                    Live Tracking
                  </CardTitle>
                  <CardDescription>Tracking ID: {trackingId}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
                    <MapComponent 
                      center={currentLocation}
                      zoom={12}
                      markers={[{ position: currentLocation, title: 'Package Location' }]}
                    />
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-semibold">Delivery Progress</h3>
                    {trackingUpdates.map((update, index) => (
                      <div key={index} className="flex gap-4 pb-4 border-b last:border-b-0">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full ${index === trackingUpdates.length - 1 ? 'bg-primary' : 'bg-muted-foreground'}`} />
                          {index < trackingUpdates.length - 1 && <div className="w-px h-8 bg-muted-foreground/30 mt-2" />}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium">{update.status}</p>
                            <span className="text-sm text-muted-foreground">{update.timestamp}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{update.location}</p>
                          {update.photo && (
                            <div className="mt-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button size="sm" variant="outline">
                                    <Camera className="h-4 w-4 mr-1" /> View Photo
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Verification Photo</DialogTitle>
                                  </DialogHeader>
                                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                                    <Camera className="h-12 w-12 text-muted-foreground" />
                                  </div>
                                </DialogContent>
                              </Dialog>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                      <FileText className="h-4 w-4 mr-1" /> Download Receipt
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <RotateCcw className="h-4 w-4 mr-1" /> Return Shipping
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Sidebar Info */}
        <div className="hidden md:block w-80 space-y-6">
          <div className="rounded-xl overflow-hidden">
             <ImageWithFallback 
                src="https://images.unsplash.com/photo-1645036828166-0b6a5f3f65ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWNrYWdlJTIwZGVsaXZlcnklMjBjYXIlMjB0cnVua3xlbnwxfHx8fDE3NjQ1NTYwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Package Delivery"
                className="w-full h-48 object-cover"
             />
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Info className="h-5 w-5" /> Pricing Guide
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <span className="font-semibold block">Small (&lt;2kg)</span>
                <span className="text-muted-foreground">Starting AED 15. Documents, keys, small items.</span>
              </div>
              <Separator />
              <div>
                <span className="font-semibold block">Medium (2-18kg)</span>
                <span className="text-muted-foreground">Starting AED 35. Bags, boxes, electronics.</span>
              </div>
              <Separator />
              <div>
                <span className="font-semibold block">Large (&gt;20kg)</span>
                <span className="text-muted-foreground">Starting AED 60. Heavy equipment, furniture.</span>
              </div>
              <Separator />
              <div>
                <span className="font-semibold block text-orange-600">Express (+50%)</span>
                <span className="text-muted-foreground">Same-day delivery guarantee.</span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield className="h-5 w-5" /> Security Features
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Camera className="h-4 w-4 text-blue-500" />
                <span>Photo verification at pickup & delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <MapIcon className="h-4 w-4 text-green-500" />
                <span>Real-time GPS tracking</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-purple-500" />
                <span>Package insurance up to AED 10,000</span>
              </div>
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-orange-500" />
                <span>SMS notifications to recipient</span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Building className="h-5 w-5" /> Business Solutions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <span className="font-semibold block">Volume Discounts</span>
                <span className="text-muted-foreground">Save up to 30% on bulk shipments</span>
              </div>
              <Separator />
              <div>
                <span className="font-semibold block">API Integration</span>
                <span className="text-muted-foreground">Connect your e-commerce platform</span>
              </div>
              <Separator />
              <div>
                <span className="font-semibold block">Dedicated Support</span>
                <span className="text-muted-foreground">Priority customer service</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
