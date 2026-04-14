import { TrendingUp, TrendingDown } from "lucide-react";
import Button from "./Button";
import Card from "./Card";
import Section from "./Section";
import { mockMarkets } from "../data/mockData";

export default function Markets() {
  return (
    <Section id="markets" background="gray">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-6">Live Markets</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Stay updated with real-time market data and trends
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockMarkets.map((stock) => (
          <Card hover key={stock.symbol} className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold">{stock.symbol}</h3>
                <p className="text-gray-600 text-sm">{stock.name}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">${stock.price}</p>
                <div className={`flex items-center ${stock.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {stock.change >= 0 ? (
                    <TrendingUp className="w-4 h-4 mr-1" />
                  ) : (
                    <TrendingDown className="w-4 h-4 mr-1" />
                  )}
                  <span className="font-semibold">{stock.change >= 0 ? '+' : ''}{stock.change}%</span>
                </div>
              </div>
            </div>
            <Button variant="primary" size="sm" className="w-full">
              Trade {stock.symbol}
            </Button>
          </Card>
        ))}
      </div>
    </Section>
  );
}
