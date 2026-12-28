
"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const Button = ({
  children = "Let's Talk",
  href,
  onClick,
  variant = "primary",
  size = "md",
  icon: Icon = ArrowUpRight,
  showIcon = true,
  iconPosition = "right",
  fullWidth = false,
  disabled = false,
  type = "button",
  className = "",
}) => {
  const baseStyles = `
    group relative inline-flex items-center justify-center
    gap-3 overflow-hidden
    rounded-full
    font-semibold tracking-[-0.01em]
    transition-all duration-300 ease-out
    focus-visible:outline-none
    focus-visible:ring-4 focus-visible:ring-[#124E99]/20
    disabled:pointer-events-none disabled:opacity-50
    active:scale-[0.97]
  `;

  const variants = {
    primary: `
      bg-[#124E99] text-white
      shadow-[0_5px_15px_rgba(18,78,153,0.15)]
      hover:bg-[#0D3E7C]
      hover:shadow-[0_10px_25px_rgba(18,78,153,0.25)]
    `,

    secondary: `
      bg-[#E8EFF8] text-[#124E99]
      hover:bg-[#D9E6F5]
    `,

    outline: `
      border border-[#124E99]/30
      bg-transparent text-[#124E99]
      hover:border-[#124E99]
      hover:bg-[#124E99] hover:text-white
    `,

    dark: `
      bg-[#212529] text-white
      hover:bg-[#343A40]
      shadow-md hover:shadow-lg
    `,

    light: `
      bg-white text-[#212529]
      border border-[#E8E6DF]
      hover:border-[#124E99]/30
      hover:text-[#124E99]
      shadow-sm hover:shadow-md
    `,

    ghost: `
      bg-transparent text-[#124E99]
      hover:bg-[#124E99]/10
    `,

    text: `
      bg-transparent text-[#124E99]
      rounded-none
      border-b border-[#124E99]/30
      hover:border-[#124E99]
      px-0
    `,
  };

  const sizes = {
    sm: "min-h-10 px-5 text-sm",
    md: "min-h-12 px-7 text-sm md:text-base",
    lg: "min-h-14 px-8 text-base",
    xl: "min-h-16 px-9 text-base md:text-lg",
  };

  const iconSizes = {
    sm: "h-4 w-4",
    md: "h-[18px] w-[18px]",
    lg: "h-5 w-5",
    xl: "h-6 w-6",
  };

  const buttonClass = `
    ${baseStyles}
    ${variants[variant] || variants.primary}
    ${sizes[size] || sizes.md}
    ${fullWidth ? "w-full" : "w-fit"}
    ${className}
  `;

  const iconElement = showIcon && Icon && (
    <span
      className={`
        flex shrink-0 items-center justify-center
        transition-transform duration-300
        ${variant === "text" ? "" : "rounded-full"}
        ${variant === "primary" || variant === "dark"
          ? "bg-white/15 p-1.5"
          : ""}
        group-hover:translate-x-0.5
        group-hover:-translate-y-0.5
      `}
    >
      <Icon className={iconSizes[size] || iconSizes.md} />
    </span>
  );

  const content = (
    <>
      {iconPosition === "left" && iconElement}

      <span className="relative z-10 whitespace-nowrap">
        {children}
      </span>

      {iconPosition === "right" && iconElement}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={buttonClass}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
        onClick={(event) => {
          if (disabled) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
        }}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={buttonClass}
    >
      {content}
    </button>
  );
};

export default Button;
