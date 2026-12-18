/**
 * 2027 US Federal Tax Refund Engine (Tax Year 2026 return filed in Spring 2027)
 * Sources: IRS Rev. Proc. 2025-32 (2026 inflation-adjusted brackets & standard deductions, irs.gov)
 * and P.L. 119-21 (2025–2028 Qualified Overtime/Tips deduction & $2,200 Child Tax Credit).
 */

export type FilingStatus = 'single' | 'married_joint' | 'head_of_household' | 'married_separate';

export interface TaxInput2027 {
  filingStatus: FilingStatus;
  grossIncome: number;           // W-2 Box 1 or total earned income ($)
  federalWithheld: number;       // W-2 Box 2 Federal Income Tax Withheld ($)
  qualifyingChildren: number;    // Qualifying children under age 17 (0..10)
  otherDependents: number;       // Other qualifying dependents ($500 ODC, 0..10)
  overtimeTipsDeduction: number; // Qualified Overtime / Tips compensation ($)
  preTaxContributions: number;   // Pre-tax 401(k), 403(b), Traditional IRA, HSA ($)
  deductionMode: 'standard' | 'itemized';
  itemizedAmount: number;        // User itemized deduction if deductionMode === 'itemized'
  isSelfEmployed?: boolean;      // Optional 1099 Schedule SE calculation
}

export interface BracketSlice {
  rate: number;
  min: number;
  max: number | null;
  taxableInBracket: number;
  taxInBracket: number;
}

export interface WaterfallStep {
  label: string;
  amount: number;
  sign: '+' | '-' | '=';
  note: string;
  highlight?: 'primary' | 'positive' | 'negative' | 'neutral';
}

export interface TaxResult2027 {
  filingStatus: FilingStatus;
  filingStatusLabel: string;
  grossIncome: number;
  preTaxDeduction: number;
  seDeduction: number;
  agi: number;
  standardDeduction: number;
  deductionUsed: number;
  deductionModeUsed: 'standard' | 'itemized';
  overtimeTipsAllowed: number;
  overtimeTipsCap: number;
  taxableIncome: number;
  bracketBreakdown: BracketSlice[];
  regularIncomeTax: number;
  selfEmploymentTax: number;
  totalTaxBeforeCredits: number;
  ctcNonRefundable: number;
  odcNonRefundable: number;
  actcRefundable: number;
  eitcRefundable: number;
  totalCredits: number;
  netTaxLiability: number;
  federalWithheld: number;
  refundOrOwed: number;          // Positive = Refund, Negative = Tax Owed
  isRefund: boolean;
  effectiveTaxRate: number;      // % of gross income
  marginalTaxRate: number;       // Top bracket %
  isPathActHold: boolean;
  estimatedDepositWindow: string;
  waterfall: WaterfallStep[];
}

export interface TaxBracketDef {
  rate: number;
  min: number;
  max: number | null;
}

export const FILING_STATUS_LABELS: Record<FilingStatus, string> = {
  single: 'Single',
  married_joint: 'Married Filing Jointly',
  head_of_household: 'Head of Household',
  married_separate: 'Married Filing Separately',
};

export const FILING_STATUS_SHORT: Record<FilingStatus, string> = {
  single: 'Single',
  married_joint: 'MFJ',
  head_of_household: 'HoH',
  married_separate: 'MFS',
};

// 2026 Tax Year Standard Deductions (filed in Spring 2027, irs.gov)
export const STANDARD_DEDUCTION_2027: Record<FilingStatus, number> = {
  single: 16100,
  married_joint: 32200,
  head_of_household: 24150,
  married_separate: 16100,
};

