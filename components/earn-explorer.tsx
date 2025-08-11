"use client";

import { useMemo, useState } from "react";
import { Search, ChevronRight, Plus } from "lucide-react";
import PoolDetail from "./pool-detail";
import LoanDetail from "./loan-detail";
import PairDetail from "./pair-detail";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Pool data structure
type Pool = {
  asset: "USDC" | "BTC" | "WETH" | "FUEL";
  symbol: string;
  name: string;
  pair: string;
  liquidity: string;
  debt: string;
  yield: number;
  myDeposit: string;
  logo?: string;
};

// Pair data structure
type PairData = {
  collateralToken: string;
  collateralName: string;
  pair: string;
  liquidity: string;
  volume: string;
  apy: number;
  logo?: string;
};

// Loan data structure
type LoanData = {
  id: string;
  collateral: string;
  amount: string;
  apr: number;
  duration: string;
  date: string;
  status: "Active" | "Past";
  logo?: string;
};

// Sample pool data
const POOLS: Pool[] = [
  // USDC pools
  {
    asset: "USDC",
    symbol: "USDC",
    name: "USD Coin",
    pair: "USDC/SPX",
    liquidity: "367.10K",
    debt: "110.49K",
    yield: 20.36,
    myDeposit: "0.00",
  },
  {
    asset: "USDC",
    symbol: "USDC",
    name: "USD Coin",
    pair: "USDC/MASA",
    liquidity: "344.37K",
    debt: "314.15K",
    yield: 76.99,
    myDeposit: "0.00",
  },
  // BTC pools
  {
    asset: "BTC",
    symbol: "BTC",
    name: "Bitcoin",
    pair: "BTC/USDC",
    liquidity: "$1.45B",
    debt: "$32.10M",
    yield: 6.12,
    myDeposit: "0.00",
  },
  {
    asset: "BTC",
    symbol: "BTC",
    name: "Bitcoin",
    pair: "BTC/WETH",
    liquidity: "$820.10M",
    debt: "$12.40M",
    yield: 4.85,
    myDeposit: "0.00",
  },
  // WETH pools
  {
    asset: "WETH",
    symbol: "WETH",
    name: "Wrapped Ethereum",
    pair: "WETH/USDC",
    liquidity: "$2.31B",
    debt: "$101.90M",
    yield: 12.34,
    myDeposit: "0.00",
  },
  {
    asset: "WETH",
    symbol: "WETH",
    name: "Wrapped Ethereum",
    pair: "WETH/BTC",
    liquidity: "$640.55M",
    debt: "$22.15M",
    yield: 8.92,
    myDeposit: "0.00",
  },
  // FUEL pools
  {
    asset: "FUEL",
    symbol: "FUEL",
    name: "FUEL",
    pair: "FUEL/USDC",
    liquidity: "$210.40M",
    debt: "$8.10M",
    yield: 18.21,
    myDeposit: "0.00",
  },
  {
    asset: "FUEL",
    symbol: "FUEL",
    name: "FUEL",
    pair: "FUEL/WETH",
    liquidity: "$94.20M",
    debt: "$3.40M",
    yield: 14.05,
    myDeposit: "0.00",
  },
];

// Sample pair data based on reference image
const PAIRS: PairData[] = [
  {
    collateralToken: "PRIME",
    collateralName: "PRIME",
    pair: "PRIME/USDC",
    liquidity: "$10001.23B",
    volume: "$14.13M",
    apy: 7.91,
  },
  {
    collateralToken: "WETH",
    collateralName: "Wrapped Ethereum",
    pair: "WETH/USDC",
    liquidity: "$51.65B",
    volume: "$82.99K",
    apy: 70.12,
  },
  {
    collateralToken: "BEAM",
    collateralName: "BEAM",
    pair: "BEAM/USDC",
    liquidity: "$10.31B",
    volume: "$118M",
    apy: 24.44,
  },
  {
    collateralToken: "JESUS",
    collateralName: "JESUS",
    pair: "JESUS/USDC",
    liquidity: "$1.60B",
    volume: "$1.88M",
    apy: 33.14,
  },
  {
    collateralToken: "RLB",
    collateralName: "RLB",
    pair: "RLB/USDC",
    liquidity: "$1.20B",
    volume: "$164.94K",
    apy: 35.21,
  },
  {
    collateralToken: "WBTC",
    collateralName: "Wrapped Bitcoin",
    pair: "WBTC/USDC",
    liquidity: "$1.13B",
    volume: "$24.90K",
    apy: 6.47,
  },
];

