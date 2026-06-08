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
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-[#2b59c3] to-[#00b300] bg-clip-text text-transparent">
            YieldMap Pro
          </h1>
          <p className="text-white/60 text-lg">
            Institutional Real Estate Yield Analysis Engine
          </p>
        </div>

        {/* Main Layout: Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Left Column: Interactive Inputs */}
          <div className="lg:col-span-1 space-y-8">
            {/* Purchase Price Slider */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-sm">
              <label className="block text-sm font-semibold text-white/80 mb-4">
                Property Purchase Price (ZAR)
              </label>
              <input
                type="range"
                min={1500000}
                max={15000000}
                step={250000}
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00b300]"
              />
              <div className="mt-4 text-2xl font-bold bg-gradient-to-r from-[#2b59c3] to-[#00b300] bg-clip-text text-transparent">
                {formatCurrency(purchasePrice)}
              </div>
            </div>

            {/* Investment Strategy Toggle */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-sm">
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
                        ? "bg-gradient-to-r from-[#2b59c3] to-[#00b300] border-[#00b300] text-white"
                        : "bg-white/5 border-white/10 text-white/60 hover:border-white/20"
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
            <div className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-sm">
              <label className="flex items-start gap-4 cursor-pointer">
                <div className="flex items-center mt-1">
                  <input
                    type="checkbox"
                    checked={qualifiesForSection13sex}
                    onChange={(e) =>
                      setQualifiesForSection13sex(e.target.checked)
                    }
                    className="w-5 h-5 rounded border-white/30 accent-[#00b300] cursor-pointer"
                  />
                </div>
                <div>
                  <div className="font-semibold text-white mb-1">
                    SARS Section 13sex Eligibility
                  </div>
                  <div className="text-sm text-white/60">
                    I own or plan to acquire 5+ new developments (Unlock SARS
                    Section 13sex Benefits)
                  </div>
                </div>
              </label>
            </div>

            {/* Tax Bracket Slider */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-sm">
              <label className="block text-sm font-semibold text-white/80 mb-4">
                Personal/Corporate Marginal Tax Bracket
              </label>
              <input
                type="range"
                min={0.18}
                max={0.45}
                step={0.01}
                value={taxBracket}
                onChange={(e) => setTaxBracket(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00b300]"
              />
              <div className="mt-4 text-2xl font-bold text-[#00b300]">
                {(taxBracket * 100).toFixed(0)}%
              </div>
            </div>
          </div>

          {/* Right Column: Financial Yield Display Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Yield Metric Card */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-lg p-8 backdrop-blur-sm">
              <div className="text-white/60 text-sm font-semibold tracking-widest mb-2">
                TRUE NET ANNUAL YIELD
              </div>
              <div className="text-6xl font-black text-[#00b300] mb-2">
                {yieldData.trueNetAnnualYield.toFixed(2)}%
              </div>
              <div className="text-white/50 text-sm">
                Including occupancy rate & Section 13sex tax benefits
              </div>
            </div>

            {/* Micro Data Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Monthly Cash Flow Card */}
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-3">
                  <DollarSign className="w-5 h-5 text-[#00b300]" />
                  <div className="text-white/60 text-xs font-semibold">
                    MONTHLY CASHFLOW
                  </div>
                </div>
                <div className="text-2xl font-bold text-white">
                  {formatCurrencyDecimals(
                    yieldData.netMonthlyCashflowBeforeTax,
                  )}
                </div>
                <div className="text-white/40 text-xs mt-2">
                  After levies & occupancy{" "}
                  {(yieldData.occupancyRate * 100).toFixed(0)}%
                </div>
              </div>

              {/* Projected Monthly Revenue Card */}
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="w-5 h-5 text-[#2b59c3]" />
                  <div className="text-white/60 text-xs font-semibold">
                    MONTHLY REVENUE
                  </div>
                </div>
                <div className="text-2xl font-bold text-white">
                  {formatCurrencyDecimals(yieldData.projectedGrossMonthlyRent)}
                </div>
                <div className="text-white/40 text-xs mt-2">
                  Gross rental projection
                </div>
              </div>

              {/* Annual Tax Rebate Card */}
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-3">
                  <Zap className="w-5 h-5 text-[#00b300]" />
                  <div className="text-white/60 text-xs font-semibold">
                    TAX REBATE SHIELD
                  </div>
                </div>
                <div className="text-2xl font-bold text-white">
                  {formatCurrencyDecimals(yieldData.annualTaxSavings)}
                </div>
                <div className="text-white/40 text-xs mt-2">
                  Section 13sex annual benefit
                </div>
              </div>
            </div>

            {/* Neighborhood Gentrification Nodes */}
            <div className="mt-8">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-[#00b300]" />
                <h3 className="text-lg font-semibold text-white">
                  Neighborhood Gentrification Nodes
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {neighborhoodNodes.map((node) => (
                  <div
                    key={node.name}
                    className="relative bg-white/5 border border-white/10 rounded-lg p-4 backdrop-blur-sm overflow-hidden group hover:border-[#00b300]/30 transition-all duration-300"
                  >
                    {/* Subtle glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#00b300]/0 via-[#00b300]/10 to-[#00b300]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative z-10">
                      <div className="font-semibold text-white mb-1">
                        {node.name}
                      </div>
                      <div className="text-xs text-white/50 mb-2">
                        {node.description}
                      </div>
                      <div className="inline-block px-3 py-1 bg-[#00b300]/10 border border-[#00b300]/30 rounded-full text-xs font-semibold text-[#00b300]">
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
          <button className="w-full bg-gradient-to-r from-[#2b59c3] to-[#00b300] hover:shadow-2xl hover:shadow-[#00b300]/20 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 text-lg tracking-wide">
            Secure Allocation & Download Institutional Prospectus
          </button>
        </div>

        {/* Ten-Year Capital Growth Projection Table */}
        <div className="mt-12 bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-sm overflow-x-auto">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#00b300]" />
            10-Year Capital Growth Projection (6% Annual)
          </h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-4 text-white/60 font-semibold">
                  Year
                </th>
                <th className="text-right py-3 px-4 text-white/60 font-semibold">
                  Property Value
                </th>
                <th className="text-right py-3 px-4 text-white/60 font-semibold">
                  Capital Gain
                </th>
                <th className="text-right py-3 px-4 text-white/60 font-semibold">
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
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-3 px-4 text-white font-semibold">
                      Year {entry.year}
                    </td>
                    <td className="py-3 px-4 text-right text-[#00b300] font-semibold">
                      {formatCurrency(entry.propertyValue)}
                    </td>
                    <td className="py-3 px-4 text-right text-white/70">
                      {formatCurrency(capitalGain)}
                    </td>
                    <td className="py-3 px-4 text-right text-white/50">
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
