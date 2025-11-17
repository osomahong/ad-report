import { forwardRef, InputHTMLAttributes } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={`h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ${className ?? ''}`.trim()}
      {...props}
    />
  ),
);

Input.displayName = 'Input';
