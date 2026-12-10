import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { twMerge } from 'tailwind-merge';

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
  primary: 'btn-bevel-luminous border border-transparent',
  secondary:
    'bg-[var(--bg-muted)] text-[var(--ink-primary)] hover:brightness-95 dark:hover:brightness-110 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_0_0_1px_var(--border-subtle)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_0_0_1px_var(--border-subtle)] transition-[transform,filter,background-color] duration-200 ease-[cubic-bezier(0.3,1.5,0.5,1)] hover:-translate-y-0.5 active:scale-[0.97]',
  outline:
    'bg-[var(--bg-surface)] dark:bg-[var(--bg-well)] text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] border border-[var(--border-strong)] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97]',
  ghost:
    'bg-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]/70 border border-transparent transition-colors duration-150',
  emerald:
    'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 font-semibold hover:bg-emerald-500 dark:hover:bg-emerald-400 border-t border-emerald-300/60 dark:border-emerald-200/80 shadow-[0_12px_28px_-10px_rgba(16,185,129,0.45)] transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.3,1.5,0.5,1)] hover:-translate-y-0.5 active:scale-[0.97]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] sm:min-h-[36px] h-10 sm:h-9 px-3.5 text-xs gap-1.5 rounded-full',
  md: 'min-h-[44px] sm:min-h-[42px] h-11 sm:h-10.5 px-5 text-sm gap-2 rounded-full',
  lg: 'min-h-[48px] h-12 px-6 text-sm sm:text-[15px] gap-2.5 rounded-full',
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

  const classes = twMerge(
    'inline-flex items-center justify-center font-medium tracking-[-0.01em] cursor-pointer select-none whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  );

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
