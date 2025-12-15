import { useState } from 'react';
import { Calendar, MapPin, Users, DollarSign, ArrowLeft, Navigation, User, Car } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

// Dummy data - replace with API calls
const upcomingTrips = [
  {
    id: 1,
    status: 'مؤكدة',
    from: 'دبي',
    to: 'أبوظبي',
    date: '3 أكتوبر 2025',
    time: '08:00 صباحاً',
    seats: 2,
    totalPrice: 90,
    driver: { name: 'أحمد حسن', vehicle: 'تويوتا كامري • أبيض' }
  },
];

const driverTrips = [
  {
    id: 1,
    from: 'القاهرة',
    to: 'الإسكندرية',
    date: '4 أكتوبر 2025',
    time: '10:00 صباحاً',
    totalSeats: 4,
    booked: 2,
    earnings: 70,
    passengers: [{ name: 'محمد علي', seats: 1 }, { name: 'ليلى أحمد', seats: 1 }]
  }
];

const completedTrips = [
  {
    id: 1,
    from: 'عمّان',
    to: 'العقبة',
    date: '28 سبتمبر 2025',
    price: 65,
    wasDriver: false
  },
];

export function MyTrips() {
  return (
    <div className="max-w-7xl mx-auto space-y-8 font-sans">
      <div>
        <h1 className="text-3xl font-bold">رحلاتي</h1>
        <p className="text-gray-600">إدارة حجوزاتك ومشاويرك القادمة والسابقة</p>
      </div>

      <Tabs defaultValue="upcoming" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="upcoming">رحلاتي القادمة (كراكب)</TabsTrigger>
          <TabsTrigger value="as-driver">رحلاتي (ككابتن)</TabsTrigger>
          <TabsTrigger value="completed">الرحلات المكتملة</TabsTrigger>
        </TabsList>

        {/* As Passenger */}
        <TabsContent value="upcoming" className="space-y-4">
          {upcomingTrips.map((trip) => (
            <Card key={trip.id}>
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 font-bold text-xl">
                      <span>{trip.from}</span>
                      <ArrowLeft className="w-5 h-5 text-gray-400" />
                      <span>{trip.to}</span>
                    </div>
                    <p className="text-sm text-gray-500">{trip.date} • {trip.time}</p>
                  </div>
                  <Badge>{trip.status}</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                        <User className="w-5 h-5 text-primary" />
                        <div>
                            <p className="font-semibold">{trip.driver.name}</p>
                            <p className="text-xs text-muted-foreground">{trip.driver.vehicle}</p>
                        </div>
                    </div>
                    <div className="text-left">
                        <p className="font-bold text-lg">{trip.totalPrice} ريال</p>
                        <p className="text-xs text-muted-foreground">السعر الإجمالي</p>
                    </div>
                </div>

                <div className="flex gap-2 pt-4 border-t">
                  <Button className="flex-1">تواصل مع الكابتن</Button>
                  <Button variant="destructive" className="flex-1">إلغاء الحجز</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* As Driver */}
        <TabsContent value="as-driver" className="space-y-4">
            {driverTrips.map((trip) => (
                <Card key={trip.id}>
                <CardContent className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2 font-bold text-xl">
                            <span>{trip.from}</span>
                            <ArrowLeft className="w-5 h-5 text-gray-400" />
                            <span>{trip.to}</span>
                        </div>
                        <Badge variant="secondary">{trip.booked} / {trip.totalSeats} مقاعد محجوزة</Badge>
                    </div>
                    <p className="text-sm text-gray-500">{trip.date} • {trip.time}</p>
                    
                    <div>
                        <h4 className="font-semibold mb-2">الركاب</h4>
                        <div className="space-y-2">
                        {trip.passengers.map((p, i) => <p key={i} className="text-sm">- {p.name} ({p.seats} مقعد)</p>)}
                        </div>
                    </div>

                    <div className="flex gap-2 pt-4 border-t">
                        <Button className="flex-1">إدارة الحجوزات</Button>
                        <Button variant="destructive" className="flex-1">إلغاء الرحلة</Button>
                    </div>
                </CardContent>
                </Card>
            ))}
        </TabsContent>

        {/* Completed Trips */}
        <TabsContent value="completed" className="space-y-4">
            {completedTrips.map((trip) => (
                <Card key={trip.id} className="opacity-80">
                    <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <div className="flex items-center gap-2 font-semibold">
                                <span>{trip.from}</span>
                                <ArrowLeft className="w-4 h-4 text-gray-400" />
                                <span>{trip.to}</span>
                            </div>
                            <p className="text-xs text-gray-500">{trip.date}</p>
                        </div>
                        <Button variant="outline">{trip.wasDriver ? 'عرض الأرباح' : 'تقييم الكابتن'}</Button>
                    </div>
                    </CardContent>
                </Card>
            ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
