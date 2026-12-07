import { useId, type InputHTMLAttributes, type SelectHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  helperText?: string;
  error?: string;
}

export function Input({
  label,
  name,
  id,
  helperText,
  error,
  className = '',
  ...rest
}: InputProps) {
  const fallbackId = useId();
  const inputId = id ?? `${name}-${fallbackId}`;
  const helperId = `${inputId}-helper`;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-[var(--ink-primary)]"
      >
        {label}
      </label>
      <input
        id={inputId}
        name={name}
        aria-describedby={helperText || error ? helperId : undefined}
        aria-invalid={error ? true : undefined}
        className={`h-10.5 w-full rounded-[var(--radius-sm)] border bg-[var(--bg-surface)] px-3.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors ${
          error
            ? 'border-[var(--accent-coral)]'
            : 'border-[var(--border-strong)] focus:border-[var(--accent-primary)]'
        } ${className}`}
        {...rest}
      />
      {(error || helperText) && (
        <p
          id={helperId}
          className={`text-xs ${
            error ? 'text-[var(--accent-coral)]' : 'text-[var(--ink-muted)]'
          }`}
        >
          {error ?? helperText}
        </p>
      )}
    </div>
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  helperText?: string;
}

export function Select({
  label,
  name,
  id,
  options,
  helperText,
  className = '',
  ...rest
}: SelectProps) {
  const fallbackId = useId();
  const selectId = id ?? `${name}-${fallbackId}`;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={selectId}
        className="block text-sm font-medium text-[var(--ink-primary)]"
      >
        {label}
      </label>
      <select
        id={selectId}
        name={name}
        className={`h-10.5 w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-primary)] ${className}`}
        {...rest}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {helperText && (
        <p className="text-xs text-[var(--ink-muted)]">{helperText}</p>
      )}
    </div>
  );
}
