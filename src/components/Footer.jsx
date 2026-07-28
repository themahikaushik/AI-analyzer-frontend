import {
  Bot,
  Github,
  Linkedin,
  Mail
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 mt-24">

      <div className="max-w-7xl mx-auto px-8 py-14">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Left */}

          <div>

            <div className="flex items-center gap-3">

              <div className="bg-cyan-500 p-3 rounded-xl">

                <Bot className="text-white" size={26} />

              </div>

              <h2 className="text-2xl font-bold text-white">

                AI Resume Analyzer

              </h2>

            </div>

            <p className="text-slate-400 mt-5 leading-8">

              AI-powered Resume Analyzer that evaluates ATS score,
              detects skills, identifies missing technologies,
              and provides intelligent recruiter feedback using
              Groq AI.

            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-white text-xl font-bold mb-5">

              Quick Links

            </h3>

            <div className="flex flex-col gap-3">

              <a
                href="#dashboard"
                className="text-slate-400 hover:text-cyan-400 transition"
              >
                Dashboard
              </a>

              <a
                href="#upload"
                className="text-slate-400 hover:text-cyan-400 transition"
              >
                Upload Resume
              </a>

              <a
                href="#history"
                className="text-slate-400 hover:text-cyan-400 transition"
              >
                History
              </a>

            </div>

          </div>

          {/* Social */}

          <div>

            <h3 className="text-white text-xl font-bold mb-5">

              Connect

            </h3>

            <div className="flex gap-5">

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 hover:bg-cyan-500 transition p-4 rounded-xl"
              >
                <Github className="text-white" />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 hover:bg-cyan-500 transition p-4 rounded-xl"
              >
                <Linkedin className="text-white" />
              </a>

              <a
                href="mailto:example@gmail.com"
                className="bg-slate-800 hover:bg-cyan-500 transition p-4 rounded-xl"
              >
                <Mail className="text-white" />
              </a>

            </div>

          </div>

        </div>

        <hr className="border-slate-800 my-10" />

        <div className="text-center text-slate-500">

          © {new Date().getFullYear()} AI Resume Analyzer • Built with React, Spring Boot & Groq AI

        </div>

      </div>

    </footer>
  );
}

export default Footer;