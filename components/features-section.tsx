import { Clock, Sliders, Share2, CheckCircle, X } from "lucide-react";

const features = [
  {
    icon: X,
    title: "DeFi cash advance",
    description:
      "StarLend enables time-based loans for 1-30 days, with any token as collateral & no margin liquidations.",
  },
  {
    icon: Clock,
    title: "Time-based repayment",
    description:
      "StarLend loans do not use a price oracle. Borrowers can only be liquidated if they don't repay their loan on time.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="earn" className="py-12 md:py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-gray-600 mb-2">Borrow & Lend</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Use Any Ethereum Asset
          </h2>
        </div>

        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="text-center justify-center">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <feature.icon className="h-6 w-6 text-[rgb(27,158,238)]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
