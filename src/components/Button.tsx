import clsx from "clsx";
import { twMerge } from "tailwind-merge";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  variant?: "primary" | "secondary" | "danger";
  sizeVariant?: "sm" | "md" | "lg";
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
}
export default function Button({
  children,
  variant = "primary",
  sizeVariant = "md",
  disabled = false,
  type = "button",
  className,
  ...props
}: ButtonProps) {
  const base: string = `font-semibold transition outline-0 focus-visible:outline focus-visible:outline-blue-800 dark:focus-visible:outline-blue-500`;
  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-5 py-3 text-lg",
  };
  const variants = {
    primary: `${
      !disabled
        ? "text-white bg-blue-500  dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus-visible:bg-blue-700 hover:bg-blue-600 focus-visible:bg-blue-600 cursor-pointer"
        : "bg-blue-700 text-blue-400 dark:bg-blue-700 cursor-default"
    }`,
    secondary: `${
      !disabled
        ? "text-white bg-gray-500 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus-visible:bg-gray-700 hover:bg-gray-600 focus-visible:bg-gray-600 cursor-pointer"
        : "bg-gray-700 text-gray-400 dark:bg-gray-700 cursor-default"
    }`,
    danger: `${
      !disabled
        ? "text-white bg-red-500 dark:bg-red-600 dark:hover:bg-red-700 dark:focus-visible:bg-red-700 hover:bg-red-600 focus-visible:bg-red-600 cursor-pointer"
        : "bg-red-700 text-red-400 dark:bg-red-700 cursor-default"
    }`,
  };
  const variantClass = variants[variant] ?? variants["primary"];

  const finalClassName = twMerge(
    clsx(base, sizes[sizeVariant], variantClass, className)
  );

  return (
    <button
      disabled={disabled}
      type={type}
      className={finalClassName}
      {...props}
    >
      {children}
    </button>
  );
}
