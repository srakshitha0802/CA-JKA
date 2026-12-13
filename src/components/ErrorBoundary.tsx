import {Component, type ErrorInfo, type ReactNode} from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {hasError: false};

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Error handled cleanly in UI without leaking internals
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8F4ED] px-6 py-16 text-[#302C28]">
          <div className="max-w-md w-full bg-white border border-[#302C28]/12 rounded-2xl p-8 text-center shadow-sm">
            <div className="text-xs font-bold tracking-[0.16em] uppercase text-[#9F5C40]">
              Jitender Khushi and Associates
            </div>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#302C28]">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5A5248]">
              We encountered an unexpected display issue. Please refresh the page to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#9F5C40] px-6 py-3 text-sm font-bold text-white hover:bg-[#8C4E34] transition-colors cursor-pointer"
            >
              Return to Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
