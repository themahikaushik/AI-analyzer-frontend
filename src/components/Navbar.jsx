import { motion } from "framer-motion";
import { Bot, LayoutDashboard, Upload, History } from "lucide-react";

function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/80 border-b border-slate-800"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <div className="flex items-center gap-3">

          <div className="bg-cyan-500 p-3 rounded-xl shadow-lg">

            <Bot size={28} className="text-white" />

          </div>

          <h1 className="text-3xl font-extrabold text-white">

            AI Resume Analyzer

          </h1>

        </div>

        <div className="hidden md:flex gap-8 text-slate-300 font-medium">

          <a
            href="#dashboard"
            className="hover:text-cyan-400 transition flex items-center gap-2"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </a>

          <a
            href="#upload"
            className="hover:text-cyan-400 transition flex items-center gap-2"
          >
            <Upload size={18} />
            Upload
          </a>

          <a
            href="#history"
            className="hover:text-cyan-400 transition flex items-center gap-2"
          >
            <History size={18} />
            History
          </a>

        </div>

      </div>
    </motion.nav>
  );
}

export default Navbar;