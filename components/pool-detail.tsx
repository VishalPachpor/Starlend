"use client";

import { useState } from "react";
import { ChevronDown, Info, ArrowLeft, ExternalLink } from "lucide-react";
import LoanDetail from "./loan-detail";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

type PoolDetailProps = {
  pool: {
    asset: "USDC" | "BTC" | "WETH" | "FUEL";
    symbol: string;
    name: string;
    pair: string;
    liquidity: string;
    debt: string;
    yield: number;
    myDeposit: string;
  };
  onBack: () => void;
};

// Sample loan history data
const LOAN_HISTORY = [
  {
    id: "#4189",
    amount: "21.89K SPX",
    borrowAmount: "6.59K",
    apr: 61.35,
    date: "08/08/25",
    status: "On time",
  },
  {
    id: "#4185",
    amount: "20.00 SPX",
    borrowAmount: "5.57",
    apr: 68.96,
    date: "08/05/25",
    status: "Paid",
  },
  {
    id: "#4183",
    amount: "10.00 SPX",
    borrowAmount: "2.8",
    apr: 68.96,
    date: "08/05/25",
    status: "Paid",
  },
  {
    id: "#4172",
    amount: "89.00K SPX",
    borrowAmount: "26.97K",
    apr: 53.92,
    date: "07/31/25",
    status: "On time",
  },
];

// Sample deposits data
const DEPOSITS = [
  {
    id: "#5988",
    date: "08/09/25",
    amount: "173K",
    shares: "158K",
    lender: "0x21...6df",
    tx: "0x71...ca8",
  },
  {
    id: "#3905",
    date: "08/08/25",
    amount: "500",
    shares: "456.66",
    lender: "0xf8...5fb",
    tx: "0xeb...05f",
  },
  {
    id: "#0905",
    date: "08/08/25",
    amount: "1K",
    shares: "913.32",
    lender: "0x7e...480",
    tx: "0x61...5aa",
  },
  {
    id: "#7543",
    date: "08/06/25",
    amount: "1",
    shares: "0.91",
    lender: "1820.eth",
    tx: "0x6b...4f3",
  },
];

// Sample withdrawals data
const WITHDRAWALS = [
  {
    id: "#8009",
    date: "08/07/25",
    amount: "50.9",
    shares: "46.55",
    lender: "0xd1...177",
    tx: "0xae...0c9",
  },
  {
    id: "#4582",
    date: "08/04/25",
    amount: "1.06K",
    shares: "971.86",
    lender: "0xed...14a",
    tx: "0xd5...f2b",
  },
  {
    id: "#6962",
    date: "07/30/25",
    amount: "250.5K",
    shares: "229.43K",
    lender: "0x21...6df",
    tx: "0x20...962",
  },
  {
    id: "#2962",
    date: "07/30/25",
    amount: "40",
    shares: "36.76",
    lender: "0x56...99f",
    tx: "0x0b...2cb",
  },
];

