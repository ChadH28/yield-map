"use client";

import { useMemo } from "react";

interface CapitalGrowthData {
  year: number;
  propertyValue: number;
}

interface YieldCalculatorOutput {
  estimatedMonthlyLeviesAndRates: number;
  projectedGrossMonthlyRent: number;
  occupancyRate: number;
  netMonthlyCashflowBeforeTax: number;
  annualSection13sexDeduction: number;
  annualTaxSavings: number;
  trueNetAnnualYield: number;
  tenYearCapitalGrowthArray: CapitalGrowthData[];
}

interface UseYieldCalculatorProps {
  purchasePrice: number;
  investmentStrategy: "long-term" | "short-term";
  investorTaxBracket: number;
  qualifiesForSection13sex: boolean;
}

/**
 * Custom React hook for calculating dynamic gross/net yields, cash flows,
 * and SARS Section 13sex tax write-offs for South African real estate investments.
 *
 * Based on Cape Town and South African market baselines and tax regulations.
 */
export function useYieldCalculator({
  purchasePrice,
  investmentStrategy,
  investorTaxBracket,
  qualifiesForSection13sex,
}: UseYieldCalculatorProps): YieldCalculatorOutput {
  const calculations = useMemo(() => {
    // Constants & Baselines
    const SECTIONAL_TITLE_DEEMED_COST_RATIO = 0.55; // 55% of purchase price
    const SECTION_13SEX_ANNUAL_ALLOWANCE = 0.05; // 5% per year straight-line
    const MONTHLY_LEVIES_RATES_RATIO = 0.015; // 1.5% of purchase price annually
    const LONG_TERM_OCCUPANCY_RATE = 0.92; // 92% occupancy
    const SHORT_TERM_OCCUPANCY_RATE = 0.72; // 72% occupancy
    const LONG_TERM_GROSS_YIELD_BASELINE = 0.065; // 6.5% annual yield
    const SHORT_TERM_GROSS_YIELD_BASELINE = 0.095; // 9.5% annual yield
    const CAPITAL_APPRECIATION_RATE = 0.06; // 6% year-on-year
    const TEN_YEAR_PERIOD = 10;

    // 1. Estimated Monthly Levies & Rates
    const estimatedMonthlyLeviesAndRates = Number(
      ((purchasePrice * MONTHLY_LEVIES_RATES_RATIO) / 12).toFixed(2),
    );

    // 2. Determine Occupancy Rate & Gross Yield Baseline
    const occupancyRate =
      investmentStrategy === "long-term"
        ? LONG_TERM_OCCUPANCY_RATE
        : SHORT_TERM_OCCUPANCY_RATE;

    const grossYieldBaseline =
      investmentStrategy === "long-term"
        ? LONG_TERM_GROSS_YIELD_BASELINE
        : SHORT_TERM_GROSS_YIELD_BASELINE;

    // 3. Projected Gross Monthly Rent (before occupancy adjustment)
    const projectedGrossMonthlyRent = Number(
      ((purchasePrice * grossYieldBaseline) / 12).toFixed(2),
    );

    // 4. Net Monthly Cash Flow Before Tax (with occupancy adjustment)
    const grossMonthlyAfterOccupancy = Number(
      (projectedGrossMonthlyRent * occupancyRate).toFixed(2),
    );
    const netMonthlyCashflowBeforeTax = Number(
      (grossMonthlyAfterOccupancy - estimatedMonthlyLeviesAndRates).toFixed(2),
    );

    // 5. Annual Section 13sex Deduction
    const annualSection13sexDeduction = qualifiesForSection13sex
      ? Number(
          (
            purchasePrice *
            SECTIONAL_TITLE_DEEMED_COST_RATIO *
            SECTION_13SEX_ANNUAL_ALLOWANCE
          ).toFixed(2),
        )
      : 0;

    // 6. Annual Tax Savings
    const annualTaxSavings = Number(
      (annualSection13sexDeduction * investorTaxBracket).toFixed(2),
    );

    // 7. True Net Annual Yield (%)
    const annualNetCashflow = Number(
      (netMonthlyCashflowBeforeTax * 12).toFixed(2),
    );
    const totalAnnualBenefit = Number(
      (annualNetCashflow + annualTaxSavings).toFixed(2),
    );
    const trueNetAnnualYield = Number(
      ((totalAnnualBenefit / purchasePrice) * 100).toFixed(2),
    );

    // 8. Ten-Year Capital Growth Array (6% compounded annually)
    const tenYearCapitalGrowthArray: CapitalGrowthData[] = [];
    for (let year = 0; year <= TEN_YEAR_PERIOD; year++) {
      const propertyValue = Number(
        (purchasePrice * Math.pow(1 + CAPITAL_APPRECIATION_RATE, year)).toFixed(
          2,
        ),
      );
      tenYearCapitalGrowthArray.push({ year, propertyValue });
    }

    return {
      estimatedMonthlyLeviesAndRates,
      projectedGrossMonthlyRent,
      occupancyRate,
      netMonthlyCashflowBeforeTax,
      annualSection13sexDeduction,
      annualTaxSavings,
      trueNetAnnualYield,
      tenYearCapitalGrowthArray,
    };
  }, [
    purchasePrice,
    investmentStrategy,
    investorTaxBracket,
    qualifiesForSection13sex,
  ]);

  return calculations;
}
