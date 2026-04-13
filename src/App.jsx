import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Button from "./components/Button";
import Card from "./components/Card";
import Section from "./components/Section";
import { TrendingUp, TrendingDown, DollarSign, PieChart, BarChart3, Wallet } from "lucide-react";

// Mock data for demonstration
const mockPortfolio = {
  balance: 15420.50,
  change: 2.4,
  holdings: [
    { symbol: "AAPL", name: "Apple Inc.", shares: 50, price: 175.43, change: 1.2 },
    { symbol: "GOOGL", name: "Alphabet Inc.", shares: 25, price: 142.56, change: -0.8 },
    { symbol: "MSFT", name: "Microsoft Corp.", shares: 30, price: 378.85, change: 2.1 },
    { symbol: "TSLA", name: "Tesla Inc.", shares: 15, price: 248.42, change: -1.5 }
  ]
};

const mockMarkets = [
  { symbol: "AAPL", name: "Apple Inc.", price: 175.43, change: 1.2 },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 142.56, change: -0.8 },
  { symbol: "MSFT", name: "Microsoft Corp.", price: 378.85, change: 2.1 },
  { symbol: "TSLA", name: "Tesla Inc.", price: 248.42, change: -1.5 },
  { symbol: "NVDA", name: "NVIDIA Corp.", price: 875.28, change: 3.7 },
  { symbol: "AMZN", name: "Amazon.com Inc.", price: 155.89, change: 0.9 }
];

// Hero/Dashboard Section
const Dashboard = () => (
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

// Markets Section
const Markets = () => (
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

// Portfolio Section
const Portfolio = () => (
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

// Trade Section
const Trade = () => {
  const [selectedStock, setSelectedStock] = useState("AAPL");
  const [orderType, setOrderType] = useState("buy");
  const [quantity, setQuantity] = useState("");

  const currentStock = mockMarkets.find(stock => stock.symbol === selectedStock);

  return (
    <Section id="trade" background="gray">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-6">Trade Stocks</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Execute trades with real-time pricing and instant execution
        </p>
      </div>
      <div className="max-w-4xl mx-auto">
        <Card className="p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-6">Place Order</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Stock Symbol
                  </label>
                  <select
                    value={selectedStock}
                    onChange={(e) => setSelectedStock(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors"
                  >
                    {mockMarkets.map(stock => (
                      <option key={stock.symbol} value={stock.symbol}>
                        {stock.symbol} - {stock.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Order Type
                  </label>
                  <div className="flex gap-4">
                    <button
                      onClick={() => setOrderType("buy")}
                      className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                        orderType === "buy"
                          ? "bg-green-500 text-white"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      }`}
                    >
                      Buy
                    </button>
                    <button
                      onClick={() => setOrderType("sell")}
                      className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                        orderType === "sell"
                          ? "bg-red-500 text-white"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      }`}
                    >
                      Sell
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity
                  </label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors"
                    placeholder="Enter quantity"
                  />
                </div>
                <Button variant="primary" size="lg" className="w-full">
                  {orderType === "buy" ? "Buy" : "Sell"} {selectedStock}
                </Button>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-6">Order Summary</h3>
              {currentStock && (
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex justify-between mb-4">
                    <span className="font-semibold">Stock:</span>
                    <span>{currentStock.symbol} - {currentStock.name}</span>
                  </div>
                  <div className="flex justify-between mb-4">
                    <span className="font-semibold">Current Price:</span>
                    <span>${currentStock.price}</span>
                  </div>
                  <div className="flex justify-between mb-4">
                    <span className="font-semibold">Quantity:</span>
                    <span>{quantity || 0}</span>
                  </div>
                  <div className="flex justify-between mb-4">
                    <span className="font-semibold">Estimated Total:</span>
                    <span>${(currentStock.price * (parseInt(quantity) || 0)).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Order Type:</span>
                    <span className={orderType === "buy" ? "text-green-600" : "text-red-600"}>
                      {orderType.toUpperCase()}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>
    </Section>
  );
};

// Footer
const Footer = () => (
  <footer className="bg-gray-900 text-white py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">TradeHub</h3>
          <p className="text-gray-400">
            Your trusted platform for smart investing and portfolio management.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Trading</h4>
          <ul className="space-y-2 text-gray-400">
            <li>Stocks</li>
            <li>ETFs</li>
            <li>Options</li>
            <li>Crypto</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Resources</h4>
          <ul className="space-y-2 text-gray-400">
            <li>Market Data</li>
            <li>Educational Content</li>
            <li>Research</li>
            <li>API Docs</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Support</h4>
          <div className="flex space-x-4">
            <span className="text-2xl cursor-pointer hover:text-emerald-400 transition-colors">📧</span>
            <span className="text-2xl cursor-pointer hover:text-emerald-400 transition-colors">📱</span>
            <span className="text-2xl cursor-pointer hover:text-emerald-400 transition-colors">💼</span>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
        <p>&copy; 2024 TradeHub. All rights reserved.</p>
        <p className="text-sm mt-2">Trading involves risk. Past performance does not guarantee future results.</p>
      </div>
    </div>
  </footer>
);

// Main App
export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Dashboard />
      <Markets />
      <Portfolio />
      <Trade />
      <Footer />
    </div>
  );
}