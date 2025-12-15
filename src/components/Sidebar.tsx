import { 
  LayoutDashboard, 
  Search, 
  PlusCircle, 
  Calendar, 
  MessageCircle, 
  CreditCard, 
  Settings, 
  X,
  User,
  Bell,
  Shield,
  TrendingUp,
  Repeat,
  CheckCircle,
  Star,
  Gift,
  Ticket,
  Building2,
  Package,
  Target
} from 'lucide-react';
import { Logo } from './Logo';
import { Separator } from './ui/separator';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const mainMenuItems = [
  { id: 'dashboard', label: 'Dashboard', labelAr: 'لوحة التحكم', icon: LayoutDashboard },
  { id: 'revenue-optimizer', label: 'Revenue Optimizer', labelAr: 'محسن الإيرادات', icon: Target },
  { id: 'find-ride', label: 'Find a Ride', labelAr: 'ابحث عن رحلة', icon: Search },
  { id: 'offer-ride', label: 'Offer a Ride', labelAr: 'اعرض رحلة', icon: PlusCircle },
  { id: 'package-delivery', label: 'Package Delivery', labelAr: 'توصيل الطرود', icon: Package },
  { id: 'my-trips', label: 'My Trips', labelAr: 'رحلاتي', icon: Calendar },
  { id: 'recurring', label: 'Recurring Trips', labelAr: 'رحلات متكررة', icon: Repeat },
  { id: 'messages', label: 'Messages', labelAr: 'الرسائل', icon: MessageCircle },
  { id: 'favorites', label: 'Favorites', labelAr: 'المفضلة', icon: Star },
];

const accountMenuItems = [
  { id: 'profile', label: 'My Profile', labelAr: 'ملفي الشخصي', icon: User },
  { id: 'analytics', label: 'Analytics', labelAr: 'التحليلات', icon: TrendingUp },
  { id: 'payments', label: 'Payments', labelAr: 'المدفوعات', icon: CreditCard },
  { id: 'notifications', label: 'Notifications', labelAr: 'الإشعارات', icon: Bell },
  { id: 'verification', label: 'Verification', labelAr: 'التحقق', icon: CheckCircle },
  { id: 'safety', label: 'Safety Center', labelAr: 'مركز الأمان', icon: Shield },
  { id: 'referrals', label: 'Referrals', labelAr: 'الدعوات', icon: Gift },
  { id: 'promo-codes', label: 'Promo Codes', labelAr: 'أكواد الخصم', icon: Ticket },
  { id: 'business', label: 'Business', labelAr: 'حساب الأعمال', icon: Building2 },
  { id: 'settings', label: 'Settings', labelAr: 'الإعدادات', icon: Settings },
];

export function Sidebar({ currentPage, onNavigate, isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      <aside className={`
        fixed lg:static inset-y-0 right-0 lg:left-auto z-50
        w-64 bg-white border-l border-r-0 border-gray-200
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <Logo className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold tracking-tight">واصل</span>
            </div>
            <button 
              onClick={onClose}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            <div className="space-y-1">
              {mainMenuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => { onNavigate(item.id); onClose(); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-primary text-primary-foreground' : 'text-gray-700 hover:bg-gray-100'}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.labelAr}</span>
                  </button>
                );
              })}
            </div>

            <Separator className="my-4" />

            <div className="space-y-1">
              <p className="px-4 text-xs text-muted-foreground uppercase tracking-wider mb-2">
                الحساب
              </p>
              {accountMenuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => { onNavigate(item.id); onClose(); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-primary text-primary-foreground' : 'text-gray-700 hover:bg-gray-100'}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.labelAr}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      </aside>
    </>
  );
}
