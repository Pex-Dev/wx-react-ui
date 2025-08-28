import clsx from "clsx";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

interface Option {
  value: string;
  label: string;
}
interface CheckInputProps {
  name: string;
  options: Option[];
  sizeVariant?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary";
  direction?: "vertical" | "horizontal";
  wrapped?: boolean;
  selected?: Option[];
  disabled?: boolean;
  onChange?: (selected: Option[]) => void;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export default function CheckInput({
  name,
  options,
  sizeVariant = "md",
  variant = "primary",
  direction = "horizontal",
  wrapped = false,
  disabled = false,
  selected,
  onChange,
  onClick,
}: CheckInputProps) {
  const [selectedValues, setSelectedValues] = useState<Option[]>(
    selected ? selected : []
  );

  //Manejar cambio de selección
  useEffect(() => {
    if (selected) setSelectedValues(selected);
  }, [selected]);

  //Manejar selección de opciones
  const handleSelectOption = (option: Option) => {
    let newSelected: Option[];
    if (
      selectedValues.some(
        (selectedOption) => selectedOption.value === option.value
      )
    ) {
      newSelected = selectedValues.filter(
        (selectedOption) => selectedOption.value !== option.value
      );
    } else {
      newSelected = [...selectedValues, option];
    }

    setSelectedValues(newSelected);
    if (onChange) onChange(newSelected);
  };

  const sizes = {
    sm: `text-sm${variant === "secondary" ? " px-2 py-1" : ""}`,
    md: ` text-base${variant === "secondary" ? " px-2 py-1.5" : ""}`,
    lg: `text-lg${variant === "secondary" ? " px-3 py-2" : ""}`,
  };

  const listVariants = {
    primary: `flex ${
      direction === "horizontal"
        ? `flex-row gap-3 ${wrapped ? "flex-wrap" : ""}`
        : "flex-col gap-2"
    }`,
    secondary: `flex w-fit rounded border border-neutral-400 dark:border-neutral-600 overflow-hidden ${
      direction === "horizontal"
        ? `flex-row divide-x divide-neutral-400 dark:divide-neutral-500 ${
            wrapped ? "flex-wrap" : ""
          }`
        : "flex-col divide-y divide-neutral-400 dark:divide-neutral-500"
    }`,
  };

  const buttonVariants = {
    primary: `flex gap-2 text-neutral-700 dark:text-neutral-200 focus-visible:outline focus-visible:outline-blue-500`,
    secondary: `text-neutral-700 dark:text-neutral-200 border border-transparent outline-0 focus-visible:border-blue-500`,
  };

  const getWidth = () => {
    if (variant !== "secondary") {
      return "";
    }

    if (direction !== "vertical") {
      return "";
    }

    return "w-full";
  };

  const buttonFinalClassName = twMerge(
    clsx(buttonVariants[variant], sizes[sizeVariant], getWidth())
  );

  const buttonSelectedClassName = (option: Option) => {
    if (variant !== "secondary") {
      return "";
    }

    if (
      selectedValues?.some(
        (optionSelected) => optionSelected.value === option.value
      )
    ) {
      return " bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white";
    }

    return " bg-white dark:bg-neutral-500 dark:text-white";
  };

  return (
    <>
      <input
        type="hidden"
        name={name}
        value={
          selectedValues
            ? selectedValues
                .map((selectedOption) => selectedOption.value)
                .join(",")
            : ""
        }
      />
      <ul role="listbox" className={`${listVariants[variant]}`}>
        {options.map((option) => (
          <li key={option.value} className={`${getWidth()}`}>
            <button
              type="button"
              aria-label={`Select ${option.label}`}
              role="option"
              aria-checked={selectedValues?.some(
                (opt) => opt.value === option.value
              )}
              disabled={disabled}
              onClick={(e) => {
                if (onClick) onClick(e);
                if (disabled) return;
                handleSelectOption(option);
              }}
              className={clsx(
                buttonFinalClassName,
                buttonSelectedClassName(option)
              )}
            >
              {variant == "primary" && (
                <span
                  className={clsx(
                    "bg-white dark:bg-transparent border border-neutral-500 rounded-sm flex justify-center items-center w-fit p-0.5",
                    sizeVariant === "lg" ? "min-w-[28px] min-h-[28px]" : "",
                    selectedValues?.some(
                      (selectedOption) => selectedOption.value === option.value
                    )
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
