interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export default function Toggle({ checked, onChange }: ToggleProps) {
  return (
    <div className="mt-12 flex items-center justify-center rounded-lg bg-blue-200 py-2">
      <span className="font-bold text-blue-950">Monthly</span>

      <button
        type="button"
        role="switch"
        aria-label="Toggle yearly billing"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative mx-3 h-6 w-11 rounded-full transition-colors ${
          checked ? "bg-blue-950" : "bg-slate-400"
        }`}
      >
        <span
          className={`block h-5 w-5 rounded-full bg-white transition-transform ${
            checked ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
      <span className="font-bold text-gray-500">Yearly</span>
    </div>
  );
}
