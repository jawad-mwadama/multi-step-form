import { useState } from "react";

interface ToggleProps {
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled: boolean;
  classsName: string;
}

export default function Toggle({
  label,
  checked: controlledChecked,
  defaultChecked = false,
  onChange,
  disabled = false,
  className = "",
}: ToggleProps) {
  const [internalChecked, setInternalChecked] =
    useState<boolean>(defaultChecked);

  const isControlled = controlledChecked !== undefined;
  const isChecked = isControlled ? controlledChecked : internalChecked;

  const handleToggle = () => {
    if (disabled) return;
    const nextValue = !isChecked;
    if (!isControlled) {
      setInternalChecked(nextValue);
    }
    onChange?.(nextValue);
  };
  return (
    <div className="flex items-center justify-center rounded-lg bg-blue-200">
      <label
        className={`inline-flex items-center gap-2.5 p-4 select-none ${
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        } ${className}`}
      >
        <span className="font-bold text-Blue-950">Monthly</span>
        <button
          type="button"
          role="switch"
          aria-checked={isChecked}
          disabled={disabled}
          onClick={handleToggle}
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
            isChecked ? "bg-blue-950" : "bg-slate-300"
          }`}
        >
          <span
            className={`block h-5 w-5 rounded-full bg-white shadow-xs transition-transform duration-200 ${
              isChecked ? "translate-x-5" : "translate-x-0.5"
            }`}
          />
        </button>
        <span className="font-bold text-gray-500">Yearly</span>
        {label && (
          <span className="text-sm font-medium text-slate-800">{label}</span>
        )}
      </label>
    </div>
  );
}
