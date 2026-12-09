export type FileType = 'ECU' | 'TCU';
export type RequestedService =
  | 'stage1_calibration'
  | 'original_restoration'
  | 'decoding'
  | 'dtc_solutions'
  | 'other_modification'
  | 'not_sure';
export type CustomerType = 'individual' | 'workshop';

export const SERVICE_OPTIONS: { value: RequestedService; label: string; description: string; wide?: boolean }[] = [
  { value: 'stage1_calibration', label: 'Stage 1 calibration', description: 'Performance calibration for supported files.' },
  { value: 'original_restoration', label: 'Original file restoration', description: 'Revert to stock.' },
  { value: 'decoding', label: 'Corrections (DPF, AdBlue, EGR)', description: 'Check all other supported corrections on our ECU Services page.' },
  { value: 'dtc_solutions', label: 'DTC Solutions', description: 'Software-related corrections for supported diagnostic trouble-code issues.' },
  { value: 'other_modification', label: 'Custom request', description: 'Please describe your request in the comment section.', wide: true },
];

export const FUEL_OPTIONS = ['Petrol', 'Diesel', 'Hybrid'] as const;

export type GearboxType = 'manual' | 'automatic' | 'dual_clutch' | 'cvt' | 'other';

export const GEARBOX_OPTIONS: { value: GearboxType; label: string }[] = [
  { value: 'manual', label: 'Manual' },
  { value: 'automatic', label: 'Automatic' },
  { value: 'dual_clutch', label: 'Dual-clutch (DSG/DCT)' },
  { value: 'cvt', label: 'CVT' },
  { value: 'other', label: 'Other' },
];

/** ECU jobs only need manual or automatic; TCU jobs keep the detailed list. */
export function gearboxOptionsFor(fileType: FileType | ''): { value: GearboxType; label: string }[] {
  return fileType === 'TCU' ? GEARBOX_OPTIONS : GEARBOX_OPTIONS.filter((option) => option.value === 'manual' || option.value === 'automatic');
}

export const POWER_UNITS = ['HP', 'kW'] as const;
export type PowerUnit = (typeof POWER_UNITS)[number];

export const CUSTOMER_TYPE_OPTIONS: { value: CustomerType; label: string }[] = [
  { value: 'individual', label: 'Individual' },
  { value: 'workshop', label: 'Workshop / Service' },
];

export interface WizardForm {
  fileType: FileType | '';
  /** Keys from src/lib/serviceCatalog.ts. */
  requestedServices: string[];
  serviceComments: string;
  make: string;
  model: string;
  year: string;
  engine: string;
  fuelType: string;
  vin: string;
  power: string;
  powerUnit: PowerUnit;
  torque: string;
  gearboxType: GearboxType | '';
  previouslyModified: 'yes' | 'no' | 'not_sure' | '';
  manufacturer: string;
  hardwareNumber: string;
  softwareNumber: string;
  identificationNumbers: string;
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  customerType: CustomerType | '';
  companyName: string;
  phone: string;
  privacyConsent: boolean;
  password: string;
  passwordConfirm: string;
  website: string;
}

export type FormErrors = Partial<Record<keyof WizardForm | 'files' | 'photos' | 'contact', string>>;

export const INITIAL_FORM: WizardForm = {
  fileType: '',
  requestedServices: [],
  serviceComments: '',
  make: '',
  model: '',
  year: '',
  engine: '',
  fuelType: '',
  vin: '',
  power: '',
  powerUnit: 'HP',
  torque: '',
  gearboxType: '',
  previouslyModified: '',
  manufacturer: '',
  hardwareNumber: '',
  softwareNumber: '',
  identificationNumbers: '',
  firstName: '',
  lastName: '',
  email: '',
  country: '',
  customerType: '',
  companyName: '',
  phone: '',
  privacyConsent: false,
  password: '',
  passwordConfirm: '',
  website: '',
};

export interface StepProps {
  form: WizardForm;
  errors: FormErrors;
  update: <K extends keyof WizardForm>(key: K, value: WizardForm[K]) => void;
}

export const WIZARD_STEPS = ['Your file', 'Vehicle and ECU', 'About you and confirm'] as const;
/** Guests leave contact details instead of creating an account in step 3. */
export const GUEST_WIZARD_STEPS = ['Your file', 'Vehicle and ECU', 'Contact and confirm'] as const;
