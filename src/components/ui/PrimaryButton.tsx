import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type SharedProps = {
  children: ReactNode;
  className?: string;
};

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type LinkProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type PrimaryButtonProps = ButtonProps | LinkProps;

const styles =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-pill bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-cta transition duration-200 hover:-translate-y-0.5 hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary-purple active:translate-y-0 disabled:pointer-events-none disabled:opacity-50";

export function PrimaryButton(props: PrimaryButtonProps) {
  if ("href" in props && typeof props.href === "string") {
    const { children, className = "", ...linkProps } = props;
    return (
      <a className={`${styles} ${className}`} {...linkProps}>
        {children}
      </a>
    );
  }

  const { children, className = "", type = "button", ...buttonProps } = props;
  return (
    <button
      className={`${styles} ${className}`}
      type={type}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
