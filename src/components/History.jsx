import { useEffect, useState } from "react";
import axios from "axios";
import { History, FileText, Star } from "lucide-react";
import { motion } from "framer-motion";

function HistoryComponent() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/resumes"
      );

      setHistory(response.data.reverse());

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section
      id="history"
      className="max-w-7xl mx-auto px-8 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="flex items-center gap-3 mb-10">

          <History
            size={34}
            className="text-cyan-400"
          />

          <h2 className="text-4xl font-black text-white">
            Resume History
          </h2>

        </div>

        {history.length === 0 ? (

          <div className="bg-slate-900 rounded-3xl p-12 text-center border border-slate-700">

            <p className="text-slate-400 text-lg">
              No resumes uploaded yet.
            </p>

          </div>

        ) : (

          <div className="grid lg:grid-cols-2 gap-6">

            {history.map((resume) => (

              <motion.div
                key={resume.id}
                whileHover={{
                  scale: 1.03
                }}
                className="bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-xl"
              >

                <div className="flex justify-between items-center">

                  <div className="flex items-center gap-3">

                    <FileText
                      className="text-cyan-400"
                    />

                    <div>

                      <h4 className="text-white font-bold">
                        {resume.fileName}
                      </h4>

                      <p className="text-slate-400 text-sm">
                        Resume Uploaded
                      </p>

                    </div>

                  </div>

                  <div className="flex items-center gap-2">

                    <Star
                      className="text-yellow-400"
                    />

                    <span className="text-cyan-400 font-bold text-xl">
                      {resume.score}%
                    </span>

                  </div>

                </div>

                <hr className="border-slate-700 my-5" />

                <h5 className="text-green-400 mb-2">
                  Detected Skills
                </h5>

                <p className="text-slate-300">
                  {resume.detectedSkills}
                </p>

                <h5 className="text-red-400 mt-5 mb-2">
                  Missing Skills
                </h5>

                <p className="text-slate-300">
                  {resume.missingSkills}
                </p>

              </motion.div>

            ))}

          </div>

        )}

      </motion.div>

    </section>
  );
}

export default HistoryComponent;