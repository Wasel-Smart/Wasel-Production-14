import { useEffect, useState } from 'react';
import { Bell, Menu, User } from 'lucide-react';
import { Logo } from './Logo';
import { notificationService } from '../services/notificationService';

interface HeaderProps {
  onMenuClick: () => void;
  onNavigate?: (page: string) => void;
}

export function Header({ onMenuClick, onNavigate }: HeaderProps) {
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const unsubscribe = notificationService.subscribe((notifications) => {
      const count = notifications.filter(n => !n.read).length;
      setUnreadCount(count);
    });

    return unsubscribe;
  }, []);

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Right side of header (for RTL) */}
        <div className="flex items-center gap-4">
          <button 
            className="relative p-2 hover:bg-gray-100 rounded-lg"
            onClick={() => onNavigate?.('notifications')}
          >
            <Bell className="w-5 h-5 text-gray-700" />
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 size-5 bg-destructive text-white text-xs rounded-full flex items-center justify-center">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          <button 
            className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors"
            onClick={() => onNavigate?.('profile')}
          >
            <User className="w-5 h-5 text-primary" />
          </button>
        </div>

        {/* Left side of header (for RTL) */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:block">
              {/* You can add current page title here if you want */}
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <Logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold tracking-tight">واصل</span>
          </div>
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
