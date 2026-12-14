import { Component, type ErrorInfo, type ReactNode } from 'react';
import type { ErrorBoundaryProps, ErrorBoundaryState } from './error-boundary-props';
import styles from './ErrorBoundary.module.css';

/**
 * Catches errors thrown while its children render and shows a fallback instead.
 * The only class component in the app: React has no hook for catching render errors.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    // Technical details go to the console for developers; the user sees plain text.
    console.error('ErrorBoundary caught an error:', error, info.componentStack);
  }

  private readonly reset = (): void => {
    this.setState({ hasError: false });
  };

  override render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }
    return (
      <section role="alert" className={styles.fallback}>
        <h2 className={styles.title}>Something went wrong</h2>
        <p className={styles.text}>
          This part of the dashboard crashed. The rest of the page still works.
        </p>
        <button type="button" className={styles.button} onClick={this.reset}>
          Try again
        </button>
      </section>
    );
  }
}
