import { supabase } from '../lib/supabase';
import apiClient from '../lib/apiClient';

export interface ConnectivityStatus {
  supabase: {
    connected: boolean;
    message: string;
    details?: any;
  };
  backend: {
    connected: boolean;
    message: string;
    details?: any;
  };
  auth: {
    configured: boolean;
    message: string;
    details?: any;
  };
  overall: {
    status: 'healthy' | 'partial' | 'down';
    message: string;
  };
}

export async function checkConnectivity(): Promise<ConnectivityStatus> {
  const status: ConnectivityStatus = {
    supabase: {
      connected: false,
      message: 'Not tested',
    },
    backend: {
      connected: false,
      message: 'Not tested',
    },
    auth: {
      configured: false,
      message: 'Not tested',
    },
    overall: {
      status: 'down',
      message: 'Connectivity check in progress',
    },
  };

  // Test 1: Check Supabase Connection
  try {
    const { data, error } = await supabase.from('users').select('count').limit(1);
    
    if (error) {
      status.supabase.connected = false;
      status.supabase.message = `Supabase connection failed: ${error.message}`;
      status.supabase.details = error;
    } else {
      status.supabase.connected = true;
      status.supabase.message = 'Supabase connected successfully';
      status.supabase.details = { tableAccess: 'OK' };
    }
  } catch (error: any) {
    status.supabase.connected = false;
    status.supabase.message = `Supabase error: ${error.message}`;
    status.supabase.details = error;
  }

  // Test 2: Check Backend API
  try {
    const backendUrl = import.meta.env.VITE_SUPABASE_URL;
    
    if (!backendUrl) {
      status.backend.connected = false;
      status.backend.message = 'Backend URL not configured in environment variables';
    } else {
      // Try to ping the backend health endpoint
      const response = await fetch(`${backendUrl}/rest/v1/`, {
        method: 'HEAD',
        headers: {
          'apikey': import.meta.env.VITE_SUPABASE_ANON_KEY || '',
        },
      });

      if (response.ok) {
        status.backend.connected = true;
        status.backend.message = 'Backend API reachable';
        status.backend.details = {
          url: backendUrl,
          status: response.status,
        };
      } else {
        status.backend.connected = false;
        status.backend.message = `Backend returned status ${response.status}`;
        status.backend.details = {
          url: backendUrl,
          status: response.status,
        };
      }
    }
  } catch (error: any) {
    status.backend.connected = false;
    status.backend.message = `Backend unreachable: ${error.message}`;
    status.backend.details = error;
  }

  // Test 3: Check Auth Configuration
  try {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      status.auth.configured = false;
      status.auth.message = 'Missing Supabase environment variables';
      status.auth.details = {
        hasUrl: !!supabaseUrl,
        hasKey: !!supabaseKey,
      };
    } else {
      // Check if we can get session
      const { data: { session }, error } = await supabase.auth.getSession();
      
      status.auth.configured = true;
      status.auth.message = session 
        ? 'Auth configured and user logged in' 
        : 'Auth configured, no active session';
      status.auth.details = {
        hasSession: !!session,
        userId: session?.user?.id,
      };
    }
  } catch (error: any) {
    status.auth.configured = false;
    status.auth.message = `Auth check failed: ${error.message}`;
    status.auth.details = error;
  }

  // Determine overall status
  const connectedCount = [
    status.supabase.connected,
    status.backend.connected,
    status.auth.configured,
  ].filter(Boolean).length;

  if (connectedCount === 3) {
    status.overall.status = 'healthy';
    status.overall.message = 'All systems operational';
  } else if (connectedCount > 0) {
    status.overall.status = 'partial';
    status.overall.message = 'Some systems are down';
  } else {
    status.overall.status = 'down';
    status.overall.message = 'All systems are down';
  }

  return status;
}

export function printConnectivityReport(status: ConnectivityStatus): void {
  console.group('🔌 Backend-Frontend Connectivity Report');
  
  console.group('📊 Overall Status');
  console.log(`Status: ${status.overall.status.toUpperCase()}`);
  console.log(`Message: ${status.overall.message}`);
  console.groupEnd();

  console.group('🗄️ Supabase Database');
  console.log(`Connected: ${status.supabase.connected ? '✅' : '❌'}`);
  console.log(`Message: ${status.supabase.message}`);
  if (status.supabase.details) {
    console.log('Details:', status.supabase.details);
  }
  console.groupEnd();

  console.group('🌐 Backend API');
  console.log(`Connected: ${status.backend.connected ? '✅' : '❌'}`);
  console.log(`Message: ${status.backend.message}`);
  if (status.backend.details) {
    console.log('Details:', status.backend.details);
  }
  console.groupEnd();

  console.group('🔐 Authentication');
  console.log(`Configured: ${status.auth.configured ? '✅' : '❌'}`);
  console.log(`Message: ${status.auth.message}`);
  if (status.auth.details) {
    console.log('Details:', status.auth.details);
  }
  console.groupEnd();

  console.groupEnd();
}