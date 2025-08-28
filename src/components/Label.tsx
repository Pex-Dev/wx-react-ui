interface LabelProps {
  value: string;
  className?: string;
  children?: React.ReactNode;
}

export default function Label({ children, value, className }: LabelProps) {
  return (
    <label className="w-full flex flex-col gap-1">
      <span
        className={`font-medium dark:text-neutral-100 ${
          className ? className : ""
        }`}
      >
        {value}
      </span>
      {children}
    </label>
  );
}
