/**
 * Countries with their calling code. One list for the Country dropdown and the phone prefix,
 * so choosing the country also sets the prefix. Most relevant markets first.
 */
export const COUNTRIES: { name: string; iso: string; code: string }[] = [
  { name: 'Spain', iso: 'ES', code: '+34' },
  { name: 'Albania', iso: 'AL', code: '+355' },
  { name: 'Kosova', iso: 'XK', code: '+383' },
  { name: 'Italy', iso: 'IT', code: '+39' },
  { name: 'Portugal', iso: 'PT', code: '+351' },
  { name: 'France', iso: 'FR', code: '+33' },
  { name: 'Germany', iso: 'DE', code: '+49' },
  { name: 'United Kingdom', iso: 'GB', code: '+44' },
  { name: 'North Macedonia', iso: 'MK', code: '+389' },
  { name: 'Montenegro', iso: 'ME', code: '+382' },
  { name: 'Serbia', iso: 'RS', code: '+381' },
  { name: 'Greece', iso: 'GR', code: '+30' },
  { name: 'Netherlands', iso: 'NL', code: '+31' },
  { name: 'Belgium', iso: 'BE', code: '+32' },
  { name: 'Switzerland', iso: 'CH', code: '+41' },
  { name: 'Austria', iso: 'AT', code: '+43' },
  { name: 'Luxembourg', iso: 'LU', code: '+352' },
  { name: 'Ireland', iso: 'IE', code: '+353' },
  { name: 'Croatia', iso: 'HR', code: '+385' },
  { name: 'Slovenia', iso: 'SI', code: '+386' },
  { name: 'Bosnia and Herzegovina', iso: 'BA', code: '+387' },
  { name: 'Bulgaria', iso: 'BG', code: '+359' },
  { name: 'Romania', iso: 'RO', code: '+40' },
  { name: 'Hungary', iso: 'HU', code: '+36' },
  { name: 'Czech Republic', iso: 'CZ', code: '+420' },
  { name: 'Slovakia', iso: 'SK', code: '+421' },
  { name: 'Poland', iso: 'PL', code: '+48' },
  { name: 'Denmark', iso: 'DK', code: '+45' },
  { name: 'Sweden', iso: 'SE', code: '+46' },
  { name: 'Norway', iso: 'NO', code: '+47' },
  { name: 'Finland', iso: 'FI', code: '+358' },
  { name: 'Lithuania', iso: 'LT', code: '+370' },
  { name: 'Latvia', iso: 'LV', code: '+371' },
  { name: 'Estonia', iso: 'EE', code: '+372' },
  { name: 'Malta', iso: 'MT', code: '+356' },
  { name: 'Cyprus', iso: 'CY', code: '+357' },
  { name: 'Turkey', iso: 'TR', code: '+90' },
  { name: 'United States', iso: 'US', code: '+1' },
  { name: 'Canada', iso: 'CA', code: '+1' },
  { name: 'Morocco', iso: 'MA', code: '+212' },
  { name: 'United Arab Emirates', iso: 'AE', code: '+971' },
];

export const DEFAULT_COUNTRY = COUNTRIES[0];

export function countryByName(name: string) {
  return COUNTRIES.find((country) => country.name === name);
}

/** Options for a country dropdown. A saved value that is not in the list stays selectable. */
export function countryOptions(current = ''): { value: string; label: string }[] {
  const options = COUNTRIES.map((country) => ({ value: country.name, label: country.name }));
  if (current && !options.some((option) => option.value === current)) options.unshift({ value: current, label: current });
  return options;
}
