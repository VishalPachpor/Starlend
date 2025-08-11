"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowRight, DollarSign } from "lucide-react";

export default function LoanInterface() {
  const [borrowAmountInput, setBorrowAmountInput] = useState<string>("");
  const [borrowAsset, setBorrowAsset] = useState<"eth" | "usdt" | "">("");
  const [collateralAsset, setCollateralAsset] = useState<
    "fuel" | "eth" | "btc"
  >("fuel");

  const PRICES_USD: Record<string, number> = {
    eth: 4200,
    usdt: 1,
    btc: 119000,
    fuel: 0.007871, // placeholder price for demo
  };

  const COLLATERAL_RATIO = 0.5; // 50% LTV -> need 2x collateral value

  const parsedBorrowAmount = useMemo(() => {
    const n = Number(borrowAmountInput);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }, [borrowAmountInput]);

  const borrowValueUsd = useMemo(() => {
    if (!borrowAsset) return 0;
    const price = PRICES_USD[borrowAsset];
    return parsedBorrowAmount * price;
  }, [parsedBorrowAmount, borrowAsset]);

  const collateralNeededUnits = useMemo(() => {
    const price = PRICES_USD[collateralAsset];
    if (price <= 0) return 0;
    return borrowValueUsd / (price * COLLATERAL_RATIO);
  }, [borrowValueUsd, collateralAsset]);

  const displaySymbol: Record<typeof collateralAsset, string> = {
    fuel: "$FUEL",
    eth: "ETH",
    btc: "$BTC",
  } as const;

  const formattedCollateralNeeded = useMemo(() => {
    if (!Number.isFinite(collateralNeededUnits) || collateralNeededUnits <= 0)
      return 0;
    if (collateralNeededUnits < 0.0001)
      return collateralNeededUnits.toExponential(2);
    return Number(collateralNeededUnits.toFixed(6)).toLocaleString();
  }, [collateralNeededUnits]);
  return (
    <section id="borrow" className="py-12 md:py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-gray-500 mb-2">No margin calls. Up to 30 days.</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Time-Based Loans
          </h2>
        </div>

        <div className="bg-gradient-to-br from-[rgb(27,158,238)] to-[rgb(17,138,218)] p-1 rounded-2xl">
          <div className="bg-white rounded-2xl p-8">
            {/* Token Icons */}
            <div className="flex justify-center items-center mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-[rgb(27,158,238)] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">E</span>
                </div>
                <div className="w-10 h-10 bg-blue-400 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">U</span>
                </div>
                <div className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">W</span>
                </div>
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">L</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Borrow
                </label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter amount"
                    className="flex-1"
                    value={borrowAmountInput}
                    onChange={(e) => setBorrowAmountInput(e.target.value)}
                    inputMode="decimal"
                  />
                  <Select
                    value={borrowAsset}
                    onValueChange={(v) => setBorrowAsset(v as "eth" | "usdt")}
                  >
                    <SelectTrigger className="w-28">
                      <SelectValue placeholder="Asset" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="eth">ETH</SelectItem>
                      <SelectItem value="usdt">USDT</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Collateral token
                </label>
                <Select
                  value={collateralAsset}
                  onValueChange={(v) =>
                    setCollateralAsset(v as typeof collateralAsset)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fuel">$FUEL</SelectItem>
                    <SelectItem value="eth">ETH</SelectItem>
                    <SelectItem value="btc">$BTC</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="border-t pt-4 mb-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-600 text-sm">
                    Collateral token amount needed
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formattedCollateralNeeded} {displaySymbol[collateralAsset]}
                  </p>
                </div>
                <Button
                  asChild
                  size="lg"
                  className="bg-[rgb(27,158,238)] hover:bg-[rgb(27,158,238)] hover:bg-[rgb(17,138,218)] text-white px-8"
                >
                  <Link href="/borrow" className="flex items-center">
                    Start borrowing
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