export default function PoolDetail({ pool, onBack }: PoolDetailProps) {
  const [supplyAmount, setSupplyAmount] = useState("0");
  const [collateralAmount, setCollateralAmount] = useState("0");
  const [historyTab, setHistoryTab] = useState("loan-history");
  const [metricsExpanded, setMetricsExpanded] = useState(false);
  const [selectedLoan, setSelectedLoan] = useState<any>(null);

  // Show loan detail if a loan is selected
  if (selectedLoan) {
    return (
      <LoanDetail loan={selectedLoan} onBack={() => setSelectedLoan(null)} />
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b bg-gray-50 px-6 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack} className="p-2">
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-3">
                <span className="text-lg font-semibold">Lend</span>
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">
                  {pool.symbol[0]}
                </div>
                <span className="text-lg">against</span>
                <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-white font-bold text-sm">
                  {pool.pair.split("/")[1][0]}
                </div>
                <span className="text-lg">
                  | Yield:{" "}
                  <span className="text-green-600 font-semibold">
                    {pool.yield.toFixed(2)}%
                  </span>
                </span>
                <span className="text-yellow-500">✨</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-gray-600">My deposit: </span>
              <span className="font-semibold">
                {pool.myDeposit} {pool.symbol}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Supply, Borrow, Info */}
          <div className="space-y-8">
            {/* Tabs for Supply, Borrow, Info */}
            <Tabs defaultValue="supply" className="w-full">
              <TabsList className="grid w-full grid-cols-3 rounded-xl">
                <TabsTrigger value="supply">Supply</TabsTrigger>
                <TabsTrigger value="borrow">Borrow</TabsTrigger>
                <TabsTrigger value="info">Info</TabsTrigger>
              </TabsList>

              {/* Supply Tab */}
              <TabsContent value="supply" className="mt-6">
                <Card className="p-6">
                  <div className="space-y-6">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">
                        Supply amount:
                      </label>
                      <div className="relative">
                        <Input
                          value={supplyAmount}
                          onChange={(e) => setSupplyAmount(e.target.value)}
                          className="pr-20 h-12 text-lg"
                          placeholder="0"
                        />
                        <Button
                          variant="outline"
                          className="absolute right-2 top-1/2 -translate-y-1/2 h-8"
                        >
                          MAX
                        </Button>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        Balance: 0 {pool.symbol}
                      </p>
                    </div>

                    <div className="space-y-4 border-t pt-4">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Supply</span>
                        <span className="font-semibold">
                          +{supplyAmount || "0.00"} {pool.symbol}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-700">Yield</span>
                          <Info className="w-4 h-4 text-gray-400" />
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-green-600 font-semibold">
                            {pool.yield.toFixed(2)}%
                          </span>
                          <span className="text-yellow-500">✨</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-700">Earn / Month</span>
                          <Info className="w-4 h-4 text-gray-400" />
                        </div>
                        <span className="font-semibold">
                          +{supplyAmount || "0.00"} {pool.symbol}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-700">Earn / Year</span>
                          <Info className="w-4 h-4 text-gray-400" />
                        </div>
                        <span className="font-semibold">
                          +{supplyAmount || "0.00"} {pool.symbol}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-700">Rewards</span>
                          <Info className="w-4 h-4 text-gray-400" />
                        </div>
                        <span className="font-semibold">+0.00 SPX</span>
                      </div>
                    </div>

                    <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-lg font-semibold rounded-xl">
                      Accept terms
                    </Button>
                  </div>
                </Card>
              </TabsContent>

              {/* Borrow Tab */}
              <TabsContent value="borrow" className="mt-6">
                <Card className="p-6">
                  <div className="space-y-6">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-2 block">
                        Collateral amount:
                      </label>
                      <div className="relative">
                        <Input
                          value={collateralAmount}
                          onChange={(e) => setCollateralAmount(e.target.value)}
                          className="pr-20 h-12 text-lg"
                          placeholder="0"
                        />
                        <Button
                          variant="outline"
                          className="absolute right-2 top-1/2 -translate-y-1/2 h-8"
                        >
                          MAX
                        </Button>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-gray-500">
                          Max: 0.0000 SPX
                        </span>
                        <div className="w-5 h-5 rounded-full bg-yellow-400 flex items-center justify-center">
                          <span className="text-xs text-white font-bold">
                            S
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 border-t pt-4">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Borrow amount</span>
                        <span className="font-semibold">
                          0.00 {pool.symbol}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Rollover every</span>
                        <span className="font-semibold">30 days</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-700">Interest %</span>
                          <Info className="w-4 h-4 text-gray-400" />
                        </div>
                        <span className="font-semibold">4.29%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Interest est.</span>
                        <span className="font-semibold">0 {pool.symbol}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Fees</span>
                        <span className="font-semibold">
                          0.00 {pool.symbol}
                        </span>
                      </div>
                    </div>

                    <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-lg font-semibold rounded-xl">
                      Accept terms
                    </Button>
                  </div>
                </Card>
              </TabsContent>

              {/* Info Tab */}
              <TabsContent value="info" className="mt-6">
                <Card className="p-6">
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-700">Liquidity</span>
                          <Info className="w-4 h-4 text-gray-400" />
                        </div>
                        <span className="font-semibold">
                          {pool.liquidity} {pool.symbol}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-700">Yield</span>
                          <Info className="w-4 h-4 text-gray-400" />
                        </div>
                        <span className="text-green-600 font-semibold">
                          15.70%
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-700">
                            Collateralization
                          </span>
                          <Info className="w-4 h-4 text-gray-400" />
                        </div>
                        <span className="font-semibold">600%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-700">Loan / SPX</span>
                          <Info className="w-4 h-4 text-gray-400" />
                        </div>
                        <span className="font-semibold">
                          $0.31 {pool.symbol}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-700">SPX Price</span>
                          <Info className="w-4 h-4 text-gray-400" />
                        </div>
                        <span className="font-semibold">
                          $1.88 {pool.symbol}
                        </span>
                      </div>
                    </div>

                    {/* Collapsible Metrics Section */}
                    <div className="border-t pt-4">
                      <button
                        className="flex items-center justify-between w-full mb-4 hover:text-gray-600 transition-colors"
                        onClick={() => setMetricsExpanded(!metricsExpanded)}
                      >
                        <h3 className="font-semibold text-lg">Metrics</h3>
                        <ChevronDown
                          className={`w-5 h-5 text-gray-400 transition-transform ${
                            metricsExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {metricsExpanded && (
                        <div className="space-y-6">
                          <div>
                            <h4 className="font-medium mb-3">
                              Collateral info
                            </h4>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="text-gray-600">
                                    Collateralization
                                  </span>
                                  <Info className="w-4 h-4 text-gray-400" />
                                </div>
                                <span>600%</span>
                              </div>
                              <div className="flex justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="text-gray-600">
                                    Loan / SPX
                                  </span>
                                  <Info className="w-4 h-4 text-gray-400" />
                                </div>
                                <span>$0.31</span>
                              </div>
                              <div className="flex justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="text-gray-600">
                                    SPX Price
                                  </span>
                                  <Info className="w-4 h-4 text-gray-400" />
                                </div>
                                <span>$1.88</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-medium mb-3">Pool info</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="text-gray-600">
                                    Interest earned
                                  </span>
                                  <Info className="w-4 h-4 text-gray-400" />
                                </div>
                                <span>+13.07K {pool.symbol}</span>
                              </div>
                              <div className="flex justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="text-gray-600">
                                    Pool utilization
                                  </span>
                                  <Info className="w-4 h-4 text-gray-400" />
                                </div>
                                <span>30.10%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Side - Chart */}
          <div>
            <Card className="p-6 h-full">
              <div className="mb-4">
                <Tabs defaultValue="liquidity" className="w-full">
                  <TabsList className="grid w-full grid-cols-5 rounded-xl">
                    <TabsTrigger value="liquidity">Liquidity</TabsTrigger>
                    <TabsTrigger value="debt">Debt</TabsTrigger>
                    <TabsTrigger value="health">Health</TabsTrigger>
                    <TabsTrigger value="chart">Chart</TabsTrigger>
                    <TabsTrigger value="history">History</TabsTrigger>
                  </TabsList>
                  <TabsContent value="liquidity" className="mt-6">
                    <div className="text-center py-8">
                      <p className="text-gray-500 mb-4">
                        Liquidity: 367K {pool.symbol} • Yield: 20%
                      </p>
                      <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                        <div className="text-gray-400">
                          <svg width="300" height="150" viewBox="0 0 300 150">
                            <polyline
                              fill="none"
                              stroke="#10b981"
                              strokeWidth="2"
                              points="0,100 50,95 100,80 150,75 200,65 250,40 300,30"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="debt" className="mt-6">
                    <div className="text-center py-8">
                      <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                        <span className="text-gray-500">Debt Chart</span>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="health" className="mt-6">
                    <div className="text-center py-8">
                      <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                        <span className="text-gray-500">Health Chart</span>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="chart" className="mt-6">
                    <div className="text-center py-8">
                      <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                        <span className="text-gray-500">General Chart</span>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="history" className="mt-6">
                    <div className="text-center py-8">
                      <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                        <span className="text-gray-500">History Chart</span>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </Card>
          </div>
        </div>

        {/* Bottom Section - Loan History, Deposits, Withdrawals */}
        <div className="mt-8">
          <Tabs
            value={historyTab}
            onValueChange={setHistoryTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-3 rounded-xl max-w-md">
              <TabsTrigger value="loan-history">Loan History</TabsTrigger>
              <TabsTrigger value="deposits">Deposits</TabsTrigger>
              <TabsTrigger value="withdrawals">Withdrawals</TabsTrigger>
            </TabsList>

            <TabsContent value="loan-history" className="mt-6">
              <Card className="overflow-hidden">
                <div className="p-6 border-b">
                  <div className="grid grid-cols-5 gap-4 text-sm font-medium text-gray-600">
                    <div>Loan History</div>
                    <div>Amount</div>
                    <div>APR</div>
                    <div>Date</div>
                    <div>Status</div>
                  </div>
                </div>
                <div className="divide-y">
                  {LOAN_HISTORY.map((loan, idx) => (
                    <div
                      key={idx}
                      className="p-6 grid grid-cols-5 gap-4 hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() =>
                        setSelectedLoan({
                          id: loan.id,
                          amount: loan.amount,
                          borrowAmount: loan.borrowAmount,
                          apr: loan.apr,
                          date: loan.date,
                          status: loan.status,
                        })
                      }
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-gray-600">{loan.id}</span>
                        <span className="font-medium">{loan.amount}</span>
                        <div className="w-5 h-5 rounded-full bg-yellow-400 flex items-center justify-center">
                          <span className="text-xs text-white font-bold">
                            S
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>{loan.borrowAmount}</span>
                        <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                          <span className="text-xs text-white font-bold">
                            U
                          </span>
                        </div>
                      </div>
                      <div>{loan.apr.toFixed(2)}%</div>
                      <div>{loan.date}</div>
                      <div>
                        <Badge
                          className={`rounded-full ${
                            loan.status === "On time"
                              ? "bg-green-100 text-green-800 hover:bg-green-100"
                              : "bg-gray-100 text-gray-800 hover:bg-gray-100"
                          }`}
                        >
                          {loan.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="deposits" className="mt-6">
              <Card className="overflow-hidden">
                <div className="p-6 border-b">
                  <div className="grid grid-cols-5 gap-4 text-sm font-medium text-gray-600">
                    <div>Deposits</div>
                    <div>Amount</div>
                    <div>Shares</div>
                    <div>Lender</div>
                    <div>Tx</div>
                  </div>
                </div>
                <div className="divide-y">
                  {DEPOSITS.map((deposit, idx) => (
                    <div
                      key={idx}
                      className="p-6 grid grid-cols-5 gap-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-gray-600">{deposit.id}</span>
                        <span className="font-medium">{deposit.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>{deposit.amount}</span>
                        <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                          <span className="text-xs text-white font-bold">
                            U
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>{deposit.shares}</span>
                        <div className="w-5 h-5 rounded-full bg-yellow-400 flex items-center justify-center">
                          <span className="text-xs text-white font-bold">
                            🔊
                          </span>
                        </div>
                      </div>
                      <div>
                        <a
                          href="#"
                          className="text-blue-600 hover:underline inline-flex items-center gap-1"
                        >
                          {deposit.lender} <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <div>
                        <a
                          href="#"
                          className="text-blue-600 hover:underline inline-flex items-center gap-1"
                        >
                          {deposit.tx} <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="withdrawals" className="mt-6">
              <Card className="overflow-hidden">
                <div className="p-6 border-b">
                  <div className="grid grid-cols-5 gap-4 text-sm font-medium text-gray-600">
                    <div>Withdrawals</div>
                    <div>Amount</div>
                    <div>Shares</div>
                    <div>Lender</div>
                    <div>Tx</div>
                  </div>
                </div>
                <div className="divide-y">
                  {WITHDRAWALS.map((withdrawal, idx) => (
                    <div
                      key={idx}
                      className="p-6 grid grid-cols-5 gap-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-gray-600">{withdrawal.id}</span>
                        <span className="font-medium">{withdrawal.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>{withdrawal.amount}</span>
                        <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                          <span className="text-xs text-white font-bold">
                            U
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>{withdrawal.shares}</span>
                        <div className="w-5 h-5 rounded-full bg-yellow-400 flex items-center justify-center">
                          <span className="text-xs text-white font-bold">
                            🔊
                          </span>
                        </div>
                      </div>
                      <div>
                        <a
                          href="#"
                          className="text-blue-600 hover:underline inline-flex items-center gap-1"
                        >
                          {withdrawal.lender}{" "}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <div>
                        <a
                          href="#"
                          className="text-blue-600 hover:underline inline-flex items-center gap-1"
                        >
                          {withdrawal.tx} <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
