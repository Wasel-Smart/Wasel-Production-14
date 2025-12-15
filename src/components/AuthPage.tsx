import { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';
import { Logo } from './Logo';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

// --- Reusable Icon Components for Social Buttons ---
const GoogleIcon = () => <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>;
const FacebookIcon = () => <svg className="w-5 h-5 mr-2" fill="#1877F2" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.954 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>;

export function AuthPage({ onSuccess, onBack, initialTab = 'signup' }) {
  const { signInWithGoogle, signInWithFacebook } = useAuth();
  const [socialLoading, setSocialLoading] = useState(null);
  const [error, setError] = useState('');

  const handleSocialLogin = async (provider) => {
    setError('');
    setSocialLoading(provider);
    try {
      const { error: socialError } = provider === 'google' 
        ? await signInWithGoogle() 
        : await signInWithFacebook();
      
      if (socialError && socialError.message !== "Popup closed by user") {
        setError(socialError.message || `فشل الدخول عبر ${provider}`);
        toast.error(`فشل الدخول عبر ${provider}`);
      }
    } catch (err) {
      setError("حدث خطأ غير متوقع");
      toast.error("حدث خطأ غير متوقع");
    } finally {
      setSocialLoading(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
           <Logo className="h-16 w-16 mx-auto text-primary" />
           <CardTitle className="text-3xl font-bold">يا هلا فيك في واصل</CardTitle>
           <CardDescription>شارك مشوارك ووفّر</CardDescription>
        </CardHeader>
        <CardContent>
           <Tabs defaultValue={initialTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="signup">حساب جديد</TabsTrigger>
                <TabsTrigger value="login">تسجيل الدخول</TabsTrigger>
              </TabsList>
              {/* Email/Password Forms would be here */}
           </Tabs>

           <div className="mt-6">
             <div className="relative">
               <div className="absolute inset-0 flex items-center"><div className="w-full border-t"></div></div>
               <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-muted-foreground">أو كمل عن طريق</span></div>
             </div>

             {error && (
                <Alert variant="destructive" className="mt-4">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
               <Button 
                 variant="outline" 
                 type="button" 
                 onClick={() => handleSocialLogin('google')}
                 disabled={!!socialLoading}
                 className="flex items-center justify-center"
               >
                 {socialLoading === 'google' ? "جاري..." : <><GoogleIcon /> Google</>}
               </Button>
               <Button 
                 variant="outline" 
                 type="button"
                 onClick={() => handleSocialLogin('facebook')}
                 disabled={!!socialLoading}
                 className="flex items-center justify-center"
               >
                 {socialLoading === 'facebook' ? "جاري..." : <><FacebookIcon /> Facebook</>}
               </Button>
             </div>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
