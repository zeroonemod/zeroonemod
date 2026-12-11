/**
 * One page per ECU service (/ecu-services/<slug>). The text is what search engines and AI assistants read,
 * so keep it specific, factual and free of promises we cannot keep.
 */
export interface ServicePageContent {
  slug: string;
  /** Key of the card in ECU_SERVICES that links here. */
  key: string;
  heading: string;
  title: string;
  description: string;
  intro: string;
  covers: string[];
  send: string;
  faq: { question: string; answer: string }[];
  /** Emissions-related work carries the motorsport / off-road notice. */
  emissions?: boolean;
}

export const SERVICE_PAGES: ServicePageContent[] = [
  {
    slug: 'stage-1-tuning',
    key: 'ecu_stage1',
    heading: 'Stage 1 ECU Tuning Files',
    title: 'Stage 1 ECU Tuning & Remap Files | ZEROONEMOD',
    description:
      'Remote Stage 1 remap files for diesel and petrol engines. Send your original ECU file for individual engine calibration and secure delivery.',
    intro:
      'Stage 1 is a software-only engine calibration for a vehicle with its standard hardware. We prepare each Stage 1 tuning file individually from your original ECU file.',
    covers: [
      'A Stage 1 remap adjusts the engine maps held in the engine control unit, such as torque, boost pressure, fuelling and the related limiters, according to the engine, gearbox and software version in your file. Diesel and petrol (gasoline) applications are reviewed one by one.',
      'We do not apply a generic file. The requested calibration is checked against your original software before the work is confirmed, and the finished file goes through a final technical check before delivery.',
    ],
    send: 'The original ECU file, the vehicle and engine details, the ECU type and the gearbox. Tell us about the fuel used and any hardware that is not standard.',
    faq: [
      {
        question: 'Does Stage 1 need hardware changes?',
        answer: 'No. Stage 1 is intended for standard hardware in good mechanical condition.',
      },
      {
        question: 'How much power will I gain?',
        answer: 'It depends on the engine, the software version and the condition of the vehicle. We confirm what is realistic after reviewing your file.',
      },
    ],
  },
  {
    slug: 'original-file-restoration',
    key: 'ecu_restore',
    heading: 'ECU Original File (ORI) Restoration',
    title: 'Restore ECU to Original (ORI) File | ZEROONEMOD',
    description:
      'Return your ECU or TCU software to original. Stock file restoration for jobs we have handled and individual review for other requests.',
    intro: 'Restoring to original (ORI) returns the control unit software to its stock state, for example before a sale, a warranty visit or further diagnostics.',
    covers: [
      'If we handled your file, we keep your original for one year for reference and restoration.',
      'If the vehicle was modified elsewhere, send us what you have: the current file, any earlier backup, the ECU type and the software version. We review it and tell you whether restoring a factory calibration is possible.',
    ],
    send: 'The current ECU file, your job reference if you ordered from us, the vehicle details, ECU type and software or part numbers.',
    faq: [
      {
        question: 'Can you recover an original file I never saved?',
        answer: 'Not always. It depends on the control unit and software version, which we check before confirming.',
      },
      {
        question: 'Can a TCU file also be restored?',
        answer: 'Yes, restore to original is offered for transmission control units too, subject to the same review.',
      },
    ],
  },
  {
    slug: 'dtc-solutions',
    key: 'ecu_dtc',
    heading: 'DTC Solutions & Fault Code File Service',
    title: 'DTC Solutions: Fault Code (DTC OFF) File Service | ZEROONEMOD',
    description:
      'DTC file service for specific diagnostic trouble codes. Send your original ECU file and the fault codes for individual technical review.',
    intro: 'A DTC solution changes how the engine control unit handles specific diagnostic trouble codes (DTCs), where this is technically and legally appropriate.',
    covers: [
      'We work on the exact codes you list, for example codes that remain after a component has been changed on a motorsport or off-road build. Check engine and warning light requests are assessed code by code.',
      'A software change does not repair a mechanical or electrical fault. Diagnose the vehicle first; ignoring a real fault can damage the engine.',
    ],
    send: 'The original ECU file, the full list of fault codes (for example P0000 format), the vehicle details and what has been checked or changed.',
    faq: [
      {
        question: 'Can you remove any fault code?',
        answer: 'No. Each code is reviewed. We tell you if it cannot be handled appropriately, before any payment.',
      },
      {
        question: 'Will it fix the cause of the check engine light?',
        answer: 'No. It is a software change, not a repair.',
      },
    ],
  },
  {
    slug: 'dpf-fap',
    key: 'ecu_dpf',
    heading: 'DPF / FAP File Service',
    title: 'DPF / FAP ECU File Service | ZEROONEMOD',
    description:
      'Diesel particulate filter (DPF / FAP) ECU file service for motorsport and off-road use, with individual review of every original file.',
    intro: 'Software solutions for the diesel particulate filter (DPF, also called FAP) in the engine control unit, for motorsport and off-road applications.',
    covers: [
      'The particulate filter is managed by the ECU through pressure and temperature monitoring and regeneration strategies. A DPF file addresses these functions in the specific software of your control unit.',
      'Compatibility differs between ECU types and software versions, so we confirm it from your original file before quoting.',
    ],
    send: 'The original ECU file, vehicle and engine details, ECU type, current fault codes and the intended use of the vehicle.',
    faq: [
      {
        question: 'Can it be used on a road car?',
        answer: 'No. Removing or disabling emissions equipment is not permitted on public roads. This service is for motorsport and off-road use only, where legally permitted.',
      },
    ],
    emissions: true,
  },
  {
    slug: 'egr',
    key: 'ecu_egr',
    heading: 'EGR File Service',
    title: 'EGR ECU File Service | ZEROONEMOD',
    description:
      'Exhaust gas recirculation (EGR) ECU file service for motorsport and off-road use. Individual review of your original file.',
    intro: 'Software solutions for exhaust gas recirculation (EGR) control in the engine control unit, for motorsport and off-road applications.',
    covers: [
      'The EGR valve returns part of the exhaust gas to the intake, controlled by maps and monitoring functions in the ECU. An EGR file addresses these functions in your particular software.',
      'A sticking or blocked EGR system should be diagnosed first. We confirm what is technically possible after reviewing the file.',
    ],
    send: 'The original ECU file, vehicle and engine details, ECU type, current fault codes and the intended use of the vehicle.',
    faq: [
      {
        question: 'Is an EGR file legal on public roads?',
        answer: 'No. Emissions-related modifications are for motorsport and off-road use only, where legally permitted.',
      },
    ],
    emissions: true,
  },
  {
    slug: 'adblue-scr',
    key: 'ecu_adblue',
    heading: 'AdBlue / SCR File Service',
    title: 'AdBlue / SCR ECU File Service | ZEROONEMOD',
    description:
      'AdBlue and selective catalytic reduction (SCR) ECU file service for off-road and motorsport applications, reviewed file by file.',
    intro: 'Software solutions for the AdBlue dosing and selective catalytic reduction (SCR) system, for motorsport and off-road applications.',
    covers: [
      'SCR systems use AdBlue to reduce NOx. The ECU or a dosing module controls the injection and monitors the system, so the work depends on how your vehicle is built.',
      'Tell us which control units your vehicle uses. We confirm from the files whether the request can be carried out.',
    ],
    send: 'The original ECU file, the dosing control unit details if separate, vehicle details, fault codes and the intended use of the vehicle.',
    faq: [
      {
        question: 'Can AdBlue changes be used on road vehicles?',
        answer: 'No. They are for motorsport and off-road use only, where legally permitted.',
      },
    ],
    emissions: true,
  },
  {
    slug: 'gpf-opf',
    key: 'ecu_gpf',
    heading: 'GPF / OPF File Service',
    title: 'GPF / OPF Petrol Particulate Filter File Service | ZEROONEMOD',
    description:
      'Gasoline particulate filter (GPF / OPF) ECU file service for motorsport and off-road use, with individual file review.',
    intro: 'Software solutions for the gasoline (petrol) particulate filter, known as GPF or OPF, for motorsport and off-road applications.',
    covers: [
      'Newer petrol engines monitor the particulate filter and adapt engine operation to it. A GPF / OPF file addresses these functions in the software of your control unit.',
      'Support depends strongly on the ECU and software version, which we verify from the original file.',
    ],
    send: 'The original ECU file, vehicle and engine details, ECU type, fault codes and the intended use of the vehicle.',
    faq: [
      {
        question: 'Is GPF the same as OPF?',
        answer: 'Yes. Both names describe the particulate filter fitted to petrol engines.',
      },
    ],
    emissions: true,
  },
  {
    slug: 'nox-lambda-o2',
    key: 'ecu_nox',
    heading: 'NOx, Lambda & O2 Sensor Solutions',
    title: 'NOx, Lambda & O2 Sensor ECU File Service | ZEROONEMOD',
    description:
      'ECU file service for NOx, lambda / oxygen sensor and catalyst monitoring functions, for motorsport and off-road use.',
    intro: 'Software solutions for NOx sensor, lambda (O2) sensor and catalyst monitoring functions, for motorsport and off-road applications.',
    covers: [
      'These sensors report exhaust composition to the engine control unit. Requests usually follow a change to the exhaust or after-treatment system on a competition or off-road vehicle.',
      'A failed sensor on a road vehicle should be replaced. We review the codes and the file before confirming anything.',
    ],
    send: 'The original ECU file, vehicle and engine details, ECU type, fault codes and what has been changed on the exhaust system.',
    faq: [
      {
        question: 'Should I replace a faulty sensor instead?',
        answer: 'For a road vehicle, yes. Software changes to emissions monitoring are for motorsport and off-road use only.',
      },
    ],
    emissions: true,
  },
  {
    slug: 'pops-and-bangs',
    key: 'ecu_pops',
    heading: 'Pops & Bangs Files',
    title: 'Pops & Bangs (Crackle / Burble Tune) Files | ZEROONEMOD',
    description:
      'Pops and bangs, crackle and burble tune files for supported petrol ECUs, prepared individually from your original file.',
    intro: 'A pops and bangs file, also called a crackle or burble tune, changes overrun fuelling and ignition so the exhaust produces audible pops when you lift off the throttle.',
    covers: [
      'It is offered for supported petrol applications. The behaviour available depends on the ECU, the software version and the exhaust system.',
      'This calibration adds heat and stress to the exhaust, turbocharger and catalytic converter, and can exceed noise limits. We recommend it for track or off-road use.',
    ],
    send: 'The original ECU file, vehicle and engine details, ECU type, exhaust setup and the intensity you are looking for.',
    faq: [
      {
        question: 'Does every car support pops and bangs?',
        answer: 'No. Support depends on the engine and control unit, confirmed after file review.',
      },
    ],
  },
  {
    slug: 'vmax-limiter',
    key: 'ecu_vmax',
    heading: 'Vmax & Limiter Adjustment',
    title: 'Vmax, Speed & Rev Limiter Adjustment Files | ZEROONEMOD',
    description:
      'Speed limiter (Vmax) and rev limiter calibration files, prepared from your original ECU file where legally permitted.',
    intro: 'Adjustment of the speed limiter (Vmax) or rev (RPM) limiter stored in the engine control unit, where legally permitted.',
    covers: [
      'Tell us the limit you need and why: track use, a corrected limiter after another change, or a specific working application.',
      'Tyres, brakes and mechanical limits still apply. We confirm what is possible and appropriate after reviewing the file.',
    ],
    send: 'The original ECU file, vehicle details, ECU type, gearbox and the requested limit.',
    faq: [
      {
        question: 'Can I remove a speed limiter for road use?',
        answer: 'Road speed limits always apply. Use of a modified limiter must comply with the law where the vehicle is driven.',
      },
    ],
  },
];

export const servicePagePath = (slug: string) => `/ecu-services/${slug}`;
