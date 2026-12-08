import { useRef } from 'react';

const OPTIONS = [
  {
    id: 'personal',
    label: 'Personal Account',
    helper: 'For joining queues and tracking your tickets.',
  },
  {
    id: 'staff',
    label: 'Staff / Organization',
    helper: 'For Organization Admins, Department Admins and Employees.',
  },
];

export default function AccountSwitcher({ value, onChange }) {
  const tabRefs = useRef([]);

  const activeIndex = value === 'staff' ? 1 : 0;
  const activeOption = OPTIONS[activeIndex];

  const handleKeyDown = (e, index) => {
    let nextIndex = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % OPTIONS.length;
    if (e.key === 'ArrowLeft')
      nextIndex = (index - 1 + OPTIONS.length) % OPTIONS.length;
    if (e.key === 'Home') nextIndex = 0;
    if (e.key === 'End') nextIndex = OPTIONS.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      onChange(OPTIONS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="space-y-3">
      <div
        role="tablist"
        aria-label="Account type"
        className="relative grid grid-cols-2"
      >
        {OPTIONS.map((option, index) => {
          const isSelected = value === option.id;
          return (
            <button
              key={option.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-pressed={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onChange(option.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`min-h-[48px] px-2 text-sm font-semibold transition-colors duration-150 sm:text-base ${
                isSelected ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {option.label}
            </button>
          );
        })}

        {/* Sliding 2px brand underline */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 left-0 h-[2px] w-1/2 bg-brand transition-transform duration-[250ms] ease-out ${
            activeIndex === 1 ? 'translate-x-full' : 'translate-x-0'
          }`}
        />
      </div>

      <p className="text-sm text-muted">{activeOption.helper}</p>
    </div>
  );
}
