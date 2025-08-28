import clsx from "clsx";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

interface SwitchButtonProps {
  checked?: boolean;
  ariaLabel?: string;
  title?: string;
  variant?: "primary" | "secondary";
  sizeVariant?: "sm" | "md" | "lg";
  className?: string;
  id?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export default function SwitchButton({
  checked,
  onClick,
  variant = "primary",
  sizeVariant = "md",
  ariaLabel,
  title,
  className,
  id = "theme-switch",
}: SwitchButtonProps) {
  const [isChecked, setIsChecked] = useState(checked);

  useEffect(() => {
    setIsChecked(checked);
  }, [checked]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setIsChecked((prev) => !prev);
    if (onClick) {
      onClick(e);
    }
  };

  const base = `cursor-pointer transition-colors duration-300 flex w-fit h-fit ${
    sizeVariant === "lg" ? "p-1" : "p-0.5"
  } border border-neutral-400 dark:border-neutral-600 overflow-hidden focus:outline-0 focus-visible:border-blue-800 focus-visible:dark:border-blue-400 ${
    isChecked ? "bg-blue-500" : "bg-white dark:bg-neutral-700"
  }`;

  const variants = {
    primary: `rounded-full`,
    secondary: `rounded-sm`,
  };

  const sizesButton = {
    sm: "min-w-[40px]",
    md: "min-w-[48px]",
    lg: "min-w-[60px]",
  };

  const sizesSpan = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  const translatedSize = {
    sm: "translate-x-[18px]",
    md: "translate-x-[22px]",
    lg: "translate-x-[26px]",
  };

  const finalClassName = twMerge(
    clsx(base, variants[variant], sizesButton[sizeVariant], className)
  );

  return (
    <button
      type="button"
      title={title ? title : ""}
      aria-label={ariaLabel ? ariaLabel : "Switch Button"}
      onClick={handleClick}
      className={finalClassName}
      id={id}
    >
      <span
        className={` dark:bg-white transition-transform duration-300 z-0 ${
          sizesSpan[sizeVariant]
        } ${variant === "primary" ? "rounded-full" : "rounded-sm"} ${
          isChecked
            ? `${translatedSize[sizeVariant]} bg-white`
            : "translate-x-0 bg-gray-400"
        }`}
      ></span>
    </button>
  );
}
