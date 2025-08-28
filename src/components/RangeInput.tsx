import { useState } from "react";

interface RangeInputProps {
  displayValues?: boolean;
  min?: number;
  max?: number;
  value?: number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}
export default function RangeInput({
  displayValues = false,
  min = 0,
  max = 100,
  className = "",
  value,
  onChange,
  ...props
}: RangeInputProps) {
  const [inputValue, setInputValue] = useState<number>(value ?? 0);
  const isControlled = value !== undefined; //Comprobar si el valor es controlado por el padre
  const inputCurrentValue = isControlled ? value : inputValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value);
    if (!isControlled) {
      setInputValue(newValue);
    }
    onChange?.(e);
  };

  return (
    <div className={`flex gap-2 items-center ${className}`}>
      {displayValues && (
        <span className="text-sm text-gray-500 dark:text-gray-600">{min}</span>
      )}
      <input
        type="range"
        name="nivel"
        id="nivel"
        min={min}
        max={max}
        value={inputCurrentValue}
        onChange={handleChange}
        className="range-slider-primary w-full focus-visible:border focus-visible:border-blue-500 focus-visible:outline-none"
        {...props}
      />
      {displayValues && (
        <span className="text-sm text-gray-500 dark:text-gray-600">{max}</span>
      )}
    </div>
  );
}
