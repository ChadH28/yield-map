"use client";

import { useState } from "react";
import { DollarSign, TrendingUp, Building2, Zap, MapPin } from "lucide-react";
import { useYieldCalculator } from "./useYieldCalculator";

interface NeighborhoodNode {
  name: string;
  description: string;
  premium: string;
}

export function YieldMapDashboard() {
  const [purchasePrice, setPurchasePrice] = useState<number>(5000000);
  const [investmentStrategy, setInvestmentStrategy] = useState<
    "long-term" | "short-term"
  >("long-term");
  const [qualifiesForSection13sex, setQualifiesForSection13sex] =
    useState<boolean>(false);
  const [taxBracket, setTaxBracket] = useState<number>(0.31);

  const yieldData = useYieldCalculator({
    purchasePrice,
    investmentStrategy,
    investorTaxBracket: taxBracket,
    qualifiesForSection13sex,
  });

  const neighborhoodNodes: NeighborhoodNode[] = [
    {
      name: "Woodstock Node",
      description: "Gentrification Hotspot",
      premium: "+7.2% Capital Growth Premium",
    },
    {
      name: "Salt River Fringe",
      description: "High Density Zoning Approved",
      premium: "+5.8% Density Appreciation",
    },
    {
      name: "Foreshore/CBD",
      description: "Office-to-Residential Conversion",
      premium: "+9.1% Outperformer",
    },
  ];

  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatCurrencyDecimals = (value: number): string => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9fa] via-[#fafbfc] to-[#f5f7fa] text-[#1a1a1a] p-8 relative overflow-hidden">
      {/* Light atmospheric mesh background */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1e40af]/8 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#059669]/8 rounded-full blur-3xl animate-pulse" />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-2 text-[#059669]">
            YieldMap Pro
          </h1>
          <p className="text-[#565d64] text-lg">
            Institutional Real Estate Yield Analysis Engine
          </p>
        </div>

        {/* Main Layout: Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Left Column: Interactive Inputs */}
          <div className="lg:col-span-1 space-y-8">
            {/* Purchase Price Slider */}
            <div className="backdrop-blur-lg bg-white/40 border border-[#e5e7eb] rounded-lg p-6 shadow-lg shadow-slate-200/60">
              <label className="block text-sm font-semibold text-[#2d2d2d] mb-4">
                Property Purchase Price (ZAR)
              </label>
              <input
                type="range"
                min={1500000}
                max={15000000}
                step={250000}
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(Number(e.target.value))}
                className="w-full h-2 bg-[#e5e7eb] rounded-lg appearance-none cursor-pointer accent-[#059669]"
              />
              <div className="mt-4 text-2xl font-bold text-[#059669]">
                {formatCurrency(purchasePrice)}
              </div>
            </div>

            {/* Investment Strategy Toggle */}
            <div className="backdrop-blur-lg bg-white/40 border border-[#e5e7eb] rounded-lg p-6 shadow-lg shadow-slate-200/60">
              <label className="block text-sm font-semibold text-white/80 mb-4">
                Investment Strategy
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: "long-term", label: "Long-Term\nCorporate Tenancy" },
                  { id: "short-term", label: "Short-Term\nAparthotel Model" },
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() =>
                      setInvestmentStrategy(
                        option.id as "long-term" | "short-term",
                      )
                    }
                    className={`py-3 px-4 rounded-lg font-semibold transition-all duration-200 border ${
                      investmentStrategy === option.id
                        ? "bg-[#059669] text-white"
                        : "bg-white border-[#e5e7eb] text-[#2d2d2d] hover:border-[#059669]/30"
                    }`}
                  >
                    <div className="text-xs whitespace-pre-line">
                      {option.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Section 13sex Checkbox */}
            <div className="backdrop-blur-lg bg-white/40 border border-[#e5e7eb] rounded-lg p-6 shadow-lg shadow-slate-200/60">
              <label className="flex items-start gap-4 cursor-pointer">
                <div className="flex items-center mt-1">
                  <input
                    type="checkbox"
                    checked={qualifiesForSection13sex}
                    onChange={(e) =>
                      setQualifiesForSection13sex(e.target.checked)
                    }
                    className="w-5 h-5 rounded border-[#e5e7eb] accent-[#059669] cursor-pointer"
                  />
                </div>
                <div>
                  <div className="font-semibold text-[#1a1a1a] mb-1">
                    SARS Section 13sex Eligibility
                  </div>
                  <div className="text-sm text-[#565d64]">
                    I own or plan to acquire 5+ new developments (Unlock SARS
                    Section 13sex Benefits)
                  </div>
                </div>
              </label>
            </div>

            {/* Tax Bracket Slider */}
            <div className="backdrop-blur-lg bg-white/40 border border-[#e5e7eb] rounded-lg p-6 shadow-lg shadow-slate-200/60">
              <label className="block text-sm font-semibold text-[#2d2d2d] mb-4">
                Personal/Corporate Marginal Tax Bracket
              </label>
              <input
                type="range"
                min={0.18}
                max={0.45}
                step={0.01}
                value={taxBracket}
                onChange={(e) => setTaxBracket(Number(e.target.value))}
                className="w-full h-2 bg-[#e5e7eb] rounded-lg appearance-none cursor-pointer accent-[#059669]"
              />
              <div className="mt-4 text-2xl font-bold text-[#059669]">
                {(taxBracket * 100).toFixed(0)}%
              </div>
            </div>
          </div>

          {/* Right Column: Financial Yield Display Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Yield Metric Card */}
            <div className="backdrop-blur-lg bg-white/50 border border-[#e5e7eb] rounded-lg p-8 shadow-lg shadow-slate-200/60">
              <div className="text-[#565d64] text-sm font-semibold tracking-widest mb-2">
                TRUE NET ANNUAL YIELD
              </div>
              <div className="text-6xl font-black text-[#059669] mb-2">
                {yieldData.trueNetAnnualYield.toFixed(2)}%
              </div>
              <div className="text-[#565d64] text-sm">
                Including occupancy rate & Section 13sex tax benefits
              </div>
            </div>

            {/* Micro Data Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Monthly Cash Flow Card */}
              <div className="backdrop-blur-lg bg-white/40 border border-[#e5e7eb] rounded-lg p-6 shadow-lg shadow-slate-200/60">
                <div className="flex items-center gap-3 mb-3">
                  <DollarSign className="w-5 h-5 text-[#059669]" />
                  <div className="text-[#565d64] text-xs font-semibold">
                    MONTHLY CASHFLOW
                  </div>
                </div>
                <div className="text-2xl font-bold text-[#1a1a1a]">
                  {formatCurrencyDecimals(
                    yieldData.netMonthlyCashflowBeforeTax,
                  )}
                </div>
                <div className="text-[#565d64] text-xs mt-2">
                  After levies & occupancy{" "}
                  {(yieldData.occupancyRate * 100).toFixed(0)}%
                </div>
              </div>

              {/* Projected Monthly Revenue Card */}
              <div className="backdrop-blur-lg bg-white/40 border border-[#e5e7eb] rounded-lg p-6 shadow-lg shadow-slate-200/60">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="w-5 h-5 text-[#059669]" />
                  <div className="text-[#565d64] text-xs font-semibold">
                    MONTHLY REVENUE
                  </div>
                </div>
                <div className="text-2xl font-bold text-[#1a1a1a]">
                  {formatCurrencyDecimals(yieldData.projectedGrossMonthlyRent)}
                </div>
                <div className="text-[#565d64] text-xs mt-2">
                  Gross rental projection
                </div>
              </div>

              {/* Annual Tax Rebate Card */}
              <div className="backdrop-blur-lg bg-white/40 border border-[#e5e7eb] rounded-lg p-6 shadow-lg shadow-slate-200/60">
                <div className="flex items-center gap-3 mb-3">
                  <Zap className="w-5 h-5 text-[#059669]" />
                  <div className="text-[#565d64] text-xs font-semibold">
                    TAX REBATE SHIELD
                  </div>
                </div>
                <div className="text-2xl font-bold text-[#1a1a1a]">
                  {formatCurrencyDecimals(yieldData.annualTaxSavings)}
                </div>
                <div className="text-[#565d64] text-xs mt-2">
                  Section 13sex annual benefit
                </div>
              </div>
            </div>

            {/* Neighborhood Gentrification Nodes */}
            <div className="mt-8">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-[#059669]" />
                <h3 className="text-lg font-semibold text-[#1a1a1a]">
                  Neighborhood Gentrification Nodes
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {neighborhoodNodes.map((node) => (
                  <div
                    key={node.name}
                    className="relative backdrop-blur-lg bg-white/40 border border-[#e5e7eb] rounded-lg p-4 overflow-hidden group hover:border-[#1e40af]/50 hover:shadow-lg hover:shadow-[#1e40af]/20 transition-all duration-300 shadow-md shadow-slate-200/40"
                  >
                    <div className="absolute inset-0 bg-[gradient-to-r from-[#1e40af]/0 via-[#1e40af]/5 to-[#1e40af]/0] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative z-10">
                      <div className="font-semibold text-[#1a1a1a] mb-1">
                        {node.name}
                      </div>
                      <div className="text-xs text-[#565d64] mb-2">
                        {node.description}
                      </div>
                      <div className="inline-block px-3 py-1 bg-[#059669]/10 border border-[#059669]/30 rounded-full text-xs font-semibold text-[#059669]">
                        {node.premium}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action Button */}
        <div className="mt-12">
          <button className="w-full bg-[#059669] hover:shadow-lg hover:shadow-[#1e40af]/30 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 text-lg tracking-wide">
            Secure Allocation & Download Institutional Prospectus
          </button>
        </div>

        {/* Ten-Year Capital Growth Projection Table */}
        <div className="mt-12 backdrop-blur-lg bg-white/40 border border-[#e5e7eb] rounded-lg p-6 overflow-x-auto shadow-lg shadow-slate-200/60">
          <h3 className="text-lg font-semibold text-[#1a1a1a] mb-6 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#059669]" />
            10-Year Capital Growth Projection (6% Annual)
          </h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#e5e7eb]">
                <th className="text-left py-3 px-4 text-[#565d64] font-semibold">
                  Year
                </th>
                <th className="text-right py-3 px-4 text-[#565d64] font-semibold">
                  Property Value
                </th>
                <th className="text-right py-3 px-4 text-[#565d64] font-semibold">
                  Capital Gain
                </th>
                <th className="text-right py-3 px-4 text-[#565d64] font-semibold">
                  % Growth
                </th>
              </tr>
            </thead>
            <tbody>
              {yieldData.tenYearCapitalGrowthArray.map((entry) => {
                const previousValue =
                  entry.year === 0
                    ? purchasePrice
                    : yieldData.tenYearCapitalGrowthArray[entry.year - 1]
                        .propertyValue;
                const capitalGain = entry.propertyValue - purchasePrice;
                const percentGrowth =
                  ((entry.propertyValue - purchasePrice) / purchasePrice) * 100;

                return (
                  <tr
                    key={entry.year}
                    className="border-b border-[#e5e7eb] hover:bg-[#f0f4ff]/30 transition-colors"
                  >
                    <td className="py-3 px-4 text-[#1a1a1a] font-semibold">
                      Year {entry.year}
                    </td>
                    <td className="py-3 px-4 text-right text-[#059669] font-semibold">
                      {formatCurrency(entry.propertyValue)}
                    </td>
                    <td className="py-3 px-4 text-right text-[#565d64]">
                      {formatCurrency(capitalGain)}
                    </td>
                    <td className="py-3 px-4 text-right text-[#565d64]">
                      +{percentGrowth.toFixed(2)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