// 2026 Tax Year 7-Bracket Federal Income Tax Table (filed in 2027, irs.gov)
export const TAX_BRACKETS_2027: Record<FilingStatus, TaxBracketDef[]> = {
  single: [
    { rate: 0.10, min: 0, max: 12400 },
    { rate: 0.12, min: 12400, max: 50400 },
    { rate: 0.22, min: 50400, max: 105700 },
    { rate: 0.24, min: 105700, max: 201775 },
    { rate: 0.32, min: 201775, max: 256225 },
    { rate: 0.35, min: 256225, max: 640600 },
    { rate: 0.37, min: 640600, max: null },
  ],
  married_joint: [
    { rate: 0.10, min: 0, max: 24800 },
    { rate: 0.12, min: 24800, max: 100800 },
    { rate: 0.22, min: 100800, max: 211400 },
    { rate: 0.24, min: 211400, max: 403550 },
    { rate: 0.32, min: 403550, max: 512450 },
    { rate: 0.35, min: 512450, max: 768700 },
    { rate: 0.37, min: 768700, max: null },
  ],
  head_of_household: [
    { rate: 0.10, min: 0, max: 17700 },
    { rate: 0.12, min: 17700, max: 67450 },
    { rate: 0.22, min: 67450, max: 105700 },
    { rate: 0.24, min: 105700, max: 201750 },
    { rate: 0.32, min: 201750, max: 256200 },
    { rate: 0.35, min: 256200, max: 640600 },
    { rate: 0.37, min: 640600, max: null },
  ],
  married_separate: [
    { rate: 0.10, min: 0, max: 12400 },
    { rate: 0.12, min: 12400, max: 50400 },
    { rate: 0.22, min: 50400, max: 105700 },
    { rate: 0.24, min: 105700, max: 201775 },
    { rate: 0.32, min: 201775, max: 256225 },
    { rate: 0.35, min: 256225, max: 384350 },
    { rate: 0.37, min: 384350, max: null },
  ],
};

// 2026 Tax Year EITC Parameters (filed in 2027, irs.gov)
const EITC_PARAMS_2027 = [
  { maxCredit: 664, phaseInRate: 0.0765, phaseOutRate: 0.0765, phaseOutStartSingle: 10860, phaseOutStartMfj: 18000 },
  { maxCredit: 4427, phaseInRate: 0.34, phaseOutRate: 0.1598, phaseOutStartSingle: 23890, phaseOutStartMfj: 31030 },
  { maxCredit: 7316, phaseInRate: 0.40, phaseOutRate: 0.2106, phaseOutStartSingle: 23890, phaseOutStartMfj: 31030 },
  { maxCredit: 8231, phaseInRate: 0.45, phaseOutRate: 0.2106, phaseOutStartSingle: 23890, phaseOutStartMfj: 31030 },
];

export const CTC_PER_CHILD_2027 = 2200;
export const ACTC_MAX_REFUNDABLE_2027 = 1700;
export const ODC_PER_DEPENDENT_2027 = 500;
export const OVERTIME_CAP_SINGLE_2027 = 12500;
export const OVERTIME_CAP_MFJ_2027 = 25000;
export const SS_WAGE_BASE_2026 = 184500;

function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.max(min, Math.min(max, val));
}

function calculateEitc(status: FilingStatus, earnedIncome: number, agi: number, children: number): number {
  if (status === 'married_separate' || earnedIncome <= 0) return 0;
  const tier = EITC_PARAMS_2027[Math.min(3, Math.max(0, Math.floor(children)))];
  const phaseIn = Math.min(tier.maxCredit, earnedIncome * tier.phaseInRate);
  const threshold = status === 'married_joint' ? tier.phaseOutStartMfj : tier.phaseOutStartSingle;
  const baseForPhaseOut = Math.max(earnedIncome, agi);
  if (baseForPhaseOut <= threshold) return Math.round(phaseIn);
  const reduction = (baseForPhaseOut - threshold) * tier.phaseOutRate;
  return Math.max(0, Math.round(phaseIn - reduction));
}

