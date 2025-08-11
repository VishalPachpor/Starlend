"use client";

import { useMemo, useState } from "react";
import { Search, ChevronLeft, ChevronDown } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Token = {
  symbol: string;
  name: string;
  chain: string;
  aprReward?: number;
  logo?: string;
};

const TOKENS: Token[] = [
  { symbol: "WBTC", name: "WBTC", chain: "Ethereum", aprReward: 22 },
  { symbol: "WETH", name: "WETH", chain: "Ethereum", aprReward: 18 },
  { symbol: "PEPE", name: "PEPE", chain: "Ethereum", aprReward: 6 },
  { symbol: "MFER", name: "$mfer", chain: "Base" },
  { symbol: "1INCH", name: "1INCH", chain: "Ethereum" },
  { symbol: "AAVE", name: "AAVE", chain: "Ethereum" },
  { symbol: "ACX", name: "ACX", chain: "Ethereum" },
];

// Demo vault offers per token
type Offer = {
  interest: number;
  days: number;
  borrowQuote: number;
  rewardApr?: number;
};
const VAULT_OFFERS: Record<string, Offer[]> = {
  WBTC: [
    { interest: 2.94, days: 30, borrowQuote: 80290, rewardApr: 22 },
    { interest: 13.15, days: 120, borrowQuote: 48180 },
    { interest: 34.59, days: 360, borrowQuote: 24090 },
  ],
  WETH: [
    { interest: 3.25, days: 30, borrowQuote: 5200, rewardApr: 18 },
    { interest: 14.1, days: 120, borrowQuote: 3200 },
  ],
  PEPE: [{ interest: 8.1, days: 30, borrowQuote: 1000, rewardApr: 6 }],
  MFER: [{ interest: 5.2, days: 30, borrowQuote: 250 }],
  "1INCH": [{ interest: 6.3, days: 30, borrowQuote: 1200 }],
  AAVE: [{ interest: 7.6, days: 30, borrowQuote: 2600 }],
  ACX: [{ interest: 6.5, days: 30, borrowQuote: 900 }],
};

