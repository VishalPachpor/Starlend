"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "How does borrowing work?",
    answer:
      "StarLend enables time-based loans for 1-30 days, with any ERC20 or NFT as collateral & no margin call liquidations. When a loan is accepted, the collateral is transferred into a new, isolated escrow vault. In the same transaction, the lending token is transferred from the lender to the borrower. StarLend loans cannot be liquidated based on price fluctuations. As long as the loan is repaid, the collateral is safe.",
  },
  {
    question: "How does lending work?",
    answer:
      "Lenders can provide liquidity to earn yield on their assets. When you lend, your tokens are used to fulfill borrowing requests, and you earn interest based on the loan terms.",
  },
  {
    question: "Are there risks?",
    answer:
      "While StarLend eliminates price-based liquidation risks, there are still smart contract risks and the risk that borrowers may not repay their loans on time.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-12 md:py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <p className="text-[rgb(27,158,238)] mb-2">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Still have
              <br />
              questions?
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full py-4 flex items-center justify-between text-left"
                >
                  <h3 className="text-lg font-bold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="h-6 w-6 text-gray-700 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-6 w-6 text-gray-700 flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="pb-4">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