export function calculateUsTaxRefund2027(rawInput: Partial<TaxInput2027>): TaxResult2027 {
  const filingStatus: FilingStatus =
    rawInput.filingStatus && rawInput.filingStatus in TAX_BRACKETS_2027
      ? rawInput.filingStatus
      : 'single';

  const grossIncome = clamp(Number(rawInput.grossIncome ?? 65000), 0, 2000000);
  const federalWithheld = clamp(Number(rawInput.federalWithheld ?? 7800), 0, 1000000);
  const qualifyingChildren = Math.round(clamp(Number(rawInput.qualifyingChildren ?? 0), 0, 10));
  const otherDependents = Math.round(clamp(Number(rawInput.otherDependents ?? 0), 0, 10));
  const overtimeTipsInput = clamp(Number(rawInput.overtimeTipsDeduction ?? 0), 0, 25000);
  const preTaxDeduction = clamp(Number(rawInput.preTaxContributions ?? 0), 0, Math.min(40000, grossIncome));
  const deductionMode = rawInput.deductionMode === 'itemized' ? 'itemized' : 'standard';
  const itemizedAmount = clamp(Number(rawInput.itemizedAmount ?? 0), 0, 500000);
  const isSelfEmployed = Boolean(rawInput.isSelfEmployed);

  // Self-Employment Tax (Schedule SE) if 1099 mode
  let selfEmploymentTax = 0;
  let seDeduction = 0;
  if (isSelfEmployed && grossIncome > 0) {
    const netEarnings = grossIncome * 0.9235;
    const ssPortion = Math.min(netEarnings, SS_WAGE_BASE_2026) * 0.124;
    const medicarePortion = netEarnings * 0.029;
    selfEmploymentTax = Math.round(ssPortion + medicarePortion);
    seDeduction = Math.round(selfEmploymentTax * 0.5);
  }

  // Adjusted Gross Income (AGI)
  const agi = Math.max(0, Math.round(grossIncome - preTaxDeduction - seDeduction));

  // Standard vs. Itemized Deduction
  const standardDeduction = STANDARD_DEDUCTION_2027[filingStatus];
  const deductionUsed = deductionMode === 'itemized' && itemizedAmount > 0 ? Math.round(itemizedAmount) : standardDeduction;
  const deductionModeUsed = deductionMode === 'itemized' && itemizedAmount > 0 ? 'itemized' : 'standard';

  // Qualified Overtime / Tips Deduction (capped at $12,500 Single / $25,000 MFJ; phases out $100 per $1k over $150k / $300k MAGI)
  const overtimeTipsCap = filingStatus === 'married_joint' ? OVERTIME_CAP_MFJ_2027 : OVERTIME_CAP_SINGLE_2027;
  const otPhaseoutStart = filingStatus === 'married_joint' ? 300000 : 150000;
  const rawOtClaim = Math.min(overtimeTipsInput, overtimeTipsCap, agi);
  let overtimeTipsAllowed = rawOtClaim;
  if (agi > otPhaseoutStart && rawOtClaim > 0) {
    const stepsOver = Math.ceil((agi - otPhaseoutStart) / 1000);
    overtimeTipsAllowed = Math.max(0, rawOtClaim - stepsOver * 100);
  }
  overtimeTipsAllowed = Math.round(overtimeTipsAllowed);

  // Taxable Income
  const taxableIncome = Math.max(0, Math.round(agi - deductionUsed - overtimeTipsAllowed));

  // Progressive 7-Bracket Tax Calculation
  const brackets = TAX_BRACKETS_2027[filingStatus];
  const bracketBreakdown: BracketSlice[] = [];
  let regularIncomeTax = 0;
  let marginalTaxRate = 10;

  for (const b of brackets) {
    const upper = b.max === null ? Infinity : b.max;
    const taxableInBracket = Math.max(0, Math.min(taxableIncome, upper) - b.min);
    const taxInBracket = taxableInBracket * b.rate;
    if (taxableInBracket > 0) {
      marginalTaxRate = Math.round(b.rate * 100);
    }
    bracketBreakdown.push({
      rate: Math.round(b.rate * 100),
      min: b.min,
      max: b.max,
      taxableInBracket: Math.round(taxableInBracket),
      taxInBracket: Math.round(taxInBracket),
    });
    regularIncomeTax += taxInBracket;
  }
  regularIncomeTax = Math.round(regularIncomeTax);

  const totalTaxBeforeCredits = regularIncomeTax + selfEmploymentTax;

  // Child Tax Credit ($2,200/child) + Other Dependent Credit ($500/dependent) with $200k/$400k phaseout
  const ctcPhaseoutThreshold = filingStatus === 'married_joint' ? 400000 : 200000;
  const maxCtcAndOdc = qualifyingChildren * CTC_PER_CHILD_2027 + otherDependents * ODC_PER_DEPENDENT_2027;
  let phaseoutReduction = 0;
  if (agi > ctcPhaseoutThreshold && maxCtcAndOdc > 0) {
    phaseoutReduction = Math.ceil((agi - ctcPhaseoutThreshold) / 1000) * 50;
  }
  const allowedTotalCtcOdc = Math.max(0, maxCtcAndOdc - phaseoutReduction);
  const allowedOdc = Math.min(otherDependents * ODC_PER_DEPENDENT_2027, allowedTotalCtcOdc);
  const allowedCtc = Math.max(0, allowedTotalCtcOdc - allowedOdc);

  // Apply non-refundable portion against regular income tax (non-refundable credits reduce income tax to $0)
  const odcNonRefundable = Math.min(regularIncomeTax, allowedOdc);
  const taxAfterOdc = Math.max(0, regularIncomeTax - odcNonRefundable);
  const ctcNonRefundable = Math.min(taxAfterOdc, allowedCtc);
  const remainingCtc = Math.max(0, allowedCtc - ctcNonRefundable);

  // Refundable Additional Child Tax Credit (ACTC): up to $1,700/child, 15% of earned income over $2,500
  const earnedIncomeForActc = Math.max(0, grossIncome - seDeduction);
  const actcEarnedCap = Math.max(0, Math.round((earnedIncomeForActc - 2500) * 0.15));
  const actcPerChildCap = qualifyingChildren * ACTC_MAX_REFUNDABLE_2027;
  const actcRefundable = Math.min(remainingCtc, actcPerChildCap, actcEarnedCap);

  // Earned Income Tax Credit (EITC)
  const eitcRefundable = calculateEitc(filingStatus, earnedIncomeForActc, agi, qualifyingChildren);

  const totalCredits = ctcNonRefundable + odcNonRefundable + actcRefundable + eitcRefundable;
  const netTaxLiability = Math.round(totalTaxBeforeCredits - totalCredits);
  const refundOrOwed = Math.round(federalWithheld - netTaxLiability);
  const isRefund = refundOrOwed >= 0;

  const effectiveTaxRate = grossIncome > 0 ? Number(((Math.max(0, netTaxLiability) / grossIncome) * 100).toFixed(1)) : 0;
  const isPathActHold = eitcRefundable > 0 || actcRefundable > 0;
  const estimatedDepositWindow = isPathActHold
    ? 'Mar 2 – Mar 9, 2027 (PATH Act Hold)'
    : '14–21 Days After IRS E-File Acceptance';

  const waterfall: WaterfallStep[] = [
    {
      label: 'Gross Income (W-2 / 1099)',
      amount: grossIncome,
      sign: '+',
      note: isSelfEmployed ? 'Schedule C net business income' : 'Box 1 wages, salary & tips',
      highlight: 'neutral',
    },
  ];

  if (preTaxDeduction > 0) {
    waterfall.push({
      label: 'Pre-Tax 401(k) / HSA',
      amount: preTaxDeduction,
      sign: '-',
      note: 'Reduces Adjusted Gross Income (AGI)',
      highlight: 'neutral',
    });
  }

  if (seDeduction > 0) {
    waterfall.push({
      label: '50% Self-Employment Tax Deduction',
      amount: seDeduction,
      sign: '-',
      note: 'Schedule 1 above-the-line adjustment',
      highlight: 'neutral',
    });
  }

  waterfall.push({
    label: deductionModeUsed === 'itemized' ? 'Itemized Deduction' : `2027 Standard Deduction (${FILING_STATUS_SHORT[filingStatus]})`,
    amount: deductionUsed,
    sign: '-',
    note: deductionModeUsed === 'itemized' ? 'Schedule A itemized deductions' : 'IRS inflation-adjusted 2026/2027 amount',
    highlight: 'neutral',
  });

  if (overtimeTipsAllowed > 0) {
    waterfall.push({
      label: 'Qualified Overtime / Tips Deduction',
      amount: overtimeTipsAllowed,
      sign: '-',
      note: `Capped at $${overtimeTipsCap.toLocaleString()} for ${FILING_STATUS_SHORT[filingStatus]}`,
      highlight: 'primary',
    });
  }

  waterfall.push({
    label: 'Taxable Income',
    amount: taxableIncome,
    sign: '=',
    note: `Top marginal bracket: ${marginalTaxRate}%`,
    highlight: 'neutral',
  });

  waterfall.push({
    label: isSelfEmployed ? 'Federal Income + SE Tax' : 'Federal Income Tax (7 Brackets)',
    amount: totalTaxBeforeCredits,
    sign: '-',
    note: isSelfEmployed
      ? `$${regularIncomeTax.toLocaleString()} income + $${selfEmploymentTax.toLocaleString()} SE tax`
      : 'Progressive IRS 10%–37% tax brackets',
    highlight: 'negative',
  });

  if (ctcNonRefundable + odcNonRefundable + actcRefundable > 0) {
    const totalChild = ctcNonRefundable + odcNonRefundable + actcRefundable;
    waterfall.push({
      label: 'Child & Dependent Tax Credits',
      amount: totalChild,
      sign: '+',
      note:
        actcRefundable > 0
          ? `Includes $${actcRefundable.toLocaleString()} refundable ACTC`
          : `$${CTC_PER_CHILD_2027.toLocaleString()}/child under 17 + $${ODC_PER_DEPENDENT_2027}/other`,
      highlight: 'positive',
    });
  }

  if (eitcRefundable > 0) {
    waterfall.push({
      label: 'Earned Income Tax Credit (EITC)',
      amount: eitcRefundable,
      sign: '+',
      note: 'Refundable credit (PATH Act applies)',
      highlight: 'positive',
    });
  }

  waterfall.push({
    label: 'Federal Tax Withheld (Box 2)',
    amount: federalWithheld,
    sign: '+',
    note: 'Total federal tax already paid via payroll / estimates',
    highlight: 'positive',
  });

  waterfall.push({
    label: isRefund ? 'Estimated 2027 Federal Refund' : 'Estimated 2027 Federal Tax Owed',
    amount: Math.abs(refundOrOwed),
    sign: '=',
    note: isRefund ? estimatedDepositWindow : 'Due April 15, 2027 (IRS Form 1040)',
    highlight: isRefund ? 'primary' : 'negative',
  });

  return {
    filingStatus,
    filingStatusLabel: FILING_STATUS_LABELS[filingStatus],
    grossIncome,
    preTaxDeduction,
    seDeduction,
    agi,
    standardDeduction,
    deductionUsed,
    deductionModeUsed,
    overtimeTipsAllowed,
    overtimeTipsCap,
    taxableIncome,
    bracketBreakdown,
    regularIncomeTax,
    selfEmploymentTax,
    totalTaxBeforeCredits,
    ctcNonRefundable,
    odcNonRefundable,
    actcRefundable,
    eitcRefundable,
    totalCredits,
    netTaxLiability,
    federalWithheld,
    refundOrOwed,
    isRefund,
    effectiveTaxRate,
    marginalTaxRate,
    isPathActHold,
    estimatedDepositWindow,
    waterfall,
  };
}

