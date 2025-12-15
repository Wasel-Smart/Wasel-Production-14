# Social Login Setup Guide

This guide will help you configure Google and Facebook login for your Wassel Ride Sharing app.

## Prerequisites

1. A Supabase project
2. Google Cloud Console account
3. Facebook Developer account

## Step 1: Configure Supabase

1. Go to your Supabase project dashboard
2. Navigate to Authentication > Providers
3. Enable Google and Facebook providers

## Step 2: Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to Credentials > Create Credentials > OAuth 2.0 Client ID
5. Set application type to "Web application"
6. Add authorized redirect URIs:
   - `https://your-project-id.supabase.co/auth/v1/callback`
   - `http://localhost:5173` (for development)
7. Copy the Client ID and Client Secret
8. In Supabase, paste the Client ID and Client Secret in Google provider settings

## Step 3: Facebook OAuth Setup

1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create a new app or select existing one
3. Add Facebook Login product
4. In Facebook Login settings, add Valid OAuth Redirect URIs:
   - `https://your-project-id.supabase.co/auth/v1/callback`
   - `http://localhost:5173` (for development)
5. Copy the App ID and App Secret
6. In Supabase, paste the App ID and App Secret in Facebook provider settings

## Step 4: Update Environment Variables

Update your `.env` file with your actual Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-actual-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-actual-anon-key
```

## Step 5: Test the Integration

1. Run `npm run dev`
2. Navigate to the login page
3. Click on Google or Facebook buttons
4. Complete the OAuth flow
5. Verify user is created in Supabase Auth and your users table

## Troubleshooting

### Common Issues:

1. **Redirect URI mismatch**: Ensure all redirect URIs are correctly configured
2. **CORS errors**: Check your Supabase site URL configuration
3. **Provider not enabled**: Verify providers are enabled in Supabase dashboard
4. **Invalid credentials**: Double-check your OAuth app credentials

### Development vs Production:

- For development: Use `http://localhost:5173`
- For production: Use your actual domain

## Security Notes

- Never commit OAuth secrets to version control
- Use environment variables for all sensitive data
- Regularly rotate OAuth credentials
- Monitor OAuth usage in provider dashboards

## Next Steps

After successful setup:
1. Test both login flows thoroughly
2. Implement proper error handling
3. Add user profile completion flow for social users
4. Consider implementing account linking for users with multiple login methods