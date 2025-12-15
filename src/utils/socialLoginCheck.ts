import { supabase } from '../lib/supabase';
import { logger } from '../lib/logger';

export const checkSocialLoginConfiguration = async () => {
  const checks = {
    supabaseConfigured: false,
    googleEnabled: false,
    facebookEnabled: false,
    errors: [] as string[]
  };

  // Check Supabase configuration
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || supabaseUrl.includes('your-project-id')) {
    checks.errors.push('Supabase URL not configured properly');
  } else {
    checks.supabaseConfigured = true;
  }

  if (!supabaseKey || supabaseKey.includes('your-anon-key')) {
    checks.errors.push('Supabase anon key not configured properly');
  }

  // Test OAuth providers (this will only work if properly configured)
  try {
    // We can't directly test if providers are enabled without making actual auth calls
    // But we can check if the environment suggests they should work
    checks.googleEnabled = checks.supabaseConfigured;
    checks.facebookEnabled = checks.supabaseConfigured;
  } catch (error) {
    logger.error('Error checking social login configuration', error as Error);
    checks.errors.push('Failed to verify social login configuration');
  }

  return checks;
};

export const logSocialLoginStatus = async () => {
  const status = await checkSocialLoginConfiguration();
  
  if (status.errors.length > 0) {
    logger.warn('Social login configuration issues detected', undefined, {
      errors: status.errors,
      supabaseConfigured: status.supabaseConfigured
    });
  } else {
    logger.info('Social login appears to be configured correctly');
  }

  return status;
};