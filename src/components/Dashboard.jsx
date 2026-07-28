import { motion } from "framer-motion";
import {
  FileText,
  Award,
  TrendingUp,
  Brain,
} from "lucide-react";

function Dashboard() {
  const stats = [
    {
      title: "Total Resumes",
      value: "25+",
      icon: <FileText size={34} />,
      color: "from-cyan-500 to-blue-500",
    },
    {
      title: "Highest ATS",
      value: "98%",
      icon: <Award size={34} />,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Average ATS",
      value: "84%",
      icon: <TrendingUp size={34} />,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "AI Analyses",
      value: "250+",
      icon: <Brain size={34} />,
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <section
      id="dashboard"
      className="max-w-7xl mx-auto px-8 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl font-black text-white text-center">
          Dashboard
        </h2>

        <p className="text-slate-400 text-center mt-4 text-lg">
          AI Powered Resume Analytics
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -8,
                scale: 1.04,
              }}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-8 shadow-xl"
            >
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${item.color}
                flex items-center justify-center text-white`}
              >
                {item.icon}
              </div>

              <h3 className="text-slate-400 mt-6">
                {item.title}
              </h3>

              <h1 className="text-4xl font-black text-white mt-3">
                {item.value}
              </h1>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Dashboard;