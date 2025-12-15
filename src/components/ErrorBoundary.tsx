import React, { Component, ErrorInfo, ReactNode } from "react";
import { Button } from "./ui/button";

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
    // You can log the error to an external service here
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="w-full min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4 text-center">
            <h1 className="text-2xl font-bold text-destructive mb-4">حدث خطأ ما</h1>
            <p className="text-muted-foreground mb-6">نعتذر، حدث خطأ غير متوقع في التطبيق. الرجاء محاولة تحديث الصفحة.</p>
            <Button onClick={() => window.location.reload()}>تحديث الصفحة</Button>
        </div>
      );
    }

    return this.props.children;
  }
}
