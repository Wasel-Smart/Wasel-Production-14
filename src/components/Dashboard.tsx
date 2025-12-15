import { Search, Plus, Calendar, MessageCircle, Wallet, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { useDashboardStats } from '../hooks/useDashboardStats'; // Import our new hook
import { useAuth } from '../contexts/AuthContext';

// --- Presentational Components (Dumb) ---

const SkeletonLoader = () => (
    <div className="space-y-8">
        <div className="bg-gray-200 animate-pulse rounded-xl h-36 w-full"></div>
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-200 animate-pulse rounded-lg h-40 w-full"></div>
            <div className="bg-gray-200 animate-pulse rounded-lg h-40 w-full"></div>
        </div>
    </div>
);

const WelcomeHeader = ({ name, trips, co2Saved }) => (
    <div className="bg-gradient-to-br from-primary to-primary/90 rounded-xl p-8 shadow-lg text-white">
        <div className="flex justify-between items-center">
            <div>
                <h1 className="text-3xl font-bold text-white">أهلاً بعودتك، {name}!</h1>
                <p className="text-primary-foreground/80">جاهز لمشوارك الجاي مع واصل؟</p>
            </div>
            <div className="text-right">
                 <p className="text-sm text-primary-foreground/80">تأثيرك الإيجابي</p>
                 <p className="text-2xl font-bold">{trips} رحلة</p>
            </div>
        </div>
    </div>
);

// --- Container Component (Smart) ---

export function Dashboard({ onNavigate }: { onNavigate: (page: string) => void }) {
    const { user } = useAuth();

    // The component's only job is to fetch data. All complexity is handled by the hook.
    const { data, isLoading, error } = useDashboardStats();

    if (isLoading) {
        return <SkeletonLoader />;
    }

    if (error) {
        return <div className="text-destructive p-4 bg-destructive/10 rounded-lg">خطأ في تحميل بياناتك: {error.message}</div>;
    }

    // We now have real, live data from the backend
    const stats = data?.stats;
    const profileName = user?.user_metadata.full_name?.split(' ')[0] || 'يا بطل';

    return (
        <div className="max-w-7xl mx-auto space-y-8 font-sans">
            <WelcomeHeader name={profileName} trips={stats?.completed_trips_count || 0} co2Saved={0} />

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onNavigate('find-ride')}>
                    <CardHeader><CardTitle>احجز رحلة</CardTitle></CardHeader>
                    <CardContent><Button className="w-full">ابحث الآن</Button></CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onNavigate('offer-ride')}>
                    <CardHeader><CardTitle>اعرض رحلة</CardTitle></CardHeader>
                    <CardContent><Button variant="secondary" className="w-full">أنشئ رحلة</Button></CardContent>
                </Card>
            </div>

            {/* Real Stats from Backend */}
            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader><CardTitle>إجمالي الكيلومترات</CardTitle></CardHeader>
                    <CardContent><p className="text-3xl font-bold">{stats?.total_km_driven || 0} كم</p></CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>الإنجازات المكتسبة</CardTitle></CardHeader>
                    <CardContent><p className="text-3xl font-bold">{data?.achievements?.length || 0}</p></CardContent>
                </Card>
            </div>
        </div>
    );
}
