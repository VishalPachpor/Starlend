"use client";

import Link from "next/link";
import { ChevronDown, Plus, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  return (
    <header className="relative z-50 px-6 py-3 bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
        {/* Brand */}
        <Link href="/" className="flex items-center space-x-2 text-gray-900">
          <span className="text-xl font-bold">StarLend</span>
        </Link>

        {/* Middle navigation: Earn / Borrow */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/earn"
            className="text-gray-700 hover:text-[rgb(27,158,238)]"
          >
            Earn
          </Link>
          <Link
            href="/borrow"
            className="text-gray-700 hover:text-[rgb(27,158,238)]"
          >
            Borrow
          </Link>
        </nav>

        {/* Right controls: Network dropdown + Connect Wallet */}
        <div className="hidden md:flex items-center gap-3 ml-auto">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-10 rounded-xl px-3">
                <span className="mr-2 inline-block h-5 w-5 rounded-full bg-gray-800" />
                <span className="mr-1">Ethereum</span>
                <ChevronDown className="h-4 w-4 opacity-70" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-xl">
              <DropdownMenuLabel>Networks</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <span className="mr-2 inline-block h-5 w-5 rounded-full bg-gray-800" />
                Ethereum
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span className="mr-2 inline-block h-5 w-5 rounded-full bg-[#7b3fe4]" />
                Polygon
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span className="mr-2 inline-block h-5 w-5 rounded-full bg-[#2d3748]" />
                Arbitrum One
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span className="mr-2 inline-block h-5 w-5 rounded-full bg-[#0052ff]" />
                Base
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Plus className="h-4 w-4 mr-2" /> Add network
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button className="rounded-xl h-10 px-4 bg-[rgb(27,158,238)] hover:bg-[rgb(17,138,218)]">
            <Wallet className="mr-2 h-4 w-4" /> Connect Wallet
          </Button>
        </div>
      </div>
    </header>
  );
}