export default function BorrowExplorer() {
  const [tab, setTab] = useState<string>("borrow");
  const [query, setQuery] = useState<string>("");
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);
  const [activeOffer, setActiveOffer] = useState<Offer | null>(null);
  const [depositAmount, setDepositAmount] = useState<string>("1");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOKENS;
    return TOKENS.filter((t) =>
      [t.symbol, t.name, t.chain].some((v) => v.toLowerCase().includes(q))
    );
  }, [query]);

  const selectedOffers = selectedSymbol
    ? VAULT_OFFERS[selectedSymbol] ?? []
    : [];
  const selectedToken = TOKENS.find((t) => t.symbol === selectedSymbol) || null;

  const deposit = Number(depositAmount) || 0;
  const borrowAmount = useMemo(() => {
    if (!activeOffer) return 0;
    return deposit * activeOffer.borrowQuote; // quote per 1 unit deposited
  }, [deposit, activeOffer]);

  const rewardsAmount = useMemo(() => {
    if (!activeOffer || !selectedToken || !activeOffer.rewardApr) return 0;
    // simple prorated APR by term
    const yearFraction = activeOffer.days / 365;
    return deposit * (activeOffer.rewardApr / 100) * yearFraction;
  }, [deposit, activeOffer, selectedToken]);

  const interestUsd = useMemo(() => {
    if (!activeOffer) return 0;
    return (
      borrowAmount * (activeOffer.interest / 100) * (activeOffer.days / 365)
    );
  }, [borrowAmount, activeOffer]);

  const feeUsd = useMemo(() => {
    if (!activeOffer) return 0;
    return borrowAmount * 0.02; // demo 2% origination
  }, [borrowAmount, activeOffer]);

  const resetToList = () => {
    setActiveOffer(null);
    setSelectedSymbol(null);
  };

  return (
    <div className="sticky top-24 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 w-full">
        <div className="mx-auto w-full max-w-xl rounded-2xl border bg-gray-50 p-4 md:p-6 shadow-sm">
          <Tabs
            value={tab}
            onValueChange={(v) => {
              setTab(v);
              if (v === "loans") {
                setSelectedSymbol(null);
                setActiveOffer(null);
              }
            }}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 rounded-xl">
              <TabsTrigger value="borrow">Borrow</TabsTrigger>
              <TabsTrigger value="loans">My Loans</TabsTrigger>
            </TabsList>

            <TabsContent value="borrow" className="pt-6">
              {/* LIST VIEW */}
              {!selectedToken && !activeOffer && (
                <div className="mt-6 max-w-xl mx-auto">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Collateral to deposit for loan"
                      className="pl-9 rounded-xl"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </div>
                  <ScrollArea className="h-[520px] mt-4 rounded-xl border">
                    <div className="p-2 space-y-2">
                      {filtered.map((t) => (
                        <button
                          key={t.symbol}
                          onClick={() => setSelectedSymbol(t.symbol)}
                          className="w-full rounded-xl border bg-white px-4 py-4 text-left hover:border-gray-300 transition flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-full bg-gray-100 grid place-items-center text-sm font-semibold">
                              {t.symbol[0]}
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900">
                                {t.symbol}
                              </div>
                              <div className="text-sm text-gray-500">
                                {t.chain}
                              </div>
                            </div>
                          </div>
                          {t.aprReward ? (
                            <Badge className="rounded-full bg-gray-100 text-gray-800 hover:bg-gray-100">
                              +{t.aprReward}% APR Reward ✨
                            </Badge>
                          ) : null}
                        </button>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              )}

              {/* DETAIL VIEW: Token offers */}
              {selectedToken && !activeOffer && (
                <div className="mt-6 space-y-5">
                  <div className="max-w-xl mx-auto flex items-center gap-2">
                    <Button
                      variant="ghost"
                      className="px-2"
                      onClick={() => setSelectedSymbol(null)}
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <span className="text-gray-600">
                      Back to all collateral
                    </span>
                  </div>
                  <div className="max-w-xl mx-auto">
                    <Card className="p-4 rounded-2xl flex items-center justify-between border">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gray-100 grid place-items-center font-semibold">
                          {selectedToken.symbol[0]}
                        </div>
                        <div>
                          <div className="font-semibold">
                            {selectedToken.symbol}
                          </div>
                          <div className="text-sm text-gray-500">
                            {selectedToken.chain}
                          </div>
                        </div>
                      </div>
                    </Card>
                    <ScrollArea className="mt-5 h-[520px] md:h-[560px] pr-1">
                      <div className="space-y-5">
                        {selectedOffers.map((o, idx) => (
                          <Card
                            key={idx}
                            className="rounded-2xl p-5 space-y-4 border"
                          >
                            <div className="grid grid-cols-2 items-center">
                              <div className="text-gray-700">Deposit</div>
                              <div className="text-right text-gray-700">
                                borrow
                              </div>
                              <div className="mt-2">
                                <div className="inline-flex items-center rounded-full border px-3 py-1 font-semibold">
                                  1.00
                                  <span className="ml-2 rounded-full bg-gray-100 px-2 text-sm">
                                    {selectedToken.symbol}
                                  </span>
                                </div>
                              </div>
                              <div className="mt-2 text-right">
                                <div className="inline-flex items-center rounded-full border px-3 py-1 font-semibold">
                                  {o.borrowQuote.toLocaleString()}
                                  <span className="ml-2 rounded-full bg-gray-100 px-2 text-sm">
                                    $
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="rounded-xl bg-gray-50 px-4 py-3 text-gray-800">
                                <span className="text-gray-500">Interest</span>
                                <div className="text-xl font-semibold">
                                  {o.interest} %
                                </div>
                              </div>
                              <div className="rounded-xl bg-gray-50 px-4 py-3 text-gray-800 text-right">
                                <span className="text-gray-500">Rollover</span>
                                <div className="text-xl font-semibold">
                                  {o.days} days
                                </div>
                              </div>
                            </div>
                            {o.rewardApr ? (
                              <div>
                                <Badge className="rounded-full bg-gray-100 text-gray-800 hover:bg-gray-100">
                                  +{o.rewardApr}% APR Reward ✨
                                </Badge>
                              </div>
                            ) : null}
                            <div className="pt-2 text-right">
                              <Button
                                className="rounded-xl bg-[rgb(27,158,238)] hover:bg-[rgb(17,138,218)]"
                                onClick={() => {
                                  setActiveOffer(o);
                                  setDepositAmount("1");
                                }}
                              >
                                Deposit & Borrow
                              </Button>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>
                </div>
              )}

              {/* TERMS VIEW: Deposit/Borrow form */}
              {selectedToken && activeOffer && (
                <div className="mt-6">
                  <Card className="rounded-2xl p-6 max-w-xl mx-auto">
                    <div className="flex items-center gap-2 mb-2">
                      <Button
                        variant="ghost"
                        className="px-2"
                        onClick={() => setActiveOffer(null)}
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </Button>
                      <span className="text-gray-600">Back</span>
                    </div>

                    <div className="flex items-center justify-between text-gray-700">
                      <div className="text-xl font-semibold">Deposit</div>
                      <div className="text-sm">
                        Max: 0.00 {selectedToken.symbol}
                      </div>
                    </div>
                    <div className="relative mt-2">
                      <Input
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(e.target.value)}
                        className="h-12 rounded-xl pr-24 bg-gray-50"
                        inputMode="decimal"
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                        <span className="inline-flex items-center rounded-full bg-white border px-2 py-1 text-sm font-medium">
                          {selectedToken.symbol}
                        </span>
                      </div>
                    </div>

                    <div className="relative my-4 flex w-full items-center justify-center">
                      <div className="h-px w-full bg-gray-200" />
                      <div className="absolute grid place-items-center h-9 w-9 rounded-full border bg-white text-gray-600">
                        <ChevronDown className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-gray-700">
                      <div className="text-xl font-semibold">Borrow</div>
                      <div className="text-sm">
                        Rollover every {activeOffer.days} days
                      </div>
                    </div>
                    <div className="relative mt-2">
                      <Input
                        value={borrowAmount.toFixed(6)}
                        readOnly
                        className="h-12 rounded-xl pr-24 bg-gray-50"
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                        <span className="inline-flex items-center rounded-full bg-white border px-2 py-1 text-sm font-medium">
                          USDC
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-gray-700 mt-4">
                      <div className="text-xl font-semibold">Rewards</div>
                      {activeOffer.rewardApr ? (
                        <div className="text-sm text-gray-600">
                          +{activeOffer.rewardApr}% APR Reward ✨
                        </div>
                      ) : (
                        <div />
                      )}
                    </div>
                    <div className="relative mt-2">
                      <Input
                        value={rewardsAmount.toFixed(8)}
                        readOnly
                        className="h-12 rounded-xl pr-24 bg-gray-50"
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                        <span className="inline-flex items-center rounded-full bg-white border px-2 py-1 text-sm font-medium">
                          {selectedToken.symbol}
                        </span>
                      </div>
                    </div>

                    <div className="text-center text-gray-700 mt-4">
                      Interest: {formatCompact(interestUsd)} USDC • Fees:{" "}
                      {formatCompact(feeUsd)} USDC
                    </div>

                    <Button className="w-full h-12 rounded-xl bg-[rgb(27,158,238)] hover:bg-[rgb(17,138,218)] text-white mt-4">
                      Accept terms
                    </Button>
                  </Card>
                </div>
              )}
            </TabsContent>

            <TabsContent value="loans" className="pt-6">
              <div className="max-w-xl mx-auto">
                <Card className="p-6 rounded-2xl text-gray-600">
                  You currently do not have any active loans
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right info column on large screens */}
        <div className="hidden lg:block">
          <Card className="p-5 rounded-2xl">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Ready to borrow, with no liquidations?
            </h3>
            <ol className="list-decimal ml-5 space-y-2 text-gray-700">
              <li>Connect your wallet</li>
              <li>Select collateral terms</li>
              <li>Deposit & Borrow</li>
            </ol>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li>› No liquidations due to market dips.</li>
              <li>› Repay on time, receive collateral back.</li>
              <li>› Extend a loan anytime.</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

function formatCompact(n: number): string {
  if (!Number.isFinite(n)) return "0";
  if (n >= 1000) return `${(n / 1000).toFixed(2)}K`;
  return n.toFixed(2);
}
