import React, { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Application ErrorBoundary caught an error:', error, errorInfo);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF8F5] text-[#111111] flex items-center justify-center px-6">
          <div className="max-w-lg w-full border border-[#E3DCCF] bg-white p-8 md:p-10">
            <p className="text-xs tracking-widest uppercase text-[#8C6D28] font-medium mb-3">
              Application Notice
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#111111] mb-3">
              Something interrupted your session
            </h1>
            <p className="text-sm text-[#57524A] leading-relaxed mb-6">
              We encountered a temporary issue while rendering this view. Please refresh or reset
              the interface to continue exploring VastraSense.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="px-6 py-3 bg-[#111111] text-white text-sm font-medium hover:bg-[#2A2824] transition-colors cursor-pointer"
            >
              Return to Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
