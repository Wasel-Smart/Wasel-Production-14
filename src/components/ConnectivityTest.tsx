import { useState, useEffect } from 'react';
import { checkConnectivity, printConnectivityReport, type ConnectivityStatus } from '../utils/connectivity-test';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { CheckCircle2, XCircle, AlertCircle, RefreshCw } from 'lucide-react';

export function ConnectivityTest() {
  const [status, setStatus] = useState<ConnectivityStatus | null>(null);
  const [loading, setLoading] = useState(false);

  const runTest = async () => {
    setLoading(true);
    try {
      const result = await checkConnectivity();
      setStatus(result);
      printConnectivityReport(result);
    } catch (error) {
      console.error('Connectivity test failed:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runTest();
  }, []);

  const getStatusIcon = (connected: boolean) => {
    return connected ? (
      <CheckCircle2 className="w-5 h-5 text-green-600" />
    ) : (
      <XCircle className="w-5 h-5 text-red-600" />
    );
  };

  const getOverallStatusIcon = (statusType: string) => {
    switch (statusType) {
      case 'healthy':
        return <CheckCircle2 className="w-8 h-8 text-green-600" />;
      case 'partial':
        return <AlertCircle className="w-8 h-8 text-yellow-600" />;
      default:
        return <XCircle className="w-8 h-8 text-red-600" />;
    }
  };

  const getOverallStatusColor = (statusType: string) => {
    switch (statusType) {
      case 'healthy':
        return 'bg-green-50 border-green-200';
      case 'partial':
        return 'bg-yellow-50 border-yellow-200';
      default:
        return 'bg-red-50 border-red-200';
    }
  };

  if (!status && loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-lg">جاري فحص الاتصال...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl" dir="rtl">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">تقرير اتصال النظام</h1>
        <Button
          onClick={runTest}
          disabled={loading}
          className="flex items-center gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          إعادة الفحص
        </Button>
      </div>

      {status && (
        <div className="space-y-4">
          {/* Overall Status */}
          <Card className={`p-6 border-2 ${getOverallStatusColor(status.overall.status)}`}>
            <div className="flex items-center gap-4">
              {getOverallStatusIcon(status.overall.status)}
              <div>
                <h2 className="text-xl font-bold">الحالة العامة</h2>
                <p className="text-lg mt-1">{status.overall.message}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  الحالة: <span className="font-semibold">{status.overall.status.toUpperCase()}</span>
                </p>
              </div>
            </div>
          </Card>

          {/* Supabase Status */}
          <Card className="p-6">
            <div className="flex items-start gap-4">
              {getStatusIcon(status.supabase.connected)}
              <div className="flex-1">
                <h3 className="text-lg font-semibold">قاعدة البيانات (Supabase)</h3>
                <p className="text-sm text-muted-foreground mt-1">{status.supabase.message}</p>
                {status.supabase.details && (
                  <details className="mt-2">
                    <summary className="text-sm cursor-pointer text-primary">عرض التفاصيل</summary>
                    <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-auto" dir="ltr">
                      {JSON.stringify(status.supabase.details, null, 2)}
                    </pre>
                  </details>
                )}
              </div>
            </div>
          </Card>

          {/* Backend API Status */}
          <Card className="p-6">
            <div className="flex items-start gap-4">
              {getStatusIcon(status.backend.connected)}
              <div className="flex-1">
                <h3 className="text-lg font-semibold">الخادم الخلفي (Backend API)</h3>
                <p className="text-sm text-muted-foreground mt-1">{status.backend.message}</p>
                {status.backend.details && (
                  <details className="mt-2">
                    <summary className="text-sm cursor-pointer text-primary">عرض التفاصيل</summary>
                    <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-auto" dir="ltr">
                      {JSON.stringify(status.backend.details, null, 2)}
                    </pre>
                  </details>
                )}
              </div>
            </div>
          </Card>

          {/* Auth Status */}
          <Card className="p-6">
            <div className="flex items-start gap-4">
              {getStatusIcon(status.auth.configured)}
              <div className="flex-1">
                <h3 className="text-lg font-semibold">المصادقة (Authentication)</h3>
                <p className="text-sm text-muted-foreground mt-1">{status.auth.message}</p>
                {status.auth.details && (
                  <details className="mt-2">
                    <summary className="text-sm cursor-pointer text-primary">عرض التفاصيل</summary>
                    <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-auto" dir="ltr">
                      {JSON.stringify(status.auth.details, null, 2)}
                    </pre>
                  </details>
                )}
              </div>
            </div>
          </Card>

          {/* Environment Variables */}
          <Card className="p-6 bg-muted/50">
            <h3 className="text-lg font-semibold mb-3">متغيرات البيئة</h3>
            <div className="space-y-2 text-sm" dir="ltr">
              <div className="flex justify-between">
                <span className="font-medium">VITE_SUPABASE_URL:</span>
                <span className="text-muted-foreground">
                  {import.meta.env.VITE_SUPABASE_URL ? '✅ Configured' : '❌ Missing'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">VITE_SUPABASE_ANON_KEY:</span>
                <span className="text-muted-foreground">
                  {import.meta.env.VITE_SUPABASE_ANON_KEY ? '✅ Configured' : '❌ Missing'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">REACT_APP_API_URL:</span>
                <span className="text-muted-foreground">
                  {import.meta.env.REACT_APP_API_URL || process.env.REACT_APP_API_URL ? '✅ Configured' : '❌ Missing'}
                </span>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}