import React from 'react';
import { AlertCircle, SearchX } from 'lucide-react';

export function EmptyState({
  title = 'No products matched your search.',
  description = 'Try a different keyword, country or category.',
  actionLabel,
  onAction,
}: {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-[#e1e7ec] bg-white px-6 py-14 text-center">
      <SearchX className="mb-3 h-8 w-8 text-[#5a6876]" aria-hidden="true" />
      <h3 className="text-lg font-semibold text-[#17202a]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#5a6876]">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 min-h-[44px] rounded-lg bg-[#12304a] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0b2033]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-xl border border-[#d96c4f]/30 bg-white p-6"
    >
      <div className="flex items-center gap-2 text-[#b84a2f]">
        <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <h3 className="text-base font-semibold">{title}</h3>
      </div>
      <p className="text-sm text-[#5a6876]">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="min-h-[40px] rounded-lg border border-[#e1e7ec] bg-[#f7f9fb] px-4 py-2 text-sm font-medium text-[#12304a] transition-colors hover:bg-[#eef2f6]"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export function LoadingSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      aria-label="Loading products"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-xl border border-[#e1e7ec] bg-white"
        >
          <div className="aspect-[4/3] w-full animate-pulse bg-[#e8eef3]" />
          <div className="space-y-3 p-5">
            <div className="h-3 w-24 animate-pulse rounded bg-[#e8eef3]" />
            <div className="h-5 w-4/5 animate-pulse rounded bg-[#e8eef3]" />
            <div className="h-3 w-full animate-pulse rounded bg-[#f0f4f7]" />
            <div className="h-6 w-28 animate-pulse rounded bg-[#e8eef3]" />
          </div>
        </div>
      ))}
    </div>
  );
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected rendering error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-2xl px-4 py-16">
          <ErrorState
            title="Unable to display this page"
            message={this.state.message}
            onRetry={() => this.setState({ hasError: false, message: '' })}
          />
        </div>
      );
    }
    return this.props.children;
  }
}
