@echo off
echo ========================================
echo Wassel Ride Sharing - Supabase Setup
echo ========================================
echo.

echo Step 1: Linking to Supabase project...
npx supabase link --project-ref hmbsoybwsompdecpdtxw
if %errorlevel% neq 0 (
    echo ERROR: Failed to link project
    echo Please check your Supabase access token
    pause
    exit /b 1
)
echo.

echo Step 2: Checking existing migrations...
dir supabase\migrations
echo.

echo Step 3: Do you want to create a new migration? (Y/N)
set /p CREATE_MIGRATION=
if /i "%CREATE_MIGRATION%"=="Y" (
    set /p MIGRATION_NAME=Enter migration name: 
    npx supabase migration new %MIGRATION_NAME%
    echo New migration created!
)
echo.

echo Step 4: Pushing migrations to Supabase...
npx supabase db push
if %errorlevel% neq 0 (
    echo ERROR: Failed to push migrations
    pause
    exit /b 1
)
echo.

echo ========================================
echo Setup completed successfully!
echo ========================================
echo.
echo Next steps:
echo 1. Update .env with real Supabase anon key
echo 2. Run: npm run dev
echo 3. Test connectivity using ConnectivityTest component
echo.
pause