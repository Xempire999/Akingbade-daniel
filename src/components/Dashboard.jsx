import { TrendingUp, DollarSign, PieChart, BarChart3 } from "lucide-react";
import Button from "./Button";
import Card from "./Card";
import Section from "./Section";
import { mockPortfolio } from "../data/mockData";

export default function Dashboard() {
  return (
    <Section id="dashboard" background="gradient" className="text-center min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Welcome to TradeHub
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">
          Your gateway to smart investing and portfolio management
        </p>
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="text-center p-6">
            <DollarSign className="w-12 h-12 mx-auto mb-4 text-emerald-500" />
            <h3 className="text-2xl font-bold mb-2">${mockPortfolio.balance.toLocaleString()}</h3>
            <p className="text-gray-600">Portfolio Balance</p>
            <div className="flex items-center justify-center mt-2">
              <TrendingUp className="w-4 h-4 text-emerald-500 mr-1" />
              <span className="text-emerald-500 font-semibold">+{mockPortfolio.change}%</span>
            </div>
          </Card>
          <Card className="text-center p-6">
            <PieChart className="w-12 h-12 mx-auto mb-4 text-teal-500" />
            <h3 className="text-2xl font-bold mb-2">{mockPortfolio.holdings.length}</h3>
            <p className="text-gray-600">Holdings</p>
          </Card>
          <Card className="text-center p-6">
            <BarChart3 className="w-12 h-12 mx-auto mb-4 text-cyan-500" />
            <h3 className="text-2xl font-bold mb-2">24/7</h3>
            <p className="text-gray-600">Market Access</p>
          </Card>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="secondary" size="lg">
            Start Trading
          </Button>
          <Button variant="outline" size="lg">
            View Portfolio
          </Button>
        </div>
      </div>
    </Section>
  );
}
