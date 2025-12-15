import { useState } from 'react';
import { useSearchTrips } from '../hooks/useSearchTrips';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';

// This is now a "dumb" presentational component. Its only job is to render UI.
const TripResults = ({ trips, isLoading, error }) => {
    if (isLoading) return <div>جاري تحميل الرحلات...</div>;
    if (error) return <div>حدث خطأ: {error.message}</div>;
    if (!trips || trips.length === 0) return <div>لا توجد رحلات تطابق بحثك.</div>;

    return (
        <div className="space-y-4">
            {trips.map((ride: any) => (
                <Card key={ride.id}> {/* Replace with a dedicated TripCard component */}
                    <CardContent className="p-4">
                        <p>{ride.from_location} → {ride.to_location}</p>
                        <p>{ride.price} ريال</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}

// This is the "smart" container component. It handles state and data fetching.
export function FindRide() {
    const [searchParams, setSearchParams] = useState({ from: '', to: '' });
    const [submittedParams, setSubmittedParams] = useState<{ from?: string; to?: string }>({});

    // The component calls the custom hook to get data.
    // TanStack Query handles all the complexity of caching, loading, and error states.
    const { data, isLoading, error } = useSearchTrips(submittedParams);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmittedParams(searchParams);
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>ابحث عن رحلتك</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSearch} className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="from">من</Label>
                            <Input id="from" placeholder="مدينة الانطلاق" value={searchParams.from} onChange={(e) => setSearchParams(p => ({ ...p, from: e.target.value }))} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="to">إلى</Label>
                            <Input id="to" placeholder="الوجهة" value={searchParams.to} onChange={(e) => setSearchParams(p => ({ ...p, to: e.target.value }))} />
                        </div>
                        <Button type="submit" className="w-full md:col-span-2" disabled={isLoading}>
                            {isLoading ? 'جاري البحث...' : 'ابحث'}
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <TripResults trips={data?.trips} isLoading={isLoading} error={error} />
        </div>
    );
}
