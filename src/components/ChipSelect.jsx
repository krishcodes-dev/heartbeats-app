import { useState } from 'react';

/**
 * Row of pill options where exactly one is selected (e.g. Gender picker).
 * Self-contained UI state only — no form/business logic wired up.
 */
export default function ChipSelect({ options, defaultValue, onChange }) {
  const [selected, setSelected] = useState(defaultValue ?? null);

  const handleSelect = (option) => {
    setSelected(option);
    onChange?.(option);
  };

  return (
    <div className="flex flex-wrap gap-4">
      {options.map((option) => {
        const isActive = option === selected;
        return (
          <button
            key={option}
            type="button"
            onClick={() => handleSelect(option)}
            className={`rounded-full px-8 py-4 text-body transition-all active:scale-95 ${
              isActive
                ? 'bg-primary text-white shadow-level-1'
                : 'bg-background text-content-secondary hover:bg-surface-dim/60'
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
