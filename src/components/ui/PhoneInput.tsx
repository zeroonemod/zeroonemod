import { controlClass, describedBy, Field } from '@/components/ui/FormField';
import { CHEVRON } from '@/components/ui/Select';

/** Country calling codes, most relevant markets first, then the rest of Europe and a few others. */
export const DIAL_CODES: { code: string; country: string }[] = [
  { code: '+34', country: 'ES' },
  { code: '+355', country: 'AL' },
  { code: '+383', country: 'XK' },
  { code: '+39', country: 'IT' },
  { code: '+351', country: 'PT' },
  { code: '+33', country: 'FR' },
  { code: '+49', country: 'DE' },
  { code: '+44', country: 'GB' },
  { code: '+389', country: 'MK' },
  { code: '+382', country: 'ME' },
  { code: '+381', country: 'RS' },
  { code: '+30', country: 'GR' },
  { code: '+31', country: 'NL' },
  { code: '+32', country: 'BE' },
  { code: '+41', country: 'CH' },
  { code: '+43', country: 'AT' },
  { code: '+352', country: 'LU' },
  { code: '+353', country: 'IE' },
  { code: '+385', country: 'HR' },
  { code: '+386', country: 'SI' },
  { code: '+387', country: 'BA' },
  { code: '+359', country: 'BG' },
  { code: '+40', country: 'RO' },
  { code: '+36', country: 'HU' },
  { code: '+420', country: 'CZ' },
  { code: '+421', country: 'SK' },
  { code: '+48', country: 'PL' },
  { code: '+45', country: 'DK' },
  { code: '+46', country: 'SE' },
  { code: '+47', country: 'NO' },
  { code: '+358', country: 'FI' },
  { code: '+370', country: 'LT' },
  { code: '+371', country: 'LV' },
  { code: '+372', country: 'EE' },
  { code: '+356', country: 'MT' },
  { code: '+357', country: 'CY' },
  { code: '+90', country: 'TR' },
  { code: '+1', country: 'US/CA' },
  { code: '+212', country: 'MA' },
  { code: '+971', country: 'AE' },
];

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
