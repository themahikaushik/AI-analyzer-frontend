import { motion } from "framer-motion";
import { UploadCloud, Sparkles } from "lucide-react";

function Hero() {

  const scrollToUpload = () => {
    document
      .getElementById("upload")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <div className="grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <span className="inline-flex items-center gap-2 bg-cyan-500/20 text-cyan-400 px-5 py-2 rounded-full mb-7">

            <Sparkles size={18} />

            AI Powered Resume Analysis

          </span>

          <h1 className="text-6xl lg:text-7xl font-black text-white leading-tight">

            Build an

            <span className="block text-cyan-400">

              ATS Friendly

            </span>

            Resume

          </h1>

          <p className="text-slate-400 mt-8 text-xl leading-9">

            Upload your resume and receive an ATS score,
            missing skills, recruiter feedback,
            AI suggestions and career insights in seconds.

          </p>

          <button
            onClick={scrollToUpload}
            className="mt-10 flex items-center gap-3 bg-cyan-500 hover:bg-cyan-400 transition px-8 py-4 rounded-2xl text-lg font-semibold shadow-xl"
          >

            <UploadCloud size={24} />

            Analyze Resume

          </button>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-10 shadow-2xl">

            <div className="text-center">

              <div className="text-8xl mb-5">
                🤖
              </div>

              <h2 className="text-3xl font-bold text-white">

                AI Analysis

              </h2>

              <p className="text-slate-400 mt-4">

                Resume Score

              </p>

              <div className="text-7xl font-black text-cyan-400 mt-5">

                92%

              </div>

              <div className="w-full bg-slate-700 rounded-full h-4 mt-8">

                <div className="bg-cyan-400 h-4 rounded-full w-[92%]"></div>

              </div>

              <div className="grid grid-cols-2 gap-6 mt-10">

                <div className="bg-slate-800 rounded-xl p-5">

                  <h3 className="text-green-400 text-3xl font-bold">

                    12

                  </h3>

                  <p className="text-slate-400">

                    Skills Found

                  </p>

                </div>

                <div className="bg-slate-800 rounded-xl p-5">

                  <h3 className="text-red-400 text-3xl font-bold">

                    3

                  </h3>

                  <p className="text-slate-400">

                    Missing

                  </p>

                </div>

              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;