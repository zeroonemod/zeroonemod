import { Droplets, FilePlus2, Filter, Flag, Gauge, RotateCcw, Radio, ScanSearch, SlidersHorizontal, SquareActivity, Volume1, Wind, type LucideIcon } from 'lucide-react';

/** The job still stores one of these main services; the exact choice is also written into the comments. */
export type StoredService = 'stage1_calibration' | 'original_restoration' | 'decoding' | 'dtc_solutions' | 'other_modification';

export interface CatalogService {
  key: string;
  label: string;
  icon: LucideIcon;
  stored: StoredService;
  /** Anchor for links such as /ecu-services#stage-1. */
  anchor?: string;
  /** Starting price shown on the right of the service card. The final price follows the file review. */
  price?: string;
}

// The services shown on the ECU and TCU pages and in the submit form (agreed 2026-12-09).
// Everything else goes through "Additional ECU / TCU File Services".
export const ECU_SERVICES: CatalogService[] = [
  { key: 'ecu_stage1', label: 'Stage 1 – Engine Calibration', icon: Gauge, stored: 'stage1_calibration', anchor: 'stage-1', price: 'From €150' },
  { key: 'ecu_restore', label: 'Restore to Original (ORI)', icon: RotateCcw, stored: 'original_restoration', price: 'From €60' },
  { key: 'ecu_dtc', label: 'DTC Solutions', icon: ScanSearch, stored: 'dtc_solutions', price: 'From €50' },
  { key: 'ecu_dpf', label: 'DPF / FAP', icon: Filter, stored: 'decoding', price: 'From €85' },
  { key: 'ecu_egr', label: 'EGR', icon: Wind, stored: 'decoding', price: 'From €85' },
  { key: 'ecu_adblue', label: 'AdBlue / SCR', icon: Droplets, stored: 'decoding', price: 'From €150' },
  { key: 'ecu_gpf', label: 'GPF / OPF', icon: SquareActivity, stored: 'decoding', price: 'From €85' },
  { key: 'ecu_nox', label: 'NOx / Lambda / O2', icon: Radio, stored: 'decoding', price: 'From €85' },
  { key: 'ecu_pops', label: 'Pops & Bangs', icon: Volume1, stored: 'other_modification', price: 'From €120' },
  { key: 'ecu_vmax', label: 'Vmax / Limiter Adjustment', icon: Gauge, stored: 'other_modification', price: 'From €65' },
];

export const TCU_SERVICES: CatalogService[] = [
  { key: 'tcu_perf', label: 'TCU Performance Calibration', icon: SlidersHorizontal, stored: 'other_modification', price: 'From €150' },
  { key: 'tcu_torque', label: 'Torque Limit Adjustment', icon: Gauge, stored: 'other_modification', price: 'From €90' },
  { key: 'tcu_restore', label: 'Restore to Original (ORI)', icon: RotateCcw, stored: 'original_restoration', price: 'From €60' },
  { key: 'tcu_launch', label: 'Launch Control Calibration', icon: Flag, stored: 'other_modification', price: 'From €90' },
];

export const CUSTOM_SERVICE_KEY = 'custom';

/** Before the customer picks ECU or TCU: 8 popular ECU services and 2 TCU services. */
const MIXED_SERVICES = [...ECU_SERVICES.slice(0, 8), TCU_SERVICES[0], TCU_SERVICES[3]];

export interface SubmitChoice {
  key: string;
  label: string;
  icon: LucideIcon;
  stored: StoredService;
  wide?: boolean;
}

/** What the submit form offers, depending on the control unit the customer chose. */
export function submitChoicesFor(fileType: 'ECU' | 'TCU' | ''): SubmitChoice[] {
  if (fileType === 'ECU' || fileType === 'TCU') {
    const custom: SubmitChoice = {
      key: CUSTOM_SERVICE_KEY,
      label: `Additional ${fileType} File Services`,
      icon: FilePlus2,
      stored: 'other_modification',
      wide: true,
    };
    return [...(fileType === 'ECU' ? ECU_SERVICES : TCU_SERVICES), custom];
  }
  return [...MIXED_SERVICES, { key: CUSTOM_SERVICE_KEY, label: 'Custom request', icon: FilePlus2, stored: 'other_modification', wide: true }];
}

/** The choices the customer ticked that are still on offer for the current control unit. */
export function selectedChoices(fileType: 'ECU' | 'TCU' | '', keys: string[]): SubmitChoice[] {
  return submitChoicesFor(fileType).filter((choice) => keys.includes(choice.key));
}