// Sample loan data based on reference image
const LOANS: LoanData[] = [
  {
    id: "#4139",
    collateral: "7.40 WETH",
    amount: "20.93M",
    apr: 29.5,
    duration: "30 days",
    date: "07/21/25",
    status: "Active",
  },
  {
    id: "#4127",
    collateral: "165.03M MASA",
    amount: "200.09",
    apr: 60.0,
    duration: "30 days",
    date: "07/20/25",
    status: "Active",
  },
  {
    id: "#4191",
    collateral: "70.10M MASA",
    amount: "90.59",
    apr: 82.5,
    duration: "30 days",
    date: "08/08/25",
    status: "Active",
  },
  {
    id: "#4158",
    collateral: "0.99 xFT-V2T2",
    amount: "0.99",
    apr: 10.0,
    duration: "30 days",
    date: "07/26/25",
    status: "Active",
  },
  {
    id: "#4145",
    collateral: "97.00M MASA",
    amount: "561.88K",
    apr: 60.0,
    duration: "30 days",
    date: "07/23/25",
    status: "Past",
  },
];

export default function EarnExplorer() {
  const [tab, setTab] = useState<string>("pools");
  const [query, setQuery] = useState<string>("");
  const [loanStatusFilter, setLoanStatusFilter] = useState<string>("active");
  const [selectedAsset, setSelectedAsset] = useState<
    "USDC" | "BTC" | "WETH" | "FUEL"
  >("USDC");
  const [selectedPool, setSelectedPool] = useState<Pool | null>(null);
  const [selectedLoan, setSelectedLoan] = useState<any>(null);
  const [selectedPair, setSelectedPair] = useState<PairData | null>(null);

  // Filter pools based on selected asset and search
  const filteredPools = useMemo(() => {
    const q = query.trim().toLowerCase();
    const byAsset = POOLS.filter((pool) => pool.asset === selectedAsset);
    if (!q) return byAsset;
    return byAsset.filter((pool) =>
      [pool.symbol, pool.name, pool.pair].some((v) =>
        v.toLowerCase().includes(q)
      )
    );
  }, [query, selectedAsset]);

  // Filter pairs based on search
  const filteredPairs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PAIRS;
    return PAIRS.filter((pair) =>
      [pair.collateralToken, pair.collateralName, pair.pair].some((v) =>
        v.toLowerCase().includes(q)
      )
    );
  }, [query]);

  // Filter loans based on status
  const filteredLoans = useMemo(() => {
    const q = query.trim().toLowerCase();
    let filtered = LOANS;

    if (loanStatusFilter === "active") {
      filtered = filtered.filter((loan) => loan.status === "Active");
    } else if (loanStatusFilter === "past") {
      filtered = filtered.filter((loan) => loan.status === "Past");
    }

    if (q) {
      filtered = filtered.filter((loan) =>
        [loan.id, loan.collateral].some((v) => v.toLowerCase().includes(q))
      );
    }

    return filtered;
  }, [query, loanStatusFilter]);

  // Show loan detail if a loan is selected
  if (selectedLoan) {
    return (
      <LoanDetail loan={selectedLoan} onBack={() => setSelectedLoan(null)} />
    );
  }

  // Show pair detail if selected
  if (selectedPair) {
    return (
      <PairDetail pair={selectedPair} onBack={() => setSelectedPair(null)} />
    );
  }

  // Show pool detail if a pool is selected
  if (selectedPool) {
    return (
      <PoolDetail pool={selectedPool} onBack={() => setSelectedPool(null)} />
    );
  }

  return (
    <div className="sticky top-24 w-full">
      <div className="mx-auto w-full max-w-6xl rounded-2xl border bg-gray-50 p-4 md:p-6 shadow-sm">
        <Tabs
          value={tab}
          onValueChange={(v) => {
            setTab(v);
            setQuery(""); // Reset search when switching tabs
          }}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-3 rounded-xl">
            <TabsTrigger value="pools">Pools</TabsTrigger>
            <TabsTrigger value="pairs">Pairs</TabsTrigger>
            <TabsTrigger value="loans">Loans</TabsTrigger>
          </TabsList>

          {/* POOLS TAB */}
          <TabsContent value="pools" className="pt-6">
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  className={`rounded-full border ${
                    selectedAsset === "USDC"
                      ? "border-primary text-primary"
                      : "border-gray-200 text-gray-900"
                  } hover:border-primary hover:bg-primary/5`}
                  onClick={() => setSelectedAsset("USDC")}
                >
                  <div className="w-4 h-4 rounded-full bg-blue-500 mr-2"></div>
                  USDC
                </Button>
                <Button
                  variant="outline"
                  className={`rounded-full border ${
                    selectedAsset === "BTC"
                      ? "border-primary text-primary"
                      : "border-gray-200 text-gray-900"
                  } hover:border-primary hover:bg-primary/5`}
                  onClick={() => setSelectedAsset("BTC")}
                >
                  <div className="w-4 h-4 rounded-full bg-orange-500 mr-2"></div>
                  BTC
                </Button>
                <Button
                  variant="outline"
                  className={`rounded-full border ${
                    selectedAsset === "WETH"
                      ? "border-primary text-primary"
                      : "border-gray-200 text-gray-900"
                  } hover:border-primary hover:bg-primary/5`}
                  onClick={() => setSelectedAsset("WETH")}
                >
                  <div className="w-4 h-4 rounded-full bg-gray-700 mr-2"></div>
                  WETH
                </Button>
                <Button
                  variant="outline"
                  className={`rounded-full border ${
                    selectedAsset === "FUEL"
                      ? "border-primary text-primary"
                      : "border-gray-200 text-gray-900"
                  } hover:border-primary hover:bg-primary/5`}
                  onClick={() => setSelectedAsset("FUEL")}
                >
                  <div className="w-4 h-4 rounded-full bg-green-600 mr-2"></div>
                  FUEL
                </Button>
              </div>
              <div className="relative ml-auto w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search..."
                  className="pl-9 rounded-xl"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" className="rounded-xl ml-2">
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <div className="rounded-xl border bg-white">
              {/* Header */}
              <div className="grid grid-cols-6 gap-4 p-4 border-b text-sm font-medium text-gray-600">
                <div>Pair</div>
                <div>Liquidity</div>
                <div>Debt</div>
                <div>Yield</div>
                <div className="flex items-center gap-1">
                  My deposit
                  <ChevronRight className="h-4 w-4" />
                </div>
                <div></div>
              </div>

              {/* Pool rows */}
              <ScrollArea className="h-[400px]">
                {filteredPools.map((pool, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-6 gap-4 p-4 border-b hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => setSelectedPool(pool)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2">
                        <div className="w-6 h-6 rounded-full bg-yellow-400 border-2 border-white"></div>
                        <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-white"></div>
                      </div>
                      <span className="font-medium">{pool.pair}</span>
                    </div>
                    <div className="flex items-center">
                      <span>{pool.liquidity}</span>
                    </div>
                    <div className="flex items-center">
                      <span>{pool.debt}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-green-600 font-semibold">
                        {pool.yield.toFixed(2)}%
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span>{pool.myDeposit}</span>
                    </div>
                    <div className="flex items-center justify-end">
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </ScrollArea>
            </div>
          </TabsContent>

          {/* PAIRS TAB */}
          <TabsContent value="pairs" className="pt-6">
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                className="rounded-full border border-primary text-primary hover:bg-primary/5"
              >
                Tokens
              </Button>
              <div className="relative ml-auto w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search..."
                  className="pl-9 rounded-xl"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="rounded-xl border bg-white">
              {/* Header */}
              <div className="grid grid-cols-5 gap-4 p-4 border-b text-sm font-medium text-gray-600">
                <div>Collateral Token</div>
                <div>Pair</div>
                <div className="flex items-center gap-1">
                  Liquidity
                  <ChevronRight className="h-4 w-4" />
                </div>
                <div>Volume</div>
                <div>APY</div>
              </div>

              {/* Pair rows */}
              <ScrollArea className="h-[400px]">
                {filteredPairs.map((pair, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-5 gap-4 p-4 border-b hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => setSelectedPair(pair)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 flex items-center justify-center text-white font-bold text-sm">
                        {pair.collateralToken[0]}
                      </div>
                      <span className="font-medium">
                        {pair.collateralToken}
                      </span>
                    </div>
                    <div>{pair.pair}</div>
                    <div>{pair.liquidity}</div>
                    <div>{pair.volume}</div>
                    <div className="text-green-600 font-semibold">
                      {pair.apy.toFixed(2)}%
                    </div>
                    <div className="flex items-center justify-end">
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </ScrollArea>
            </div>
          </TabsContent>

          {/* LOANS TAB */}
          <TabsContent value="loans" className="pt-6">
            {/* Sub navigation */}
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                className="rounded-full border border-primary text-primary hover:bg-primary/5"
              >
                Tokens
              </Button>
              <div className="flex gap-2 ml-auto">
                <Button
                  variant="outline"
                  className={`rounded-full border hover:border-primary hover:bg-primary/5 ${
                    loanStatusFilter === "active"
                      ? "border-primary text-primary"
                      : "border-gray-200 text-gray-900"
                  }`}
                  onClick={() => setLoanStatusFilter("active")}
                >
                  Active
                </Button>
                <Button
                  variant="outline"
                  className={`rounded-full border hover:border-primary hover:bg-primary/5 ${
                    loanStatusFilter === "past"
                      ? "border-primary text-primary"
                      : "border-gray-200 text-gray-900"
                  }`}
                  onClick={() => setLoanStatusFilter("past")}
                >
                  Past
                </Button>
              </div>
              <div className="relative w-full sm:w-72 ml-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search..."
                  className="pl-9 rounded-xl"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="rounded-xl border bg-white">
              {/* Header */}
              <div className="grid grid-cols-6 gap-4 p-4 border-b text-sm font-medium text-gray-600">
                <div>Loan collateral</div>
                <div className="flex items-center gap-1">
                  Amount
                  <ChevronRight className="h-4 w-4" />
                </div>
                <div>APR</div>
                <div>Duration</div>
                <div>Date</div>
                <div>Status</div>
              </div>

              {/* Loan rows */}
              <ScrollArea className="h-[400px]">
                {filteredLoans.map((loan, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-6 gap-4 p-4 border-b hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() =>
                      setSelectedLoan({
                        id: loan.id,
                        amount: loan.collateral,
                        borrowAmount: loan.amount,
                        apr: loan.apr,
                        date: loan.date,
                        status: loan.status,
                      })
                    }
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600">{loan.id}</span>
                      <span className="font-medium">{loan.collateral}</span>
                    </div>
                    <div className="flex items-center">
                      <span>{loan.amount}</span>
                    </div>
                    <div>{loan.apr.toFixed(2)}%</div>
                    <div>{loan.duration}</div>
                    <div>{loan.date}</div>
                    <div>
                      <Badge
                        className={`rounded-full ${
                          loan.status === "Active"
                            ? "bg-green-100 text-green-800 hover:bg-green-100"
                            : "bg-gray-100 text-gray-800 hover:bg-gray-100"
                        }`}
                      >
                        {loan.status === "Active" ? "On time" : "Complete"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-end">
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </ScrollArea>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
