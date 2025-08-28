import clsx from "clsx";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

interface Option {
  value: string;
  label: string;
}
interface InputRadioProps {
  name: string;
  options: Option[];
  sizeVariant?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary";
  direction?: "vertical" | "horizontal";
  selected?: Option;
  onChange?: (selected: Option) => void;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export default function RadioInput({
  name,
  options,
  sizeVariant = "md",
  variant = "primary",
  direction = "horizontal",
  disabled = false,
  selected,
  onChange,
  onClick,
}: InputRadioProps) {
  const [selectedValue, setSelectedValue] = useState<Option | null>(
    selected ? selected : null
  );

  //Manejar cambio de selección
  useEffect(() => {
    if (selected) setSelectedValue(selected);
  }, [selected]);

  const getWidth = () => {
    if (variant !== "secondary") {
      return "";
    }

    if (direction !== "vertical") {
      return "";
    }

    return "w-full";
  };

  const sizes = {
    sm: `text-sm${variant === "secondary" ? " px-2 py-1" : ""}`,
    md: ` text-base${variant === "secondary" ? " px-2 py-1.5" : ""}`,
    lg: `text-lg${variant === "secondary" ? " px-3 py-2" : ""}`,
  };

  const listVariants = {
    primary: `flex ${
      direction === "horizontal" ? "flex-row  gap-3" : "flex-col gap-2"
    }`,
    secondary: `flex w-fit rounded border border-neutral-400 dark:border-neutral-600 overflow-hidden ${
      direction === "horizontal"
        ? "flex-row divide-x divide-neutral-400 dark:divide-neutral-500"
        : "flex-col divide-y divide-neutral-400 dark:divide-neutral-500"
    }`,
  };

  const buttonVariants = {
    primary: `flex gap-2 text-neutral-700 dark:text-neutral-200 focus-visible:outline focus-visible:outline-blue-500`,
    secondary: `text-neutral-700 dark:text-neutral-200 border border-transparent outline-0 focus-visible:border-blue-500`,
  };

  const buttonFinalClassName = twMerge(
    clsx(buttonVariants[variant], sizes[sizeVariant], getWidth())
  );

  const buttonSelectedClassName = (option: Option) => {
    if (variant !== "secondary") {
      return "";
    }

    if (option.value === selectedValue?.value) {
      return " bg-white text-black dark:bg-neutral-500 dark:text-white";
    }
    return " bg-neutral-200 dark:bg-neutral-700";
  };

  return (
    <>
      <input
        type="hidden"
        name={name}
        value={selectedValue ? selectedValue.value : ""}
      />
      <ul role="listbox" className={`${listVariants[variant]}`}>
        {options.map((option) => (
          <li key={option.value} className={`${getWidth()}`}>
            <button
              type="button"
              aria-label={`Select ${option.label}`}
              role="option"
              aria-checked={selectedValue?.value === option.value}
              disabled={disabled}
              onClick={(e) => {
                if (onClick) onClick(e);
                if (disabled) return;
                setSelectedValue((prev) => (prev === option ? null : option));
                if (onChange) {
                  onChange(option);
                }
              }}
              className={clsx(
                buttonFinalClassName,
                buttonSelectedClassName(option)
              )}
            >
              {variant == "primary" && (
                <span
                  className={clsx(
                    "bg-white dark:bg-transparent border border-neutral-500 rounded-full flex justify-center items-center w-fit p-0.5",
                    sizeVariant === "lg" ? "min-w-[28px] min-h-[28px]" : "",
                    selectedValue?.value === option.value
                      ? "text-cyan-600 dark:text-cyan-500"
                      : "text-transparent"
                  )}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={`${sizeVariant === "sm" ? "15" : 18}`}
                    height={`${sizeVariant === "sm" ? "15" : 18}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12l5 5l10 -10" />
                  </svg>
                </span>
              )}
              {option.label}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
