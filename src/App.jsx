import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Markets from "./components/Markets";
import Portfolio from "./components/Portfolio";
import Trade from "./components/Trade";
import Footer from "./components/Footer";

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