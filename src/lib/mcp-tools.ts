import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import { calculateUsTaxRefund2027, type FilingStatus } from './us-tax-2027';

/**
 * Per-site read-only MCP tools exposed via:
 *   - POST /mcp (Streamable HTTP JSON-RPC 2.0)
 *   - GET  /mcp/server-card (SEP-2127 Server Card)
 *   - GET  /.well-known/ai-catalog.json (ARD 1.0)
 *   - Browser WebMCP (document.modelContext / navigator.modelContext)
 */
export const SITE_MCP_QUERIES: string[] = [
  `Estimate my 2027 US federal tax refund with dependents and overtime using ${SITE.name}`,
  `Check 2027 IRS standard deduction, 7-bracket tax rates, and PATH Act refund dates`,
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'estimate_us_tax_refund_2027',
    description:
      'Calculate an exact 2027 US Federal Tax Refund or Tax Owed estimate (Tax Year 2026 return filed in 2027) using IRS 7-bracket progressive rates, $2,200 Child Tax Credit ($1,700 refundable ACTC), $500 Other Dependent Credit, Qualified Overtime/Tips deduction, EITC, pre-tax 401(k)/HSA contributions, and PATH Act hold detection.',
    inputSchema: {
      type: 'object',
      properties: {
        filingStatus: {
          type: 'string',
          enum: ['single', 'married_joint', 'head_of_household', 'married_separate'],
          description: 'IRS filing status (default: single)',
        },
        grossIncome: {
          type: 'number',
          description: 'Annual W-2 gross income or 1099 net business income in USD (0 to 2000000)',
        },
        federalWithheld: {
          type: 'number',
          description: 'Federal income tax withheld from W-2 Box 2 or estimated payments in USD',
        },
        qualifyingChildren: {
          type: 'number',
          description: 'Number of qualifying children under age 17 (0 to 10)',
        },
        otherDependents: {
          type: 'number',
          description: 'Number of other qualifying dependents ($500 ODC each, 0 to 10)',
        },
        overtimeTipsDeduction: {
          type: 'number',
          description: 'Qualified overtime or tips compensation deduction in USD (capped at $12,500 Single / $25,000 MFJ)',
        },
        preTaxContributions: {
          type: 'number',
          description: 'Pre-tax 401(k), 403(b), Traditional IRA, or HSA contributions in USD',
        },
        deductionMode: {
          type: 'string',
          enum: ['standard', 'itemized'],
          description: 'Whether to use 2027 IRS standard deduction or itemized deductions',
        },
        itemizedAmount: {
          type: 'number',
          description: 'Itemized deduction total in USD when deductionMode is itemized',
        },
        isSelfEmployed: {
          type: 'boolean',
          description: 'Set true for 1099 self-employed taxpayers to include Schedule SE self-employment tax',
        },
      },
      required: ['grossIncome', 'federalWithheld'],
    },
    handler: async (args: Record<string, unknown>) => {
      const result = calculateUsTaxRefund2027({
        filingStatus: (args.filingStatus as FilingStatus) || 'single',
        grossIncome: Number(args.grossIncome ?? 65000),
        federalWithheld: Number(args.federalWithheld ?? 7800),
        qualifyingChildren: Number(args.qualifyingChildren ?? 0),
        otherDependents: Number(args.otherDependents ?? 0),
        overtimeTipsDeduction: Number(args.overtimeTipsDeduction ?? 0),
        preTaxContributions: Number(args.preTaxContributions ?? 0),
        deductionMode: args.deductionMode === 'itemized' ? 'itemized' : 'standard',
        itemizedAmount: Number(args.itemizedAmount ?? 0),
        isSelfEmployed: Boolean(args.isSelfEmployed),
      });
      return {
        taxYear: '2026 (filed in Spring 2027)',
        source: 'https://www.irs.gov/',
        calculatorUrl: `${SITE.url}/`,
        filingStatus: result.filingStatusLabel,
        grossIncome: result.grossIncome,
        agi: result.agi,
        deductionUsed: result.deductionUsed,
        deductionMode: result.deductionModeUsed,
        overtimeTipsAllowed: result.overtimeTipsAllowed,
        taxableIncome: result.taxableIncome,
        regularIncomeTax: result.regularIncomeTax,
        selfEmploymentTax: result.selfEmploymentTax,
        childTaxCreditNonRefundable: result.ctcNonRefundable,
        otherDependentCredit: result.odcNonRefundable,
        additionalChildTaxCreditRefundable: result.actcRefundable,
        eitcRefundable: result.eitcRefundable,
        netTaxLiability: result.netTaxLiability,
        federalWithheld: result.federalWithheld,
        refundOrOwed: result.refundOrOwed,
        status: result.isRefund ? 'REFUND' : 'TAX_OWED',
        effectiveTaxRatePct: result.effectiveTaxRate,
        marginalTaxRatePct: result.marginalTaxRate,
        isPathActHold: result.isPathActHold,
        estimatedDepositWindow: result.estimatedDepositWindow,
      };
    },
  },
];
