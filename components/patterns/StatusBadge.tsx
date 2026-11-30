import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Info,
  Clock,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export type StatusBadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'pending';

export interface StatusBadgeProps {
  variant: StatusBadgeVariant;
  label: string;
  className?: string;
}

const VARIANT_CONFIG: Record<
  StatusBadgeVariant,
  {
    containerClass: string;
    Icon: LucideIcon;
  }
> = {
  success: {
    containerClass: 'bg-success-bg text-success-fg border-success-fg/20',
    Icon: CheckCircle2,
  },
  warning: {
    containerClass: 'bg-warning-bg text-warning-fg border-warning-fg/20',
    Icon: AlertTriangle,
  },
  error: {
    containerClass: 'bg-error-bg text-error-fg border-error-fg/20',
    Icon: XCircle,
  },
  info: {
    containerClass: 'bg-info-bg text-info-fg border-info-fg/20',
    Icon: Info,
  },
  pending: {
    containerClass: 'bg-pending-bg text-pending-fg border-pending-fg/20',
    Icon: Clock,
  },
};

/**
 * StatusBadge always pairs color with an icon AND a text label.
 * Never relies on color alone to convey status.
 */
export function StatusBadge({
  variant,
  label,
  className,
}: StatusBadgeProps): React.ReactElement {
  const { containerClass, Icon } = VARIANT_CONFIG[variant];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        containerClass,
        className
      )}
    >
      <Icon className="h-icon-sm w-icon-sm shrink-0" aria-hidden={true} />
      <span>{label}</span>
    </span>
  );
}
