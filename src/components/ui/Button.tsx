import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'emerald';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

type ButtonAsLink = BaseProps &
  Omit<LinkProps, 'className' | 'children'> & {
    to: string;
    href?: never;
  };

type ButtonAsExternal = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: never;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsExternal;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-primary-hover)] shadow-sm border border-transparent',
  secondary:
    'bg-[var(--bg-muted)] text-[var(--ink-primary)] hover:bg-[var(--border-subtle)] border border-[var(--border-subtle)]',
  outline:
    'bg-transparent text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] border border-[var(--border-strong)]',
  ghost:
    'bg-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] border border-transparent',
  emerald:
    'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs gap-1.5 rounded-[var(--radius-sm)]',
  md: 'h-10.5 px-4.5 text-sm gap-2 rounded-[var(--radius-sm)]',
  lg: 'h-12 px-6 text-sm sm:text-base gap-2.5 rounded-[var(--radius-md)]',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    leftIcon,
    rightIcon,
    className = '',
    children,
    ...rest
  } = props;

  const classes = [
    'inline-flex items-center justify-center font-semibold transition-all duration-150 cursor-pointer select-none whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(' ');

  const content = (
    <>
      {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
    </>
  );

  if ('to' in props && props.to) {
    const { to, ...linkRest } = rest as Omit<ButtonAsLink, keyof BaseProps>;
    return (
      <Link to={to} className={classes} {...linkRest}>
        {content}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    const { href, target = '_blank', rel = 'noopener noreferrer', ...anchorRest } =
      rest as Omit<ButtonAsExternal, keyof BaseProps>;
    return (
      <a href={href} target={target} rel={rel} className={classes} {...anchorRest}>
        {content}
      </a>
    );
  }

  const buttonRest = rest as Omit<ButtonAsButton, keyof BaseProps>;
  return (
    <button type={buttonRest.type ?? 'button'} className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
