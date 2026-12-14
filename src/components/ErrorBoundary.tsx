import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Portfolio render error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#03040B] px-6 text-center text-[#F8FAFC]">
          <h1 className="font-serif text-3xl text-[#E0F2FE]">Something went wrong.</h1>
          <p className="mt-2 max-w-md text-sm text-[#A1A1AA]">
            An unexpected display error occurred. Please refresh the page to continue.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full border border-[#38BDF8]/50 bg-[#38BDF8]/15 px-6 py-2.5 text-xs font-semibold tracking-wider text-[#E0F2FE] uppercase"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
