import { useState, useEffect } from 'react';
import { MapPin, Calendar, Clock, Users, DollarSign, Car, Plus, X, Package, TrendingUp, Zap, Battery, Leaf } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import { tripsAPI } from '../services/api';

export function OfferRide() {
  const [tripData, setTripData] = useState({
    from: '',
    to: '',
    date: '',
    time: '',
    vehicle: '',
    seats: '3',
    price: '',
    notes: '',
    acceptPackages: true,
    isElectricVehicle: false,
  });

  const [estimatedRevenue, setEstimatedRevenue] = useState(0);

  // Enhanced revenue simulation with EV bonus
  useEffect(() => {
    const seats = parseInt(tripData.seats) || 0;
    const price = parseFloat(tripData.price) || 0;
    const packageBonus = tripData.acceptPackages ? 50 : 0;
    const evBonus = tripData.isElectricVehicle ? (seats * price * 0.5) : 0; // 50% EV bonus
    setEstimatedRevenue(seats * price + packageBonus + evBonus);
  }, [tripData.seats, tripData.price, tripData.acceptPackages, tripData.isElectricVehicle]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setTripData(prev => ({ ...prev, [id]: value }));
  };

  const handlePublish = async () => {
    const { from, to, date, time, price, seats, vehicle } = tripData;
    if (!from || !to || !date || !time || !price || !seats || !vehicle) {
      toast.error('الرجاء تعبئة جميع الحقول الأساسية للرحلة.');
      return;
    }

    try {
      await tripsAPI.createTrip({
        from_location: from,
        to_location: to,
        departure_time: `${date}T${time}`,
        available_seats: parseInt(seats),
        price: parseFloat(price),
        // Add other fields from tripData as needed by your API
      });
      toast.success('تم نشر رحلتك بنجاح! بنتمنى لك كباتن مربحة.');
      // Optionally clear the form
    } catch (err: any) {
      toast.error(err.message || 'فشل نشر الرحلة');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 font-sans">
      <div className="text-center">
        <h1 className="text-3xl font-bold">اعرض رحلتك يا كابتن</h1>
        <p className="text-muted-foreground">شارك مشوارك، زود دخلك، وساعد الناس توصل بالسلامة.</p>
      </div>
      
      {/* Enhanced Revenue Estimation */}
      <Card className="border-t-4 border-t-green-500 bg-green-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-600" />
            <span>أرباحك المتوقعة من هذه الرحلة</span>
            {tripData.isElectricVehicle && <Badge className="bg-green-500">كهربائية</Badge>}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <p className="text-4xl font-bold text-green-700">
              {estimatedRevenue.toFixed(2)} <span className="text-xl font-normal">ريال</span>
            </p>
            
            {tripData.isElectricVehicle && (
              <div className="text-sm space-y-1">
                <div className="flex justify-between">
                  <span>الأرباح الأساسية:</span>
                  <span>{((parseInt(tripData.seats) || 0) * (parseFloat(tripData.price) || 0)).toFixed(2)} ريال</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>مكافأة السيارة الكهربائية (+50%):</span>
                  <span>+{(((parseInt(tripData.seats) || 0) * (parseFloat(tripData.price) || 0)) * 0.5).toFixed(2)} ريال</span>
                </div>
                {tripData.acceptPackages && (
                  <div className="flex justify-between text-blue-600">
                    <span>مكافأة الشحنات:</span>
                    <span>+50 ريال</span>
                  </div>
                )}
              </div>
            )}
            
            <p className="text-sm text-muted-foreground">
              {tripData.isElectricVehicle 
                ? 'تقدير محسّن للسيارات الكهربائية مع المكافآت الإضافية'
                : 'هذا تقدير بناءً على السعر وعدد المقاعد'}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Main Trip Form */}
      <Card>
        <CardHeader>
          <CardTitle>تفاصيل الرحلة</CardTitle>
          <CardDescription>كل ما كانت التفاصيل أوضح، كل ما كان الحجز أسرع.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-right">
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="from">مكان الانطلاق</Label>
              <Input id="from" placeholder="مثال: الرياض، حي العليا" value={tripData.from} onChange={handleInputChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="to">الوجهة</Label>
              <Input id="to" placeholder="مثال: جدة، الواجهة البحرية" value={tripData.to} onChange={handleInputChange} />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">تاريخ الرحلة</Label>
              <Input id="date" type="date" value={tripData.date} onChange={handleInputChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">وقت الانطلاق</Label>
              <Input id="time" type="time" value={tripData.time} onChange={handleInputChange} />
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="vehicle">نوع السيارة</Label>
                <Input id="vehicle" placeholder="مثال: تويوتا كامري" value={tripData.vehicle} onChange={handleInputChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="seats">عدد المقاعد المتاحة</Label>
                <Input id="seats" type="number" min="1" max="8" value={tripData.seats} onChange={handleInputChange} />
              </div>
            </div>
            
            {/* Electric Vehicle Option */}
            <div className="p-4 border rounded-lg bg-gradient-to-r from-green-50 to-blue-50">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-green-600" />
                  <Label className="text-base font-semibold">سيارة كهربائية</Label>
                  <Badge className="bg-green-500">+50% أرباح إضافية</Badge>
                </div>
                <Switch 
                    checked={tripData.isElectricVehicle}
                    onCheckedChange={(checked) => setTripData(prev => ({ ...prev, isElectricVehicle: checked }))}
                />
              </div>
              
              {tripData.isElectricVehicle && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Leaf className="h-4 w-4 text-green-500" />
                      <span>مكافأة صديقة للبيئة: +25%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-blue-500" />
                      <span>أسعار مميزة للركاب</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-purple-500" />
                      <span>أولوية في نتائج البحث</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-orange-500" />
                      <span>تقييمات أعلى من الركاب</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 p-3 bg-yellow-50 rounded text-sm">
                    <Battery className="h-4 w-4 text-yellow-600" />
                    <span className="text-yellow-800">
                      تأكد من وجود شحن 25%+ لإكمال الرحلة. 
                      <button 
                        className="text-blue-600 underline mr-1" 
                        onClick={() => window.open('#', '_blank')}
                      >
                        عرض محطات الشحن
                      </button>
                    </span>
                  </div>
                  
                  <div className="bg-green-100 p-3 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">مزايا السيارة الكهربائية:</h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• أرباح إضافية تصل إلى 50% لكل رحلة</li>
                      <li>• تكلفة تشغيل أقل (لا وقود)</li>
                      <li>• تقييمات أعلى من الركاب المهتمين بالبيئة</li>
                      <li>• أولوية في عرض الرحلات للركاب</li>
                      <li>• مكافآت إضافية من برنامج الكربون الأخضر</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="price">السعر للمقعد الواحد (بالريال)</Label>
            <Input id="price" type="number" min="0" placeholder="مثال: 150" value={tripData.price} onChange={handleInputChange} />
          </div>

          <div className="flex items-center space-x-2 p-4 bg-muted/50 rounded-lg">
            <Switch id="acceptPackages" checked={tripData.acceptPackages} onCheckedChange={(checked) => setTripData(prev => ({ ...prev, acceptPackages: checked }))} />
            <div className="flex-1 text-right">
                <Label htmlFor="acceptPackages" className="font-bold">هل تقبل توصيل شحنات؟</Label>
                <p className="text-xs text-muted-foreground">فرصة ممتازة لزيادة دخلك في نفس المشوار.</p>
            </div>
            <Package className="h-6 w-6 text-primary" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">ملاحظات إضافية (اختياري)</Label>
            <Textarea id="notes" placeholder="مثال: ممنوع التدخين، السيارة فيها شاحن جوال..." className="min-h-24" value={tripData.notes} onChange={handleInputChange} />
          </div>

          <Button className="w-full text-lg py-6" onClick={handlePublish}>
            انشر الرحلة وابدأ الربح
          </Button>

        </CardContent>
      </Card>
    </div>
  );
}
