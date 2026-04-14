import { useState } from "react";
import Button from "./Button";
import Card from "./Card";
import Section from "./Section";
import { mockMarkets } from "../data/mockData";

export default function Trade() {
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
}
