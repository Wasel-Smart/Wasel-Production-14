import React, { Component, ErrorInfo, ReactNode } from "react";
import { Button } from "./ui/button";
import { firebaseApp } from "../lib/firebase"; // Import your Firebase app instance
import { getAnalytics, logEvent } from "firebase/analytics";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // --- THIS IS THE UPGRADE ---
    // Log the error to Firebase Analytics, which is connected to Crashlytics
    try {
      const analytics = getAnalytics(firebaseApp);
      logEvent(analytics, 'exception', {
        description: `${error.toString()} in ${errorInfo.componentStack}`,
        fatal: true // This indicates a UI crash
      });
    } catch (e) {
      console.error("Firebase logging failed:", e);
    }
    // --- END UPGRADE ---

    console.error("Uncaught UI error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="w-full min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4 text-center">
            <h1 className="text-2xl font-bold text-destructive mb-4">حدث خطأ ما</h1>
            <p className="text-muted-foreground mb-6">نعتذر، لقد واجهنا خطأ غير متوقع. فريقنا قد تم إعلامه وسنعمل على إصلاحه في أقرب وقت.</p>
            <Button onClick={() => window.location.reload()}>تحديث الصفحة</Button>
        </div>
      );
    }

    return this.props.children;
  }
}
