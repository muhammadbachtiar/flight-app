'use client';

import { Result, Button } from 'antd';

interface ErrorBoundaryProps {
  error: string;
  onRetry?: () => void;
}

export default function ErrorBoundary({ error, onRetry }: ErrorBoundaryProps) {
  return (
    <div className="flex items-center justify-center py-16">
      <Result
        status="error"
        title="Something went wrong"
        subTitle={error}
        extra={
          onRetry && (
            <Button type="primary" onClick={onRetry}>
              Try Again
            </Button>
          )
        }
      />
    </div>
  );
}
