import { useState } from "react";
import { UploadCloud, FileText } from "lucide-react";
import { useDropzone } from "react-dropzone";
import axios from "axios";
import { toast } from "react-toastify";

function UploadCard() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [resume, setResume] = useState(null);

  const onDrop = (acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "application/pdf": [".pdf"],
    },
    maxFiles: 1,
    onDrop,
  });

  const uploadResume = async () => {
    if (!file) {
      toast.error("Please select a PDF.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:8080/resumes/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log(response.data);

      setResume(response.data);

      toast.success("Resume uploaded successfully!");

    } catch (err) {
      console.error(err);
      toast.error("Upload failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="upload" className="max-w-5xl mx-auto px-8 py-20">

      <div
        {...getRootProps()}
        className={`cursor-pointer rounded-3xl border-2 border-dashed p-16 text-center transition-all duration-300 ${
          isDragActive
            ? "border-cyan-400 bg-cyan-500/10"
            : "border-slate-700 bg-slate-900 hover:border-cyan-400"
        }`}
      >
        <input {...getInputProps()} />

        <UploadCloud
          size={70}
          className="mx-auto text-cyan-400"
        />

        <h2 className="text-3xl font-bold text-white mt-8">
          Drag & Drop Resume
        </h2>

        <p className="text-slate-400 mt-4">
          or click here to browse PDF
        </p>

        {file && (
          <div className="mt-8 flex justify-center items-center gap-3">
            <FileText className="text-cyan-400" />
            <span className="text-white">{file.name}</span>
          </div>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            uploadResume();
          }}
          disabled={loading}
          className="mt-10 bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-xl text-lg font-semibold text-white disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Upload Resume"}
        </button>
      </div>

      {resume && (
        <div className="mt-10 bg-slate-900 rounded-3xl p-8 border border-slate-700 shadow-xl">

          <h2 className="text-3xl font-bold text-white mb-6">
            📊 Resume Analysis
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-slate-800 rounded-xl p-5">
              <p className="text-slate-400">File Name</p>
              <h3 className="text-white text-xl mt-2">
                {resume.fileName}
              </h3>
            </div>

            <div className="bg-slate-800 rounded-xl p-5">
              <p className="text-slate-400">ATS Score</p>
              <h3 className="text-cyan-400 text-4xl font-bold mt-2">
                {resume.score}%
              </h3>
            </div>

          </div>

          <div className="mt-8">
            <h3 className="text-green-400 text-xl font-bold mb-3">
              ✅ Detected Skills
            </h3>

            <div className="flex flex-wrap gap-2">
              {resume.detectedSkills.split(",").map((skill, index) => (
                <span
                  key={index}
                  className="bg-green-500 text-white px-4 py-2 rounded-full"
                >
                  {skill.trim()}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-red-400 text-xl font-bold mb-3">
              ❌ Missing Skills
            </h3>

            <div className="flex flex-wrap gap-2">
              {resume.missingSkills.split(",").map((skill, index) => (
                <span
                  key={index}
                  className="bg-red-500 text-white px-4 py-2 rounded-full"
                >
                  {skill.trim()}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 bg-slate-800 rounded-xl p-6">
            <h3 className="text-cyan-400 text-xl font-bold mb-3">
              💡 AI Suggestions
            </h3>

            <p className="text-slate-300">
              {resume.suggestions}
            </p>
          </div>

        </div>
      )}

    </section>
  );
}

export default UploadCard;