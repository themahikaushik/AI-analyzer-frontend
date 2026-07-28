import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Dashboard from "./components/Dashboard";
import UploadCard from "./components/UploadCard";
import History from "./components/History";

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <Hero />
      <Dashboard />
      <UploadCard />
      <History />
    </div>
  );
}

export default App;