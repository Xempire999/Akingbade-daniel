import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import Card from "./Card";
import Section from "./Section";
import { mockPortfolio } from "../data/mockData";

export default function Portfolio() {
  return (
    <Section id="portfolio">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-6">Your Portfolio</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Track your investments and monitor performance
        </p>
      </div>
      <div className="grid lg:grid-cols-3 gap-8 mb-8">
        <Card className="lg:col-span-1 p-6">
          <Wallet className="w-12 h-12 mx-auto mb-4 text-emerald-500" />
          <h3 className="text-2xl font-bold mb-2 text-center">${mockPortfolio.balance.toLocaleString()}</h3>
          <p className="text-gray-600 text-center mb-4">Total Balance</p>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Cash</span>
              <span className="font-semibold">$2,500.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Invested</span>
              <span className="font-semibold">$12,920.50</span>
            </div>
          </div>
        </Card>
        <Card className="lg:col-span-2 p-6">
          <h3 className="text-xl font-bold mb-6">Holdings</h3>
          <div className="space-y-4">
            {mockPortfolio.holdings.map((holding) => (
              <div key={holding.symbol} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-bold">{holding.symbol}</h4>
                  <p className="text-gray-600 text-sm">{holding.name}</p>
                  <p className="text-gray-600 text-sm">{holding.shares} shares</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">${(holding.price * holding.shares).toLocaleString()}</p>
                  <div className={`flex items-center ${holding.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {holding.change >= 0 ? (
                      <TrendingUp className="w-4 h-4 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 mr-1" />
                    )}
                    <span className="font-semibold">{holding.change >= 0 ? '+' : ''}{holding.change}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Section>
  );
}
