"use client";

import { useState } from "react";
import { ArrowLeft, Info, ExternalLink, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type LoanDetailProps = {
  loan: {
    id: string;
    amount: string;
    borrowAmount: string;
    apr: number;
    date: string;
    status: string;
  };
  onBack: () => void;
};

// Sample loan activity data
const LOAN_ACTIVITY = [
  {
    status: "Funded",
    date: "08/08/25",
    principal: "-",
    interest: "-",
    outstanding: "6.59K USDC",
    transaction: "0x3eba...001",
  },
];

export default function LoanDetail({ loan, onBack }: LoanDetailProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b bg-gray-50 px-6 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button variant="ghost" onClick={onBack} className="p-2">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <span className="text-gray-600">Back</span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Loan {loan.id}: {loan.status}
            </h1>
          </div>

          {/* Top Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Amount Card */}
            <Card className="p-6">
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {loan.borrowAmount} USDC
              </div>
              <div className="text-gray-600 mb-2">
                Requested by{" "}
                <a
                  href="#"
                  className="text-blue-600 hover:underline inline-flex items-center gap-1"
                >
                  0xc3...937 <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </Card>

            {/* APY Card */}
            <Card className="p-6">
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {loan.apr.toFixed(2)} %
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span>APY (fixed)</span>
                <Info className="w-4 h-4" />
              </div>
            </Card>

            {/* Collateral Card */}
            <Card className="p-6">
              <div className="text-3xl font-bold text-gray-900 mb-2 inline-flex items-center gap-2">
                21.89K SPX
                <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center">
                  <span className="text-xs text-white font-bold">S</span>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span>Collateral</span>
                <div className="w-4 h-4 text-red-500">⚠</div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Borrower Information */}
          <div>
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-6">
                Borrower information
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-4">Verifications</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 text-blue-500">💎</div>
                      <div className="flex items-center gap-2">
                        <span>Cred Score</span>
                        <Info className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                    <div className="w-20 h-6 bg-gray-200 rounded"></div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <a
                    href="#"
                    className="text-blue-600 hover:underline inline-flex items-center gap-1"
                  >
                    View borrower activity on teller{" "}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Side - Loan Details */}
          <div>
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-6">Loan details</h2>

              <div className="grid grid-cols-2 gap-8">
                {/* Terms Column */}
                <div>
                  <h3 className="font-medium mb-4">Terms</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-700">Amount</span>
                        <Info className="w-4 h-4 text-gray-400" />
                      </div>
                      <span className="font-medium">
                        {loan.borrowAmount} USDC
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-700">APY</span>
                        <Info className="w-4 h-4 text-gray-400" />
                      </div>
                      <span className="font-medium">
                        {loan.apr.toFixed(2)}%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-700">Duration</span>
                        <Info className="w-4 h-4 text-gray-400" />
                      </div>
                      <span className="font-medium">30 days</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-700">Payment cycle</span>
                        <Info className="w-4 h-4 text-gray-400" />
                      </div>
                      <span className="font-medium">30 days</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-700">Due date</span>
                        <Info className="w-4 h-4 text-gray-400" />
                      </div>
                      <span className="font-medium">09/07/25</span>
                    </div>
                  </div>
                </div>

                {/* Pending Payments Column */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium">Pending Payments (1)</h3>
                    <span className="text-sm text-gray-500">Due</span>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">6.92K USDC</span>
                      <span className="text-sm text-gray-500">09/07/25</span>
                    </div>
                    <div className="mt-6">
                      <div className="text-2xl font-bold text-green-600 mb-1">
                        332.25 USDC
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <span className="text-sm">Projected earnings</span>
                        <Info className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Add to Calendar */}
              <div className="mt-8 pt-6 border-t text-center">
                <a
                  href="#"
                  className="text-blue-600 hover:underline inline-flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  Add reminder to calendar <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Countdown */}
              <div className="mt-6 text-center text-sm text-gray-500">
                Loan is up for liquidation in:{" "}
                <span className="font-medium">
                  26 days • 17 hrs • 22 mins • 15 secs
                </span>
              </div>
            </Card>
          </div>
        </div>

        {/* Loan Activity Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Loan activity
          </h2>

          <Card className="overflow-hidden">
            <div className="p-6 border-b">
              <div className="grid grid-cols-6 gap-4 text-sm font-medium text-gray-600">
                <div className="flex items-center gap-2">
                  <span>Status</span>
                  <Info className="w-4 h-4" />
                </div>
                <div className="flex items-center gap-2">
                  <span>Date</span>
                  <Info className="w-4 h-4" />
                </div>
                <div className="flex items-center gap-2">
                  <span>Principal</span>
                  <Info className="w-4 h-4" />
                </div>
                <div className="flex items-center gap-2">
                  <span>Interest</span>
                  <Info className="w-4 h-4" />
                </div>
                <div className="flex items-center gap-2">
                  <span>Outstanding</span>
                  <Info className="w-4 h-4" />
                </div>
                <div>Transaction</div>
              </div>
            </div>
            <div className="divide-y">
              {LOAN_ACTIVITY.map((activity, idx) => (
                <div
                  key={idx}
                  className="p-6 grid grid-cols-6 gap-4 hover:bg-gray-50 transition-colors"
                >
                  <div>
                    <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">
                      {activity.status}
                    </Badge>
                  </div>
                  <div>{activity.date}</div>
                  <div>{activity.principal}</div>
                  <div>{activity.interest}</div>
                  <div>{activity.outstanding}</div>
                  <div>
                    <a
                      href="#"
                      className="text-blue-600 hover:underline inline-flex items-center gap-1"
                    >
                      {activity.transaction}{" "}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
