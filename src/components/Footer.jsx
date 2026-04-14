export default function Footer() {
  return (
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
}
