import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Info, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const ALERT_STYLES: Record<
  AlertVariant,
  {
    container: string;
    role: 'alert' | 'status';
    Icon: LucideIcon;
    prefixLabel: string;
  }
> = {
  info: {
    container: 'border-info-fg/30 bg-info-bg text-info-fg',
    role: 'status',
    Icon: Info,
    prefixLabel: 'Information',
  },
  success: {
    container: 'border-success-fg/30 bg-success-bg text-success-fg',
    role: 'status',
    Icon: CheckCircle2,
    prefixLabel: 'Success',
  },
  warning: {
    container: 'border-warning-fg/30 bg-warning-bg text-warning-fg',
    role: 'alert',
    Icon: AlertTriangle,
    prefixLabel: 'Warning',
  },
  error: {
    container: 'border-error-fg/30 bg-error-bg text-error-fg',
    role: 'alert',
    Icon: XCircle,
    prefixLabel: 'Error',
  },
};

/**
 * Accessible Alert banner using role="alert" (for warning/error) or role="status"
 * (for info/success). Always pairs color with icon and text.
 */
export function Alert({
  variant = 'info',
  title,
  children,
  className,
}: AlertProps): React.ReactElement {
  const { container, role, Icon, prefixLabel } = ALERT_STYLES[variant];

  return (
    <div
      role={role}
      className={cn(
        'flex items-start gap-3 rounded-md border p-4 text-sm',
        container,
        className
      )}
    >
      <Icon className="mt-0.5 h-icon-md w-icon-md shrink-0" aria-hidden={true} />
      <div className="min-w-0 flex-1">
        {title ? (
          <p className="font-semibold">
            <span className="sr-only">{prefixLabel}: </span>
            {title}
          </p>
        ) : (
          <span className="sr-only">{prefixLabel}: </span>
        )}
        <div className={cn(title && 'mt-1', 'text-content-primary')}>{children}</div>
      </div>
    </div>
  );
}
