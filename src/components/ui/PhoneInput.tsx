import { useState } from 'react';
import { controlClass, describedBy, Field } from '@/components/ui/FormField';
import { CHEVRON } from '@/components/ui/Select';
import { COUNTRIES } from '@/lib/countries';

/** Calling codes from the shared country list; a code shared by several countries (+1) appears once. */
export const DIAL_CODES: { code: string; country: string }[] = COUNTRIES.reduce<{ code: string; country: string }[]>((list, item) => {
  const existing = list.find((entry) => entry.code === item.code);
  if (existing) existing.country = `${existing.country}/${item.iso}`;
  else list.push({ code: item.code, country: item.iso });
  return list;
}, []);

export const DEFAULT_DIAL_CODE = '+34';

/** The number part: digits, spaces, brackets and dashes; 6 to 14 digits. */
export function isValidLocalNumber(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return /^[0-9 ()-]+$/.test(value.trim()) && digits.length >= 6 && digits.length <= 14;
}

/** "+34" + "610 07 04 48" → "+34 610 07 04 48" (a leading 0 of the local number is dropped). */
export function fullPhone(code: string, number: string): string {
  return `${code} ${number.trim().replace(/^0+/, '')}`.trim();
}

interface PhoneInputProps {
  id: string;
  label: string;
  code: string;
  number: string;
  onCodeChange: (code: string) => void;
  onNumberChange: (number: string) => void;
  error?: string;
  hint?: string;
  optional?: boolean;
}

/** Phone number with a country calling code picker. */
export function PhoneInput({ id, label, code, number, onCodeChange, onNumberChange, error, hint, optional }: PhoneInputProps) {
  return (
    <Field id={id} label={label} error={error} hint={hint} optional={optional}>
      <div className="flex gap-2">
        <div className="w-[6.75rem] shrink-0">
          <select
            aria-label="Country calling code"
            value={code}
            onChange={(event) => onCodeChange(event.target.value)}
            className={`${controlClass()} h-11 cursor-pointer appearance-none bg-no-repeat pl-3 pr-8`}
            style={{ backgroundImage: CHEVRON, backgroundPosition: 'right 10px center', backgroundSize: '16px 16px' }}
          >
            {DIAL_CODES.map((item) => (
              <option key={`${item.country}${item.code}`} value={item.code}>
                {item.country} {item.code}
              </option>
            ))}
          </select>
        </div>
        <input
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          maxLength={20}
          placeholder="610 07 04 48"
          value={number}
          onChange={(event) => onNumberChange(event.target.value.replace(/^\+\d*\s*/, ''))}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error, hint)}
          className={`${controlClass(Boolean(error))} h-11 min-w-0 flex-1`}
        />
      </div>
    </Field>
  );
}

/** Splits a stored "+34 610 07 04 48" into its calling code and number part. */
function splitPhone(value: string): { code: string; number: string } {
  const text = value.trim();
  const match = /^(\+\d{1,4})\s*(.*)$/.exec(text);
  if (!match) return { code: DEFAULT_DIAL_CODE, number: text };
  // A longer code wins, so +355 is not read as +3.
  const known = DIAL_CODES.map((item) => item.code).filter((code) => text.startsWith(code)).sort((a, b) => b.length - a.length)[0];
  if (!known) return { code: DEFAULT_DIAL_CODE, number: text.replace(/^\+\d*\s*/, '') };
  return { code: known, number: text.slice(known.length).trim() };
}

interface PhoneFieldProps extends Omit<PhoneInputProps, 'code' | 'number' | 'onCodeChange' | 'onNumberChange'> {
  /** The whole number as one string, "+34 610 07 04 48"; empty when no number is typed. */
  value: string;
  onChange: (value: string) => void;
}

/** PhoneInput for forms that keep the phone as one string: the calling code is always chosen and always saved with the number. */
export function PhoneField({ value, onChange, ...rest }: PhoneFieldProps) {
  const [code, setCode] = useState(() => splitPhone(value).code);
  const number = splitPhone(value).number;
  const emit = (nextCode: string, nextNumber: string) => onChange(nextNumber.trim() ? fullPhone(nextCode, nextNumber) : '');
  return (
    <PhoneInput
      {...rest}
      code={code}
      number={number}
      onCodeChange={(next) => {
        setCode(next);
        emit(next, number);
      }}
      onNumberChange={(next) => emit(code, next)}
    />
  );
}
