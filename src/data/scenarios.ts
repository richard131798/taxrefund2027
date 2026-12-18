import type { TaxInput2027 } from '../lib/us-tax-2027';

export interface TaxScenario {
  slug: string;
  title: string;           // Strictly <= 57 chars
  h1: string;
  shortLabel: string;
  badge: string;
  description: string;
  quickAnswer: string;
  uniqueIntro: string;
  input: TaxInput2027;
  keyDrivers: string[];
  whoShouldSkip: string[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
}

export const TAX_SCENARIOS: TaxScenario[] = [
  {
    slug: 'with-dependents',
    title: '2027 Tax Refund Calculator With Dependents & CTC',
    h1: '2027 Tax Refund Estimate With Dependents & Child Tax Credit',
    shortLabel: 'With Dependents',
    badge: 'CTC $2,200',
    description:
      'Calculate your 2027 IRS tax refund with dependents using the $2,200 Child Tax Credit, $1,700 refundable ACTC, and $500 Other Dependent Credit.',
    quickAnswer:
      'For the 2027 filing season (2026 tax year), each qualifying child under age 17 generates up to $2,200 in Child Tax Credit ($1,700 refundable via ACTC), and each older dependent adds $500.',
    uniqueIntro:
      'Claiming dependents is the single largest lever on a 2027 federal tax refund. Below is a verified baseline for a Married Filing Jointly household earning $95,000 with two qualifying children under 17 and one college-age dependent, showing exactly how the $32,200 standard deduction and $4,900 in combined dependent credits wipe out most federal tax liability.',
    input: {
      filingStatus: 'married_joint',
      grossIncome: 95000,
      federalWithheld: 7200,
      qualifyingChildren: 2,
      otherDependents: 1,
      overtimeTipsDeduction: 0,
      preTaxContributions: 4000,
      deductionMode: 'standard',
      itemizedAmount: 0,
      isSelfEmployed: false,
    },
    keyDrivers: [
      'Two children under age 17 unlock $4,400 in Child Tax Credit ($2,200 each), reducing tax dollar-for-dollar.',
      'One qualifying older dependent (such as a 19-year-old student or parent) adds the $500 Credit for Other Dependents.',
      'If your regular tax drops to $0 before using the full credit, up to $1,700 per child remains refundable via the Additional Child Tax Credit (ACTC) — which triggers the IRS PATH Act hold until early March 2027.',
    ],
    whoShouldSkip: [
      'Households with MAGI above $400,000 (Married Joint) or $200,000 (Single/HoH), where the Child Tax Credit phases out by $50 per $1,000 over the threshold.',
      'Parents splitting custody where the other parent holds signed IRS Form 8332 claiming the child for 2026.',
      'Filers whose child turned 17 on or before December 31, 2026 — they qualify for the $500 Other Dependent Credit instead of the $2,200 CTC.',
    ],
    faqs: [
      {
        q: 'How much is the Child Tax Credit for 2027 tax refunds?',
        a: 'For 2026 returns filed in Spring 2027, the Child Tax Credit is up to $2,200 per qualifying child under age 17 with a valid Social Security Number, with up to $1,700 refundable as the Additional Child Tax Credit (ACTC).',
      },
      {
        q: 'Does claiming dependents delay my 2027 IRS refund?',
        a: 'Only if you receive the refundable Additional Child Tax Credit (ACTC) or Earned Income Tax Credit (EITC). Under the PATH Act, those refunds cannot be released before mid-February 2027, with most direct deposits landing around March 2, 2027.',
      },
    ],
    relatedSlugs: ['head-of-household', 'eitc-2027', '100k-married'],
  },
  {
    slug: 'with-overtime',
    title: '2027 Tax Refund Calculator With Overtime Deduction',
    h1: '2027 Tax Refund Estimate With Qualified Overtime Deduction',
    shortLabel: 'With Overtime',
    badge: 'New 2027 Rule',
    description:
      'Estimate how the 2026/2027 qualified overtime and tips deduction (up to $12,500 Single / $25,000 MFJ) boosts your 2027 IRS federal tax refund.',
    quickAnswer:
      'Hourly W-2 workers filing in 2027 can deduct up to $12,500 (Single) or $25,000 (Married Joint) of qualified overtime compensation even when taking the standard deduction — saving $1,500 to $5,500+ in federal tax.',
    uniqueIntro:
      'Payroll systems still withhold federal income tax on every overtime hour as if you earned that spike all year. When you file your 2026 return in Spring 2027, claiming the qualified overtime deduction pulls those over-withheld dollars straight back into your refund. Here is a full breakdown for a Single W-2 worker earning $78,000 with $8,500 in qualified overtime.',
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
    keyDrivers: [
      'Stacks directly on top of the $16,100 Single ($32,200 MFJ) standard deduction — no Schedule A itemizing required.',
      'At the 22% marginal bracket, an $8,500 overtime deduction cuts federal income tax by $1,870 on the spot.',
      'Phases out by $100 per $1,000 of MAGI above $150,000 (Single) or $300,000 (Married Filing Jointly).',
    ],
    whoShouldSkip: [
      'Salaried exempt employees who do not receive FLSA-qualified overtime pay reported on their W-2.',
      'High earners with MAGI above $275,000 (Single) or $550,000 (MFJ), where the deduction phases out completely.',
      'Workers expecting FICA (Social Security & Medicare) to be refunded — the deduction lowers federal income tax only, not 7.65% payroll tax.',
    ],
    faqs: [
      {
        q: 'Do I have to itemize to claim the 2027 overtime tax deduction?',
        a: 'No. The qualified overtime compensation deduction is available to standard-deduction filers on top of the $16,100 Single or $32,200 Married Joint standard deduction.',
      },
      {
        q: 'Does the overtime deduction apply to my entire overtime paycheck or just the half-time premium?',
        a: 'Under IRS guidance for FLSA-qualified overtime, the deductible portion is the qualified overtime premium (the "half" in time-and-a-half) reported by your employer on Form W-2.',
      },
    ],
    relatedSlugs: ['75k-single', '50k-single', '100k-single'],
  },
  {
    slug: '50k-single',
    title: '$50,000 Salary Tax Refund Calculator 2027 (Single)',
    h1: '2027 Tax Refund Estimate on a $50,000 Single Salary',
    shortLabel: '$50k Single',
    badge: '12% Bracket',
    description:
      'See exact 2027 federal tax, effective rate, and estimated IRS refund for a Single W-2 earner making $50,000 with standard deduction.',
    quickAnswer:
      'A Single filer making $50,000 in 2026 (filed in 2027) with $2,000 in 401(k) contributions and the $16,100 standard deduction has $31,900 in taxable income, $3,580 in total federal tax (7.2% effective rate), and stays safely inside the 12% bracket.',
    uniqueIntro:
      'At $50,000 gross income, every dollar above the $16,100 standard deduction lands in the 10% or 12% IRS bracket — never touching the 22% jump. If your employer withheld $4,400 in Box 2 across 26 paychecks, you are positioned for a steady refund without triggering PATH Act holds.',
    input: {
      filingStatus: 'single',
      grossIncome: 50000,
      federalWithheld: 4400,
      qualifyingChildren: 0,
      otherDependents: 0,
      overtimeTipsDeduction: 0,
      preTaxContributions: 2000,
      deductionMode: 'standard',
      itemizedAmount: 0,
      isSelfEmployed: false,
    },
    keyDrivers: [
      'The $16,100 standard deduction shields 32.2% of a $50,000 salary from federal income tax immediately.',
      'Only $12,400 is taxed at 10% ($1,240) and the remaining $19,500 is taxed at 12% ($2,340).',
      'Without EITC or ACTC, e-filed direct deposit returns typically clear in 14–21 days after IRS acceptance.',
    ],
    whoShouldSkip: [
      'Single filers with significant 1099 side income (Uber, DoorDash, freelancing) who owe 15.3% self-employment tax.',
      'Taxpayers who worked two part-time jobs simultaneously without checking Step 2 on Form W-4 — dual jobs often under-withhold.',
    ],
    faqs: [
      {
        q: 'What tax bracket is $50,000 Single in 2027?',
        a: 'After the $16,100 standard deduction, your taxable income is $33,900 or less, placing your top marginal rate at 12% (which runs up to $50,400 in taxable income).',
      },
      {
        q: 'How much federal tax is taken out of a $50,000 salary?',
        a: 'With standard W-4 settings, total federal income tax is roughly $3,580 to $3,820 for the year, or about 7.2% to 7.6% effective federal income tax rate.',
      },
    ],
    relatedSlugs: ['75k-single', 'with-overtime', 'eitc-2027'],
  },
  {
    slug: '75k-single',
    title: '$75,000 Salary Tax Refund Calculator 2027 (Single)',
    h1: '2027 Tax Refund Estimate on a $75,000 Single Salary',
    shortLabel: '$75k Single',
    badge: '22% Bracket',
    description:
      'Exact 2027 IRS federal tax breakdown for a $75,000 Single filer: taxable income, 22% marginal slice, effective rate, and estimated refund.',
    quickAnswer:
      'At $75,000 gross (Single, $4,500 pre-tax 401(k)/HSA), taxable income is $54,400 — meaning only the top $4,000 is taxed at 22%, keeping your effective federal tax rate around 9.0%.',
    uniqueIntro:
      'Many $75,000 earners assume crossing into the 22% IRS bracket taxes their entire paycheck at 22%. In reality, after the $16,100 standard deduction and typical 401(k)/HSA deferrals, more than 92% of your taxable dollars stay in the 10% and 12% tiers. Adding $4,000 to a traditional 401(k) or HSA drops you cleanly out of the 22% bracket.',
    input: {
      filingStatus: 'single',
      grossIncome: 75000,
      federalWithheld: 8100,
      qualifyingChildren: 0,
      otherDependents: 0,
      overtimeTipsDeduction: 0,
      preTaxContributions: 4500,
      deductionMode: 'standard',
      itemizedAmount: 0,
      isSelfEmployed: false,
    },
    keyDrivers: [
      'Only taxable income above $50,400 hits the 22% marginal bracket — the first $50,400 is taxed at 10% and 12%.',
      'Every $1,000 contributed to pre-tax 401(k) or HSA saves $220 in federal tax while inside the 22% slice.',
      'Supplemental bonuses withheld at the flat 22% IRS rate generally match your marginal rate at $75,000.',
    ],
    whoShouldSkip: [
      'Filers with large short-term capital gains or RSU vests that push AGI above $100,000.',
      'Homeowners paying $18,000+ in mortgage interest plus state/local taxes (SALT), who may benefit from toggling Itemized Deduction.',
    ],
    faqs: [
      {
        q: 'How much of a $75,000 salary is taxed at 22% in 2027?',
        a: 'With the $16,100 standard deduction and zero 401(k) contributions, taxable income is $58,900 — so only $8,500 (the amount above $50,400) is taxed at 22%.',
      },
      {
        q: 'What is a typical tax refund on a $75,000 salary?',
        a: 'If your W-2 Box 2 shows $8,000–$8,500 withheld and you contribute to a 401(k) or HSA, refunds typically land between $1,100 and $1,900.',
      },
    ],
    relatedSlugs: ['50k-single', '100k-single', 'with-overtime'],
  },
  {
    slug: '100k-single',
    title: '$100,000 Salary Tax Refund Calculator 2027 (Single)',
    h1: '2027 Tax Refund Estimate on a $100,000 Single Salary',
    shortLabel: '$100k Single',
    badge: '22% Top Rate',
    description:
      'Calculate 2027 federal income tax, effective rate, and IRS refund on a $100,000 Single salary with 401(k)/HSA deductions.',
    quickAnswer:
      'A Single filer earning $100,000 with $8,000 in 401(k)/HSA contributions and the $16,100 standard deduction owes roughly $11,410 in federal income tax — an 11.4% effective rate, staying entirely below the 24% bracket.',
    uniqueIntro:
      'Crossing six figures does not automatically push a Single filer into the 24% IRS tax bracket. Because the 2027 standard deduction ($16,100) and pre-tax retirement contributions come off the top, a $100,000 earner stays well under the $105,700 taxable income cutoff for the 24% tier.',
    input: {
      filingStatus: 'single',
      grossIncome: 100000,
      federalWithheld: 12900,
      qualifyingChildren: 0,
      otherDependents: 0,
      overtimeTipsDeduction: 0,
      preTaxContributions: 8000,
      deductionMode: 'standard',
      itemizedAmount: 0,
      isSelfEmployed: false,
    },
    keyDrivers: [
      'Taxable income of $75,900 keeps you nearly $30,000 below the 24% bracket threshold ($105,700).',
      'Maximizing a 401(k) or HSA saves $0.22 on every deferred dollar at this income level.',
      'Watch out for interest/dividend 1099-INT and 1099-DIV forms — high-yield savings interest has no automatic withholding.',
    ],
    whoShouldSkip: [
      'Tech or finance employees with $25,000+ in RSU vests, where 22% statutory withholding may under-withhold if total income crosses into 24% or 32%.',
      'High-SALT-state homeowners whose mortgage interest + property tax exceeds $16,100.',
    ],
    faqs: [
      {
        q: 'Do I enter the 24% tax bracket at $100,000 Single in 2027?',
        a: 'No. The 24% bracket begins at $105,700 of taxable income, which corresponds to $121,800 of gross income after taking the $16,100 standard deduction.',
      },
      {
        q: 'How much federal tax do you pay on $100k Single?',
        a: 'With no pre-tax deductions, federal tax is $13,170 (13.2% effective). With $8,000 in 401(k)/HSA contributions, it drops to $11,410 (11.4% effective).',
      },
    ],
    relatedSlugs: ['75k-single', '100k-married', '1099-self-employed'],
  },
  {
    slug: '100k-married',
    title: '$100,000 Married Filing Jointly Tax Refund 2027',
    h1: '2027 Tax Refund Estimate for $100,000 Married Filing Jointly',
    shortLabel: '$100k Married',
    badge: '12% Bracket',
    description:
      'Estimate your 2027 IRS refund for a $100,000 Married Filing Jointly household with the $32,200 standard deduction and optional Child Tax Credit.',
    quickAnswer:
      'A Married Filing Jointly couple earning $100,000 combined with $5,000 in pre-tax 401(k) contributions and 1 child under 17 pays only $4,836 in net federal tax (4.8% effective rate) — staying entirely inside the 12% bracket.',
    uniqueIntro:
      'The 2027 Married Filing Jointly standard deduction rises to $32,200, and the 12% bracket stretches all the way to $100,800 in taxable income ($133,000 gross before 401(k)). For a dual-income household earning $100,000 with one child, federal tax liability is dramatically lower than most couples expect.',
    input: {
      filingStatus: 'married_joint',
      grossIncome: 100000,
      federalWithheld: 7400,
      qualifyingChildren: 1,
      otherDependents: 0,
      overtimeTipsDeduction: 0,
      preTaxContributions: 5000,
      deductionMode: 'standard',
      itemizedAmount: 0,
      isSelfEmployed: false,
    },
    keyDrivers: [
      'The $32,200 MFJ standard deduction removes nearly one-third of combined household income before tax math begins.',
      'Taxable income of $62,800 stays $38,000 below the 22% bracket cliff ($100,800).',
      'One qualifying child under 17 cuts the remaining $7,036 tax bill down to $4,836 via the $2,200 CTC.',
    ],
    whoShouldSkip: [
      'Dual-earner couples who both selected "Married Filing Jointly" on Form W-4 without checking Box 2(c) — employers often under-withhold when both spouses work.',
      'Couples with student loan income-driven repayment plans who intentionally file Married Filing Separately.',
    ],
    faqs: [
      {
        q: 'What is the 2027 standard deduction for Married Filing Jointly?',
        a: 'The 2026 tax year (filed in 2027) standard deduction for Married Filing Jointly is $32,200, double the $16,100 Single standard deduction.',
      },
      {
        q: 'Why do married couples with two incomes sometimes owe taxes?',
        a: 'If both spouses mark Married Filing Jointly on their W-4 without checking the Two Jobs box (Step 2c), each employer applies the full $32,200 standard deduction independently, causing under-withholding.',
      },
    ],
    relatedSlugs: ['150k-married', 'with-dependents', 'head-of-household'],
  },
  {
    slug: '150k-married',
    title: '$150,000 Married Filing Jointly Tax Refund 2027',
    h1: '2027 Tax Refund Estimate for $150,000 Married Filing Jointly',
    shortLabel: '$150k Married',
    badge: '22% Marginal',
    description:
      'Exact 2027 IRS federal tax ledger for a $150,000 Married Filing Jointly household with 2 children, 401(k) deferrals, and Child Tax Credit.',
    quickAnswer:
      'A Married Filing Jointly family earning $150,000 with $10,000 in 401(k) contributions and 2 children under 17 has $107,800 in taxable income, $8,740 in net federal tax (5.8% effective rate), and qualifies for the full $4,400 Child Tax Credit.',
    uniqueIntro:
      'At $150,000 combined income, a married couple sits just above the 12%-to-22% border ($100,800 taxable income). Because the Child Tax Credit phaseout does not begin until $400,000 MAGI for joint filers, families at $150,000 capture 100% of the $2,200-per-child credit.',
    input: {
      filingStatus: 'married_joint',
      grossIncome: 150000,
      federalWithheld: 11800,
      qualifyingChildren: 2,
      otherDependents: 0,
      overtimeTipsDeduction: 0,
      preTaxContributions: 10000,
      deductionMode: 'standard',
      itemizedAmount: 0,
      isSelfEmployed: false,
    },
    keyDrivers: [
      'Only $7,000 of taxable income crosses into the 22% bracket — increasing 401(k) deferrals by $7,000 drops the entire household back into the 12% top bracket.',
      'Full $4,400 Child Tax Credit ($2,200 × 2) applies with zero phaseout below $400,000 MAGI.',
      'Also remains well under the $300,000 MFJ MAGI phaseout for the qualified overtime/tips deduction.',
    ],
    whoShouldSkip: [
      'Households with $35,000+ in itemized deductions (high mortgage interest + property taxes + charitable gifts), who should switch the ledger toggle to Itemized.',
      'Couples with significant net investment income or capital gains taxed at preferential 15% long-term rates.',
    ],
    faqs: [
      {
        q: 'What tax bracket is $150,000 Married Filing Jointly in 2027?',
        a: 'After the $32,200 standard deduction, taxable income is $117,800 (or less with 401(k) contributions), placing your top marginal bracket at 22% on the dollars above $100,800.',
      },
      {
        q: 'Do you still get the Child Tax Credit at $150,000 married?',
        a: 'Yes, 100% of it. For Married Filing Jointly returns, the Child Tax Credit does not begin phasing out until $400,000 of Modified Adjusted Gross Income.',
      },
    ],
    relatedSlugs: ['100k-married', 'with-dependents', '100k-single'],
  },
  {
    slug: 'head-of-household',
    title: 'Head of Household Tax Refund Calculator 2027',
    h1: '2027 Head of Household Tax Refund Estimate & Standard Deduction',
    shortLabel: 'Head of Household',
    badge: '$24,150 Std Ded',
    description:
      'Calculate your 2027 Head of Household IRS tax refund with the $24,150 standard deduction, wider 10%/12% brackets, and $2,200 Child Tax Credit.',
    quickAnswer:
      'Filing Head of Household in 2027 gives unmarried parents a $24,150 standard deduction ($8,050 larger than Single) plus wider 10% ($17,700) and 12% ($67,450) brackets — cutting federal tax by $1,200 to $2,400+.',
    uniqueIntro:
      'Unmarried parents who pay more than half the cost of keeping up a home for a qualifying child unlock one of the biggest structural advantages in the IRS tax code. Compared to filing Single on a $58,000 income with one child, Head of Household immediately shields an extra $8,050 and lowers your tax bill before credits even apply.',
    input: {
      filingStatus: 'head_of_household',
      grossIncome: 58000,
      federalWithheld: 4500,
      qualifyingChildren: 1,
      otherDependents: 0,
      overtimeTipsDeduction: 0,
      preTaxContributions: 2000,
      deductionMode: 'standard',
      itemizedAmount: 0,
      isSelfEmployed: false,
    },
    keyDrivers: [
      '$24,150 standard deduction is $8,050 higher than Single ($16,100), saving $966–$1,771 immediately.',
      'The 10% bracket covers $17,700 (vs. $12,400 Single) and the 12% bracket stretches to $67,450 (vs. $50,400 Single).',
      'Stacks directly with the $2,200 Child Tax Credit and, if income is under $51,593 (1 child), the Earned Income Tax Credit.',
    ],
    whoShouldSkip: [
      'Unmarried taxpayers supporting only a girlfriend/boyfriend or non-relative — Head of Household requires a qualifying child or qualifying relative.',
      'Married individuals living with their spouse during the last six months of 2026 (IRS requires "considered unmarried" status).',
    ],
    faqs: [
      {
        q: 'What is the 2027 Head of Household standard deduction?',
        a: 'For Tax Year 2026 (filed in Spring 2027), the Head of Household standard deduction is $24,150, compared to $16,100 for Single filers.',
      },
      {
        q: 'How much bigger is a Head of Household refund than Single?',
        a: 'On a $50,000 to $80,000 salary, switching from Single to Head of Household typically increases your refund (or reduces tax owed) by $1,200 to $2,300.',
      },
    ],
    relatedSlugs: ['with-dependents', 'eitc-2027', '50k-single'],
  },
  {
    slug: '1099-self-employed',
    title: '1099 Self-Employed Tax Refund Calculator 2027',
    h1: '2027 1099 Self-Employed Tax & Estimated Refund Calculator',
    shortLabel: '1099 Self-Employed',
    badge: 'Schedule SE',
    description:
      'Calculate 2027 federal income tax plus 15.3% Schedule SE self-employment tax, 50% SE deduction, and quarterly estimated tax refund/balance.',
    quickAnswer:
      'Self-employed 1099 earners pay both federal income tax and 15.3% Schedule SE tax (on 92.35% of net profit), offset by the automatic 50% SE tax deduction above the line. Compare your 4 quarterly 1040-ES payments against total liability below.',
    uniqueIntro:
      'Freelancers, consultants, and gig workers do not have an employer withholding W-2 Box 2 taxes. Instead, your 2027 refund or balance due depends on how much you paid via quarterly IRS Form 1040-ES estimates versus your combined income tax + Schedule SE liability. This ledger includes the exact 92.35% SE base and 50% SE deduction.',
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
    keyDrivers: [
      'Schedule SE applies 12.4% Social Security (up to the $184,500 wage base) + 2.9% Medicare on 92.35% of net Schedule C profit.',
      'You automatically deduct 50% of your Schedule SE tax before calculating Adjusted Gross Income (AGI).',
      'Solo 401(k), SEP IRA, and HSA contributions reduce your federal income tax bracket dollar-for-dollar.',
    ],
    whoShouldSkip: [
      'S-Corp owners paying themselves a W-2 salary plus K-1 distributions — use W-2 mode for salary and consult a CPA for QBI/K-1.',
      'Filers who have not yet subtracted Schedule C business expenses (software, mileage, home office) — enter NET profit after expenses, not gross 1099-NEC receipts.',
    ],
    faqs: [
      {
        q: 'How is self-employment tax calculated for 2027 returns?',
        a: 'Multiply your net Schedule C profit by 92.35%, then apply 15.3% (12.4% Social Security up to $184,500 + 2.9% Medicare). Half of that SE tax is deductible from your Adjusted Gross Income.',
      },
      {
        q: 'Can 1099 workers get a tax refund in 2027?',
        a: 'Yes — if your quarterly Form 1040-ES estimated payments, W-2 withholding from a day job, or refundable credits (ACTC/EITC) exceed your combined income and self-employment tax.',
      },
    ],
    relatedSlugs: ['100k-single', '75k-single', 'with-overtime'],
  },
  {
    slug: 'eitc-2027',
    title: '2027 EITC Tax Refund Calculator & PATH Act Dates',
    h1: '2027 Earned Income Tax Credit (EITC) Refund Estimator',
    shortLabel: 'EITC 2027',
    badge: 'Up to $8,231',
    description:
      'Check 2027 EITC income limits, maximum credits ($664 to $8,231), combined ACTC refund math, and exact PATH Act mid-February hold dates.',
    quickAnswer:
      'For 2026 returns filed in 2027, the refundable Earned Income Tax Credit reaches $664 (0 kids), $4,427 (1 kid), $7,316 (2 kids), and $8,231 (3+ kids). Refunds claiming EITC are held under the PATH Act until March 2, 2027.',
    uniqueIntro:
      'The Earned Income Tax Credit is fully refundable — meaning even if your regular federal income tax is $0, the IRS sends you the full credit plus your W-2 Box 2 withholding and refundable ACTC. Below is a verified 2027 Head of Household example earning $38,000 with two qualifying children.',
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
    keyDrivers: [
      '2027 EITC maximums: $664 (0 children), $4,427 (1 child), $7,316 (2 children), and $8,231 (3+ children).',
      'Stacks directly on top of the refundable Additional Child Tax Credit (up to $1,700 per qualifying child).',
      'PATH Act Law: IRS cannot release EITC or ACTC refunds before mid-February; expect direct deposit between March 2 and March 9, 2027.',
    ],
    whoShouldSkip: [
      'Married Filing Separately taxpayers — MFS filers are generally ineligible for EITC.',
      'Filers with investment income exceeding the IRS annual limit (~$12,200) or AGI above the EITC phase-out ceiling ($51,593–$70,114 depending on status and children).',
    ],
    faqs: [
      {
        q: 'When will EITC refunds hit bank accounts in 2027?',
        a: 'Under the federal PATH Act, the IRS lifts the hold after February 15, 2027. Most early e-filers with direct deposit receive funds starting Tuesday, March 2, 2027.',
      },
      {
        q: 'Can I get both EITC and the Child Tax Credit in 2027?',
        a: 'Yes. Qualifying families can claim both the Earned Income Tax Credit (up to $8,231) and the Child Tax Credit / ACTC (up to $2,200 total, $1,700 refundable per child) on the same Form 1040.',
      },
    ],
    relatedSlugs: ['with-dependents', 'head-of-household', '50k-single'],
  },
];

export function getScenarioBySlug(slug: string): TaxScenario | undefined {
  return TAX_SCENARIOS.find((s) => s.slug === slug);
}
