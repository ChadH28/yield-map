"use client";

import { useState } from "react";
import {
  DollarSign,
  TrendingUp,
  Building2,
  Zap,
  MapPin,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { useYieldCalculator } from "./useYieldCalculator";

interface NeighborhoodNode {
  name: string;
  description: string;
  premium: string;
}

export function YieldMapDashboardLight() {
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
      premium: "+7.2%",
    },
    {
      name: "Salt River Fringe",
      description: "High Density Zoning",
      premium: "+5.8%",
    },
    {
      name: "Foreshore/CBD",
      description: "Office-to-Residential",
      premium: "+9.1%",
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
    <div className="min-h-screen bg-[#fcfcfc] text-[#0c0d0e] p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <div className="text-xs font-bold tracking-widest text-[#1d4ed8] mb-4 uppercase">
            BC Architectural Core // Apex Investor Matrix
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-2">
            YieldMap{" "}
            <span className="bg-gradient-to-r from-[#1d4ed8] to-[#16a34a] bg-clip-text text-transparent">
              Investment Engine
            </span>
          </h1>
          <p className="text-[#565d64] text-lg">
            Institutional Real Estate Yield Analysis & Asset Allocation
          </p>
        </div>

        {/* Main Layout: Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Left Column: Interactive Input Controls */}
          <div className="lg:col-span-1 space-y-6">
            {/* Purchase Price Slider */}
            <div className="bg-white border border-[#eef0f2] rounded-lg p-6 shadow-sm shadow-slate-200/50">
              <label className="block text-sm font-semibold text-[#0c0d0e] mb-4">
                Property Purchase Allocation (ZAR)
              </label>
              <input
                type="range"
                min={1500000}
                max={15000000}
                step={250000}
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(Number(e.target.value))}
                className="w-full h-2 bg-[#eef0f2] rounded-lg appearance-none cursor-pointer accent-[#1d4ed8]"
              />
              <div className="mt-4 text-3xl font-bold bg-gradient-to-r from-[#1d4ed8] to-[#16a34a] bg-clip-text text-transparent">
                {formatCurrency(purchasePrice)}
              </div>
            </div>

            {/* Investment Strategy Toggle */}
            <div className="bg-white border border-[#eef0f2] rounded-lg p-6 shadow-sm shadow-slate-200/50">
              <label className="block text-sm font-semibold text-[#0c0d0e] mb-4">
                Investment Strategy
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: "long-term", label: "Long-Term\nTenancy" },
                  { id: "short-term", label: "Short-Term\nAparthotel" },
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() =>
                      setInvestmentStrategy(
                        option.id as "long-term" | "short-term",
                      )
                    }
                    className={`py-3 px-4 rounded-lg font-semibold transition-all duration-200 border text-sm ${
                      investmentStrategy === option.id
                        ? "bg-gradient-to-r from-[#1d4ed8] to-[#16a34a] border-[#1d4ed8] text-white shadow-sm"
                        : "bg-white border-[#eef0f2] text-[#0c0d0e] hover:border-[#1d4ed8]/20"
                    }`}
                  >
                    <div className="whitespace-pre-line">{option.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Section 13sex Tax Shield */}
            <div className="bg-white border border-[#eef0f2] rounded-lg p-6 shadow-sm shadow-slate-200/50">
              <label className="flex items-start gap-4 cursor-pointer">
                <div className="flex items-center mt-1">
                  <input
                    type="checkbox"
                    checked={qualifiesForSection13sex}
                    onChange={(e) =>
                      setQualifiesForSection13sex(e.target.checked)
                    }
                    className="w-5 h-5 rounded border-[#eef0f2] accent-[#16a34a] cursor-pointer"
                  />
                </div>
                <div>
                  <div className="font-semibold text-[#0c0d0e] mb-1">
                    SARS Section 13sex Tax Shield Activation
                  </div>
                  <div className="text-sm text-[#565d64]">
                    Qualify for advanced tax benefits on 5+ new developments
                  </div>
                </div>
              </label>
            </div>

            {/* Tax Bracket Slider */}
            <div className="bg-white border border-[#eef0f2] rounded-lg p-6 shadow-sm shadow-slate-200/50">
              <label className="block text-sm font-semibold text-[#0c0d0e] mb-4">
                Marginal Tax Bracket
              </label>
              <input
                type="range"
                min={0.18}
                max={0.45}
                step={0.01}
                value={taxBracket}
                onChange={(e) => setTaxBracket(Number(e.target.value))}
                className="w-full h-2 bg-[#eef0f2] rounded-lg appearance-none cursor-pointer accent-[#1d4ed8]"
              />
              <div className="mt-4 text-3xl font-bold text-[#16a34a]">
                {(taxBracket * 100).toFixed(0)}%
              </div>
            </div>
          </div>

          {/* Right Column: High-Yield Performance Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main Yield Metric Card */}
            <div className="bg-white border-2 border-dashed border-[#1d4ed8]/20 rounded-lg p-8 shadow-sm shadow-slate-200/50 relative overflow-hidden">
              {/* Subtle gradient mesh background */}
              <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-[#16a34a]/5 pointer-events-none" />

              <div className="relative z-10">
                <div className="text-xs font-bold tracking-widest text-[#565d64] mb-3 uppercase">
                  True Net Annual Yield
                </div>
                <div className="text-6xl font-black text-[#16a34a] mb-3">
                  {yieldData.trueNetAnnualYield.toFixed(2)}%
                </div>
                <div className="text-[#565d64] text-sm">
                  Including occupancy rate & Section 13sex tax benefits
                </div>
              </div>
            </div>

            {/* Micro Data Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Monthly Cash Flow Card */}
              <div className="bg-white border border-[#eef0f2] rounded-lg p-6 shadow-sm shadow-slate-200/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-[#16a34a]/10 rounded-lg">
                    <DollarSign className="w-5 h-5 text-[#16a34a]" />
                  </div>
                  <div className="text-xs font-bold tracking-widest text-[#565d64] uppercase">
                    Monthly Cashflow
                  </div>
                </div>
                <div className="text-2xl font-bold text-[#0c0d0e]">
                  {formatCurrency(yieldData.monthlyCashFlow)}
                </div>
              </div>

              {/* Monthly Gross Rent Card */}
              <div className="bg-white border border-[#eef0f2] rounded-lg p-6 shadow-sm shadow-slate-200/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-[#1d4ed8]/10 rounded-lg">
                    <Building2 className="w-5 h-5 text-[#1d4ed8]" />
                  </div>
                  <div className="text-xs font-bold tracking-widest text-[#565d64] uppercase">
                    Monthly Gross Rent
                  </div>
                </div>
                <div className="text-2xl font-bold text-[#0c0d0e]">
                  {formatCurrency(yieldData.monthlyGrossRent)}
                </div>
              </div>

              {/* Annual Tax Rebate Card */}
              <div className="bg-white border border-[#eef0f2] rounded-lg p-6 shadow-sm shadow-slate-200/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-[#1d4ed8]/10 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-[#1d4ed8]" />
                  </div>
                  <div className="text-xs font-bold tracking-widest text-[#565d64] uppercase">
                    Annual Tax Rebate
                  </div>
                </div>
                <div className="text-2xl font-bold text-[#0c0d0e]">
                  {formatCurrency(yieldData.annualTaxRebate)}
                </div>
              </div>
            </div>

            {/* Gentrification Node Tracking */}
            <div className="bg-white border border-[#eef0f2] rounded-lg p-6 shadow-sm shadow-slate-200/50">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-[#1d4ed8]" />
                <h3 className="text-sm font-semibold text-[#0c0d0e]">
                  Gentrification Node Tracking
                </h3>
              </div>

              <div className="space-y-3">
                {neighborhoodNodes.map((node, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-[#f4f5f6] rounded-lg border border-[#eef0f2] hover:border-[#1d4ed8]/20 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-2 h-2 rounded-full bg-[#16a34a]" />
                      <div>
                        <div className="text-sm font-semibold text-[#0c0d0e]">
                          {node.name}
                        </div>
                        <div className="text-xs text-[#565d64]">
                          {node.description}
                        </div>
                      </div>
                    </div>
                    <div className="text-sm font-bold text-[#16a34a] whitespace-nowrap ml-4">
                      {node.premium}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Call-to-Action Button */}
        <div className="mt-12">
          <button className="w-full bg-gradient-to-r from-[#1d4ed8] to-[#16a34a] hover:shadow-lg hover:shadow-[#1d4ed8]/20 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 text-lg">
            <CheckCircle2 className="w-6 h-6" />
            Secure Asset Allocation & Download Prospectus
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
