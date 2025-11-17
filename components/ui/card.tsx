import { HTMLAttributes } from 'react';

type CardProps = HTMLAttributes<HTMLDivElement>;

export const Card = ({ className, ...props }: CardProps) => (
  <div
    className={`rounded-lg border bg-white shadow-sm ${className ?? ''}`.trim()}
    {...props}
  />
);

export const CardHeader = ({ className, ...props }: CardProps) => (
  <div className={`space-y-1.5 p-4 ${className ?? ''}`.trim()} {...props} />
);

export const CardTitle = ({ className, ...props }: CardProps) => (
  <h3 className={`text-lg font-semibold leading-none ${className ?? ''}`.trim()} {...props} />
);

export const CardContent = ({ className, ...props }: CardProps) => (
  <div className={`p-4 pt-0 ${className ?? ''}`.trim()} {...props} />
);
