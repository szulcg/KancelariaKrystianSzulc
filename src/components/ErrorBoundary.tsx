import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  readonly children: ReactNode;
}

interface ErrorBoundaryState {
  readonly error: Error | null;
}

/**
 * Catches a render error in a page and shows a short recovery message
 * instead of a blank screen.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { error: null };
  }

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error(error.message, info.componentStack);
  }

  public render(): ReactNode {
    if (this.state.error === null) {
      return this.props.children;
    }
    return (
      <section className="panel">
        <h1>Strona nie mogła się wyświetlić</h1>
        <p>Odśwież widok. Jeśli problem zostanie, zadzwoń do kancelarii.</p>
      </section>
    );
  }
}