export interface LedgerPreset {
  id: string;
  label: string;
  sublabel: string;
  badge: string;
  input: TaxInput2027;
}

export const LEDGER_PRESETS: LedgerPreset[] = [
  {
    id: 'single-65k',
    label: 'Single $65k',
    sublabel: 'W-2 · Standard',
    badge: 'Popular',
    input: {
      filingStatus: 'single',
      grossIncome: 65000,
      federalWithheld: 7800,
      qualifyingChildren: 0,
      otherDependents: 0,
      overtimeTipsDeduction: 0,
      preTaxContributions: 3250,
      deductionMode: 'standard',
      itemizedAmount: 0,
      isSelfEmployed: false,
    },
  },
  {
    id: 'married-2kids',
    label: 'Married + 2 Kids',
    sublabel: '$110k · CTC $4,400',
    badge: 'CTC',
    input: {
      filingStatus: 'married_joint',
      grossIncome: 110000,
      federalWithheld: 9400,
      qualifyingChildren: 2,
      otherDependents: 0,
      overtimeTipsDeduction: 0,
      preTaxContributions: 5500,
      deductionMode: 'standard',
      itemizedAmount: 0,
      isSelfEmployed: false,
    },
  },
  {
    id: 'hoh-1kid',
    label: 'Head of Household',
    sublabel: '$52k · 1 Child',
    badge: 'HoH',
    input: {
      filingStatus: 'head_of_household',
      grossIncome: 52000,
      federalWithheld: 4100,
      qualifyingChildren: 1,
      otherDependents: 0,
      overtimeTipsDeduction: 0,
      preTaxContributions: 1500,
      deductionMode: 'standard',
      itemizedAmount: 0,
      isSelfEmployed: false,
    },
  },
  {
    id: 'with-overtime',
    label: 'With Overtime',
    sublabel: '$78k · $8,500 OT',
    badge: 'New 2027',
    input: {
      filingStatus: 'single',
      grossIncome: 78000,
      federalWithheld: 9600,
      qualifyingChildren: 0,
      otherDependents: 0,
      overtimeTipsDeduction: 8500,
      preTaxContributions: 3000,
      deductionMode: 'standard',
      itemizedAmount: 0,
      isSelfEmployed: false,
    },
  },
  {
    id: 'eitc-family',
    label: 'EITC + 2 Kids',
    sublabel: '$38k · PATH Act',
    badge: 'PATH',
    input: {
      filingStatus: 'head_of_household',
      grossIncome: 38000,
      federalWithheld: 1850,
      qualifyingChildren: 2,
      otherDependents: 0,
      overtimeTipsDeduction: 0,
      preTaxContributions: 0,
      deductionMode: 'standard',
      itemizedAmount: 0,
      isSelfEmployed: false,
    },
  },
  {
    id: '1099-solo',
    label: '1099 Self-Employed',
    sublabel: '$92k · Schedule SE',
    badge: '1099',
    input: {
      filingStatus: 'single',
      grossIncome: 92000,
      federalWithheld: 22000,
      qualifyingChildren: 0,
      otherDependents: 0,
      overtimeTipsDeduction: 0,
      preTaxContributions: 6000,
      deductionMode: 'standard',
      itemizedAmount: 0,
      isSelfEmployed: true,
    },
  },
];

