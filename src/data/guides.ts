export interface GuideSection {
  heading: string;
  body: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface TaxGuide {
  slug: string;
  title: string;           // Strictly <= 57 chars
  h1: string;
  badge: string;
  readTime: string;
  updated: string;
  description: string;
  answerFirst: string;
  toolDeepLink: string;
  toolCtaLabel: string;
  sections: GuideSection[];
  whoShouldSkip: string[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
}

export const TAX_GUIDES: TaxGuide[] = [
  {
    slug: 'when-will-i-get-my-2027-tax-refund',
    title: 'When Will I Get My 2027 Tax Refund? IRS Dates',
    h1: 'When Will I Get My 2027 Tax Refund? Complete IRS Deposit Timeline',
    badge: 'IRS Schedule',
    readTime: '4 min read',
    updated: '2027 Filing Season',
    description:
      'Exact 2027 IRS tax refund dates: e-file + direct deposit clears in 14–21 days, while PATH Act EITC/ACTC returns deposit starting March 2, 2027.',
    answerFirst:
      'Nine out of ten e-filed 2027 federal tax returns with direct deposit clear within 14 to 21 calendar days of IRS acceptance. First-week filers (accepted Jan 25–31, 2027) see deposits starting Feb 12–19, 2027, unless claiming EITC or ACTC (held until March 2, 2027).',
    toolDeepLink: '/#calculator',
    toolCtaLabel: 'Estimate My 2027 Refund & Deposit Window →',
    sections: [
      {
        heading: 'How Fast the IRS Releases 2027 Refunds by Filing Method',
        body: [
          'The IRS processes returns in three distinct speed tiers based on how you submit Form 1040 and how you choose to receive funds. E-filing with direct deposit remains the only method that reliably clears under three weeks.',
          'Paper returns and paper checks face manual mailroom sorting and USPS transit delays. If you want your 2027 refund on the earliest possible date, verify your bank routing and account numbers before transmitting.',
        ],
        table: {
          headers: ['Filing & Payout Method', 'Typical 2027 Timeline', 'Where’s My Refund Update'],
          rows: [
            ['E-File + Direct Deposit (No PATH)', '14 – 21 days', 'Within 24 hours of IRS acceptance'],
            ['E-File + Direct Deposit (EITC / ACTC)', 'Starting Mar 2, 2027', 'Status updates Feb 20 – Feb 24, 2027'],
            ['E-File + Paper Check', '3 – 4 weeks', 'Within 24 hours of IRS acceptance'],
            ['Paper Mail + Direct Deposit', '6 – 8 weeks', '4 weeks after mailing'],
            ['Paper Mail + Paper Check', '8 – 10+ weeks', '4 weeks after mailing'],
          ],
        },
      },
      {
        heading: 'Using Where’s My Refund & IRS Transcripts (Code 846)',
        body: [
          'The official IRS "Where’s My Refund?" tracker updates once per day overnight — checking every hour will not reveal new progress. You need your Social Security Number, exact filing status, and the whole-dollar refund amount from Line 35a of Form 1040.',
          'Experienced filers also check their free IRS Account Transcript at irs.gov. Look for Transaction Code 846 ("Refund issued") at the bottom of the transcript — the date next to Code 846 is your exact ACH direct deposit release date, often appearing 2–3 days before Where’s My Refund updates.',
        ],
      },
      {
        heading: '5 Common Triggers That Delay a 2027 Tax Refund',
        body: [
          'Even clean e-filed returns can slip past 21 days if the IRS flags an identity or math mismatch. The five most frequent causes are: (1) claiming EITC or refundable ACTC before Feb 15, (2) a misspelled dependent name or SSN mismatch, (3) missing Form 1095-A for ACA Marketplace health insurance, (4) an incorrect IP PIN, or (5) a prior-year Treasury Offset for unpaid federal debt or child support.',
        ],
      },
    ],
    whoShouldSkip: [
      'Filers who amended a prior return using Form 1040-X — amended returns take 8 to 16 weeks and do not follow the standard 21-day chart.',
      'Taxpayers who have not yet received all W-2, 1099-INT, and 1099-NEC forms — filing early with missing forms guarantees a manual IRS hold.',
    ],
    faqs: [
      {
        q: 'What day does the IRS start accepting 2027 tax returns?',
        a: 'The IRS traditionally opens e-file acceptance during the last full week of January (projected Monday, January 25, 2027).',
      },
      {
        q: 'Do banks release IRS direct deposits early?',
        a: 'Yes. Many fintech and online banks post ACH deposits 1 to 5 days early once the IRS transmits the pre-note file, though the IRS officially advises waiting until the listed deposit date.',
      },
    ],
    relatedSlugs: ['path-act-refund-dates-2027', 'child-tax-credit-2027', 'w4-withholding-check-2027'],
  },
  {
    slug: 'path-act-refund-dates-2027',
    title: 'PATH Act Refund Dates 2027: EITC & ACTC Hold Guide',
    h1: 'PATH Act Refund Dates 2027: Exact EITC & ACTC Release Calendar',
    badge: 'PATH Act Law',
    readTime: '4 min read',
    updated: '2027 Filing Season',
    description:
      'Under the federal PATH Act, 2027 refunds claiming EITC or ACTC cannot be released before mid-February. See exact Feb/Mar 2027 deposit dates.',
    answerFirst:
      'Because Presidents’ Day falls on Monday, February 15, 2027, the IRS PATH Act hold lifts on Tuesday, February 16, 2027. Most early e-filers claiming EITC or the refundable Additional Child Tax Credit will see direct deposits land by Tuesday, March 2, 2027.',
    toolDeepLink: '/?preset=eitc-family#calculator',
    toolCtaLabel: 'Check If My 2027 Return Triggers PATH Act →',
    sections: [
      {
        heading: 'Who Is Subject to the 2027 PATH Act Hold?',
        body: [
          'The Protecting Americans from Tax Hikes (PATH) Act legally prohibits the IRS from issuing refunds before mid-February for any return claiming either the Earned Income Tax Credit (EITC) or the refundable Additional Child Tax Credit (ACTC).',
          'Importantly, the IRS holds your ENTIRE refund — not just the credit portion. However, if you only claim the non-refundable Child Tax Credit ($2,200 reducing your tax bill, with $0 ACTC and $0 EITC), the PATH Act hold does NOT apply to you.',
        ],
        table: {
          headers: ['2027 PATH Act Milestone', 'Projected Date', 'What Happens'],
          rows: [
            ['IRS E-File Opens', 'Jan 25, 2027', 'Early EITC/ACTC returns accepted & verified'],
            ['Federal Hold Ends', 'Feb 16, 2027', 'Hold lifts after Presidents’ Day weekend'],
            ['Where’s My Refund Update', 'Feb 20 – Feb 22, 2027', 'Personalized deposit dates appear on irs.gov'],
            ['First Wave Direct Deposits', 'Feb 24 – Mar 2, 2027', 'Funds post to checking accounts & debit cards'],
          ],
        },
      },
      {
        heading: 'How to Check Your Exact PATH Act Status',
        body: [
          'Check Line 27 (Earned Income Credit) and Line 28 (Additional Child Tax Credit) on your Form 1040. If either line has a dollar amount greater than $0, your return is automatically in the PATH Act queue.',
          'Our 2027 Tax Refund Calculator automatically detects both lines and displays a clear PATH Act badge right inside your ledger panel so you know before you file.',
        ],
      },
    ],
    whoShouldSkip: [
      'Filers whose Child Tax Credit is 100% non-refundable (Line 19 only, with $0 on Line 27 and Line 28) — your refund moves on the normal 14–21 day timeline.',
      'Taxpayers filing after February 20, 2027 — by late February the PATH Act freeze has already expired, so normal 21-day processing applies.',
    ],
    faqs: [
      {
        q: 'Can I call the IRS to release my PATH Act refund early?',
        a: 'No. The mid-February hold is mandated by federal statute (26 U.S.C. § 6402(m)); IRS phone agents cannot override it for any taxpayer.',
      },
      {
        q: 'Should I still file in January if the PATH Act holds my refund?',
        a: 'Yes. Filing in late January puts your return at the front of the processing queue so your identity verification finishes before February 16 and your ACH deposit fires in the very first March 2 wave.',
      },
    ],
    relatedSlugs: ['when-will-i-get-my-2027-tax-refund', 'child-tax-credit-2027', 'w4-withholding-check-2027'],
  },
  {
    slug: 'child-tax-credit-2027',
    title: 'Child Tax Credit 2027: $2,200 Credit & ACTC Rules',
    h1: 'Child Tax Credit 2027: $2,200 Amount, $1,700 ACTC & Phaseouts',
    badge: 'Family Credits',
    readTime: '5 min read',
    updated: '2027 Filing Season',
    description:
      'Complete 2027 Child Tax Credit guide: $2,200 per child under 17, $1,700 refundable ACTC formula, $500 Other Dependent Credit, and income phaseouts.',
    answerFirst:
      'For 2026 returns filed in Spring 2027, the Child Tax Credit provides up to $2,200 per qualifying child under age 17. Up to $1,700 per child is refundable through the Additional Child Tax Credit (ACTC), and full eligibility runs up to $200,000 MAGI ($400,000 Married Filing Jointly).',
    toolDeepLink: '/?preset=married-2kids#calculator',
    toolCtaLabel: 'Calculate My 2027 Refund With Dependents →',
    sections: [
      {
        heading: '2027 Child Tax Credit vs. ACTC vs. Other Dependent Credit',
        body: [
          'Taxpayers often confuse the headline $2,200 Child Tax Credit with the refundable portion. First, the credit reduces your regular federal income tax dollar-for-dollar down to $0. If any credit remains unused after your tax hits $0, the IRS calculates your refundable ACTC as 15% of earned income above $2,500, capped at $1,700 per child.',
          'Dependents who are 17 or older at the end of 2026 (including college students and elderly parents) do not qualify for the $2,200 CTC, but they still unlock the $500 non-refundable Credit for Other Dependents.',
        ],
        table: {
          headers: ['Credit Component', '2027 Max Amount', 'Refundable?', 'MAGI Phaseout Start'],
          rows: [
            ['Child Tax Credit (Under 17)', '$2,200 / child', 'Up to $1,700 (ACTC)', '$200k Single / $400k MFJ'],
            ['Additional CTC (ACTC)', '$1,700 / child', 'Yes (15% > $2,500)', '$200k Single / $400k MFJ'],
            ['Other Dependent Credit (17+)', '$500 / dependent', 'No (reduces tax to $0)', '$200k Single / $400k MFJ'],
          ],
        },
      },
      {
        heading: '7 IRS Qualification Rules for Every Child',
        body: [
          'To claim the $2,200 credit on your 2027 return, the child must: (1) be under age 17 on December 31, 2026, (2) be your son, daughter, stepchild, foster child, sibling, or descendant, (3) have lived with you for more than half of 2026, (4) not have provided more than half of their own support, (5) be claimed as a dependent on your return, (6) be a U.S. citizen, national, or resident alien, and (7) have a valid Social Security Number issued before the return due date.',
        ],
      },
    ],
    whoShouldSkip: [
      'High-income families with MAGI above $444,000 (MFJ with 1 child) — the $50-per-$1,000 phaseout eliminates the credit completely.',
      'Parents who had zero earned income in 2026 — ACTC requires at least $2,501 in earned income to generate a refundable payout.',
    ],
    faqs: [
      {
        q: 'What if my baby was born in December 2026?',
        a: 'A child born at any time during 2026 (even December 31 at 11:59 PM) counts as living with you for the full year and qualifies for the full $2,200 Child Tax Credit on your 2027 return once they have an SSN.',
      },
      {
        q: 'How does the $200,000 / $400,000 phaseout work?',
        a: 'Your total Child Tax Credit is reduced by $50 for each $1,000 (or fraction of $1,000) that your Modified Adjusted Gross Income exceeds $200,000 (Single/HoH) or $400,000 (Married Filing Jointly).',
      },
    ],
    relatedSlugs: ['path-act-refund-dates-2027', 'when-will-i-get-my-2027-tax-refund', 'standard-vs-itemized-2027'],
  },
  {
    slug: 'overtime-tax-deduction-2027',
    title: 'Overtime Tax Deduction 2027: Caps & Refund Math',
    h1: '2027 Qualified Overtime & Tips Tax Deduction: Caps, Phaseouts & Refund Impact',
    badge: 'New 2027 Rule',
    readTime: '4 min read',
    updated: '2027 Filing Season',
    description:
      'How the 2026/2027 qualified overtime and tips tax deduction works: $12,500 Single / $25,000 MFJ caps, MAGI phaseouts, and exact refund savings.',
    answerFirst:
      'Eligible W-2 workers filing in 2027 can deduct up to $12,500 (Single/HoH) or $25,000 (Married Filing Jointly) of qualified overtime compensation — on top of the standard deduction — saving $1,500 to $5,500+ in federal income tax.',
    toolDeepLink: '/?preset=with-overtime#calculator',
    toolCtaLabel: 'Run 2027 Overtime Refund Calculator →',
    sections: [
      {
        heading: 'How the Overtime & Tips Deduction Stacks With Standard Deduction',
        body: [
          'Unlike mortgage interest or charitable donations, you do NOT need to itemize on Schedule A to claim the qualified overtime or tips deduction. It is taken directly after your standard deduction ($16,100 Single / $32,200 MFJ), lowering your taxable income dollar-for-dollar.',
          'Because most payroll departments withhold federal tax on overtime hours at higher annualized rates, hourly nurses, technicians, utility workers, logistics drivers, and hospitality staff will see noticeably larger refunds when filing in Spring 2027.',
        ],
        table: {
          headers: ['Filing Status', 'Max Overtime Deduction', 'MAGI Phaseout Start', 'Value in 22% Bracket'],
          rows: [
            ['Single / Head of Household', '$12,500', '$150,000 MAGI', 'Up to $2,750 saved'],
            ['Married Filing Jointly', '$25,000', '$300,000 MAGI', 'Up to $5,500 saved'],
            ['Married Filing Separately', 'Ineligible / Restricted', 'Check IRS Form', 'File Jointly if eligible'],
          ],
        },
      },
      {
        heading: 'What Counts as Qualified Overtime Pay?',
        body: [
          'The deduction covers FLSA-mandated overtime premium pay (the extra 0.5× portion of time-and-a-half pay required under Section 7 of the Fair Labor Standards Act) that is separately reported by your employer on Form W-2 or a supplemental year-end statement.',
          'Note that FICA payroll taxes (6.2% Social Security and 1.45% Medicare) still apply to overtime earnings, and state income tax treatment depends on whether your state conforms to federal AGI/taxable income rules.',
        ],
      },
    ],
    whoShouldSkip: [
      'Salaried exempt employees who do not receive FLSA overtime pay.',
      'High-income taxpayers whose MAGI exceeds $275,000 (Single) or $550,000 (Married Joint), where the $100-per-$1,000 phaseout zeroes out the deduction.',
    ],
    faqs: [
      {
        q: 'Is overtime completely tax-free in 2027?',
        a: 'No — it is a federal income tax deduction capped at $12,500 (Single) or $25,000 (MFJ) for the qualified overtime premium. Social Security, Medicare, and applicable state taxes still apply.',
      },
      {
        q: 'Where do I find my qualified overtime amount on my W-2?',
        a: 'Employers report qualified overtime compensation on Form W-2 (Box 14 or designated IRS code) or an accompanying year-end payroll statement.',
      },
    ],
    relatedSlugs: ['w4-withholding-check-2027', 'standard-vs-itemized-2027', 'when-will-i-get-my-2027-tax-refund'],
  },
  {
    slug: 'w4-withholding-check-2027',
    title: 'W-4 Withholding Check 2027: Stop Owing the IRS',
    h1: '2027 W-4 Withholding Check: How to Dial In Your Refund (or Zero Balance)',
    badge: 'Paycheck Tuning',
    readTime: '4 min read',
    updated: '2027 Filing Season',
    description:
      'Use your 2027 tax refund result to fix Form W-4 Step 2, Step 3, and Step 4 so you stop giving the IRS an interest-free loan or getting hit with an April bill.',
    answerFirst:
      'If our calculator shows you owe more than $1,000 or get a refund over $3,000, adjust Form W-4 with your HR portal immediately: divide the gap by remaining paychecks and enter it on Step 4(c) (extra withholding) or Step 3 (dependent credits).',
    toolDeepLink: '/#calculator',
    toolCtaLabel: 'Test Your Current W-2 Withholding →',
    sections: [
      {
        heading: 'The 3 Most Common W-4 Mistakes That Wreck Tax Refunds',
        body: [
          'Since the IRS redesigned Form W-4 (removing personal allowances), three specific errors account for the vast majority of surprise tax bills: (1) working two jobs or having two working spouses without checking Step 2(c), (2) forgetting to update Step 3 when a child turns 17 (dropping the credit from $2,200 to $500), and (3) earning $5,000+ in untaxed 1099 side income or high-yield savings interest without adding Step 4(a) or Step 4(c).',
        ],
        table: {
          headers: ['Your 2027 Calculator Result', 'What It Means', 'Exact W-4 Fix'],
          rows: [
            ['Owe $1,000+ in April', 'Under-withheld (risk of IRS penalty)', 'Add (Owed ÷ Paychecks) to W-4 Step 4(c)'],
            ['Refund $0 – $600', 'Optimal paycheck accuracy', 'No change needed'],
            ['Refund $2,500+', 'Over-withheld ($200+/mo loan to IRS)', 'Verify Step 3 credits & remove extra 4(c)'],
          ],
        },
      },
      {
        heading: 'Safe Harbor Rule to Avoid IRS Underpayment Penalties',
        body: [
          'To avoid IRS estimated tax penalties in 2027, your withholding and quarterly payments must cover at least 90% of your current-year tax OR 100% of your prior-year total tax (110% if your prior-year AGI exceeded $150,000). Meeting either safe harbor eliminates underpayment penalties even if you owe a balance on April 15.',
        ],
      },
    ],
    whoShouldSkip: [
      'Workers who intentionally prefer a forced-savings tax refund in February — just confirm you are not paying credit card interest while waiting for your own money.',
    ],
    faqs: [
      {
        q: 'How often can I submit a new Form W-4 to my employer?',
        a: 'You can update Form W-4 as many times per year as you want through your payroll portal; changes usually take effect within 1 to 2 pay cycles.',
      },
      {
        q: 'What does Step 2(c) on Form W-4 do?',
        a: 'Checking Box 2(c) tells your payroll software to split the standard deduction and tax brackets in half so two jobs (or two working spouses) do not double-count the 0% and 10% brackets.',
      },
    ],
    relatedSlugs: ['overtime-tax-deduction-2027', 'standard-vs-itemized-2027', 'when-will-i-get-my-2027-tax-refund'],
  },
  {
    slug: 'standard-vs-itemized-2027',
    title: 'Standard vs. Itemized Deduction 2027: Breakeven',
    h1: 'Standard vs. Itemized Deduction 2027: Exact Breakeven Thresholds',
    badge: 'Deductions',
    readTime: '4 min read',
    updated: '2027 Filing Season',
    description:
      'Compare the 2027 IRS standard deduction ($16,100 Single / $32,200 MFJ) against Schedule A itemized deductions (mortgage interest, SALT, charity).',
    answerFirst:
      'Nearly 90% of US households win with the 2027 standard deduction ($16,100 Single, $24,150 Head of Household, $32,200 Married Joint). Only itemize on Schedule A if your combined mortgage interest, state/local taxes (SALT), and charitable gifts strictly beat your filing status threshold.',
    toolDeepLink: '/#calculator',
    toolCtaLabel: 'Compare Standard vs. Itemized in Calculator →',
    sections: [
      {
        heading: '2027 IRS Standard Deduction Breakeven Table',
        body: [
          'The IRS automatically gives every filer the higher of their standard deduction or itemized Schedule A total — you never lose by checking both. Toggle between "Standard" and "Itemized" in our Mercury Ledger calculator to see the exact dollar difference on your refund.',
        ],
        table: {
          headers: ['Filing Status', '2027 Standard Deduction', 'Extra Age 65+ / Blind Add-On'],
          rows: [
            ['Single', '$16,100', '+$2,050'],
            ['Married Filing Jointly', '$32,200', '+$1,650 per qualifying spouse'],
            ['Head of Household', '$24,150', '+$2,050'],
            ['Married Filing Separately', '$16,100', '+$1,650'],
          ],
        },
      },
      {
        heading: 'When Itemizing Beats the Standard Deduction in 2027',
        body: [
          'Itemizing typically pulls ahead for homeowners with newer 6%–7% mortgages (where first-year mortgage interest alone reaches $18,000–$30,000+), filers in high-tax states benefiting from expanded SALT caps, or households executing multi-year charitable "bunching" through a Donor-Advised Fund (DAF).',
          'Remember that above-the-line deductions — including Traditional 401(k), HSA contributions, student loan interest, and the 2027 qualified overtime deduction — still apply even when you take the standard deduction.',
        ],
      },
    ],
    whoShouldSkip: [
      'Renters with no mortgage interest and under $10,000 in charitable giving — the $16,100 / $32,200 standard deduction almost always wins without receipt tracking.',
    ],
    faqs: [
      {
        q: 'Can I take the standard deduction AND deduct my 401(k) and overtime?',
        a: 'Yes. Pre-tax 401(k)/HSA contributions reduce your W-2 Box 1 income before AGI, and the qualified overtime deduction stacks on top of the standard deduction.',
      },
      {
        q: 'If I am Married Filing Separately and my spouse itemizes, can I take the standard deduction?',
        a: 'No. Under IRS rules, if one spouse filing Married Filing Separately itemizes on Schedule A, the other spouse must also itemize (their standard deduction drops to $0).',
      },
    ],
    relatedSlugs: ['overtime-tax-deduction-2027', 'child-tax-credit-2027', 'w4-withholding-check-2027'],
  },
];

export function getGuideBySlug(slug: string): TaxGuide | undefined {
  return TAX_GUIDES.find((g) => g.slug === slug);
}
