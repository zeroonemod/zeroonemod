import { useId, type ReactNode } from 'react';

interface CheckboxCardOption<T extends string> {
  value: T;
  label: string;
  description?: string;
  icon?: ReactNode;
  /** Takes the whole row in a multi-column grid. */
  wide?: boolean;
}

interface CheckboxCardsProps<T extends string> {
  legend: string;
  hint?: string;
  name: string;
  options: CheckboxCardOption<T>[];
  value: T[];
  onChange: (value: T[]) => void;
  error?: string;
}

export function CheckboxCards<T extends string>({ legend, hint, name, options, value, onChange, error }: CheckboxCardsProps<T>) {
  const groupId = useId();
  const toggle = (item: T) => onChange(value.includes(item) ? value.filter((v) => v !== item) : [...value, item]);

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-3 text-sm font-medium text-neutral-200">
        {legend}
        {hint && <span className="ml-2 font-normal text-neutral-400">{hint}</span>}
      </legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => {
          const id = `${groupId}-${option.value}`;
          const checked = value.includes(option.value);
          return (
            <label
              key={option.value}
              htmlFor={id}
              className={`flex cursor-pointer items-start gap-4 rounded-xl border p-4 transition-colors duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-500/40 ${option.wide ? 'sm:col-span-full' : ''} ${
                checked ? 'border-brand-500/60 bg-brand-500/[0.06]' : 'border-white/10 bg-surface-sunken hover:border-white/25'
              }`}
            >
              <input id={id} type="checkbox" name={name} value={option.value} checked={checked} onChange={() => toggle(option.value)} className="sr-only" />
              <span className="flex min-w-0 flex-col gap-1">
                <span className="flex items-center gap-3">
                  {option.icon && <span className="shrink-0 text-brand-400">{option.icon}</span>}
                  <span className="text-sm font-medium text-white">{option.label}</span>
                </span>
                {option.description && <span className="text-xs leading-relaxed text-neutral-400">{option.description}</span>}
              </span>
              <span
                aria-hidden="true"
                className={`ml-auto mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${checked ? 'border-brand-500 bg-brand-500' : 'border-white/30'}`}
              >
                {checked && (
                  <svg viewBox="0 0 12 12" className="h-3 w-3 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2.5 6.5l2.5 2.5 4.5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}
    </fieldset>
  );
}