export interface RefundScheduleRow {
  irsAcceptedWindow: string;
  directDepositEst: string;
  paperCheckEst: string;
  pathActNote: string;
  isPathWindow?: boolean;
}

// 2027 IRS Filing Season Refund Schedule (IRS opens late Jan 2027; Presidents' Day Feb 15, 2027)
export const IRS_REFUND_SCHEDULE_2027: RefundScheduleRow[] = [
  {
    irsAcceptedWindow: 'Jan 25 – Jan 31, 2027',
    directDepositEst: 'Feb 12 – Feb 19, 2027',
    paperCheckEst: 'Feb 19 – Feb 26, 2027',
    pathActNote: 'EITC/ACTC held until Mar 2, 2027',
    isPathWindow: true,
  },
  {
    irsAcceptedWindow: 'Feb 1 – Feb 7, 2027',
    directDepositEst: 'Feb 19 – Feb 26, 2027',
    paperCheckEst: 'Feb 26 – Mar 5, 2027',
    pathActNote: 'EITC/ACTC held until Mar 2, 2027',
    isPathWindow: true,
  },
  {
    irsAcceptedWindow: 'Feb 8 – Feb 14, 2027',
    directDepositEst: 'Feb 26 – Mar 5, 2027',
    paperCheckEst: 'Mar 5 – Mar 12, 2027',
    pathActNote: 'PATH Act lifts Feb 16; deposits ~Mar 2',
    isPathWindow: true,
  },
  {
    irsAcceptedWindow: 'Feb 15 – Feb 21, 2027',
    directDepositEst: 'Mar 5 – Mar 12, 2027',
    paperCheckEst: 'Mar 12 – Mar 19, 2027',
    pathActNote: 'Normal 14–21 day cycle resumes',
  },
  {
    irsAcceptedWindow: 'Feb 22 – Feb 28, 2027',
    directDepositEst: 'Mar 12 – Mar 19, 2027',
    paperCheckEst: 'Mar 19 – Mar 26, 2027',
    pathActNote: 'Normal 14–21 day cycle',
  },
  {
    irsAcceptedWindow: 'Mar 1 – Mar 7, 2027',
    directDepositEst: 'Mar 19 – Mar 26, 2027',
    paperCheckEst: 'Mar 26 – Apr 2, 2027',
    pathActNote: 'Normal 14–21 day cycle',
  },
  {
    irsAcceptedWindow: 'Mar 8 – Mar 14, 2027',
    directDepositEst: 'Mar 26 – Apr 2, 2027',
    paperCheckEst: 'Apr 2 – Apr 9, 2027',
    pathActNote: 'Normal 14–21 day cycle',
  },
  {
    irsAcceptedWindow: 'Mar 15 – Mar 21, 2027',
    directDepositEst: 'Apr 2 – Apr 9, 2027',
    paperCheckEst: 'Apr 9 – Apr 16, 2027',
    pathActNote: 'Normal 14–21 day cycle',
  },
  {
    irsAcceptedWindow: 'Mar 22 – Mar 28, 2027',
    directDepositEst: 'Apr 9 – Apr 16, 2027',
    paperCheckEst: 'Apr 16 – Apr 23, 2027',
    pathActNote: 'Peak filing season begins',
  },
  {
    irsAcceptedWindow: 'Mar 29 – Apr 4, 2027',
    directDepositEst: 'Apr 16 – Apr 23, 2027',
    paperCheckEst: 'Apr 23 – Apr 30, 2027',
    pathActNote: 'High IRS volume; e-file + DD fastest',
  },
  {
    irsAcceptedWindow: 'Apr 5 – Apr 11, 2027',
    directDepositEst: 'Apr 23 – Apr 30, 2027',
    paperCheckEst: 'Apr 30 – May 7, 2027',
    pathActNote: 'High IRS volume',
  },
  {
    irsAcceptedWindow: 'Apr 12 – Apr 15, 2027',
    directDepositEst: 'Apr 30 – May 7, 2027',
    paperCheckEst: 'May 7 – May 14, 2027',
    pathActNote: 'Tax Day deadline: April 15, 2027',
  },
];

export function formatUsd(n: number): string {
  const abs = Math.abs(Math.round(n));
  return `$${abs.toLocaleString('en-US')}`;
}
