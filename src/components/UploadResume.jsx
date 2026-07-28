import { useState } from "react";
import axios from "axios";

import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";
// Format AI Suggestions
const formatSuggestions = (text) => {
  if (!text) return null;

  return text.split("\n").map((line, index) => {
    line = line.trim();

    if (!line) return <br key={index} />;

    if (
      line.startsWith("ATS Score") ||
      line.startsWith("Strengths") ||
      line.startsWith("Weaknesses") ||
      line.startsWith("Missing Skills") ||
      line.startsWith("Recruiter Feedback") ||
      line.startsWith("Suggestions")
    ) {
      return (
        <h5
          key={index}
          className="text-primary fw-bold mt-4 mb-2"
        >
          {line}
        </h5>
      );
    }

    if (line.startsWith("-")) {
      return (
        <li key={index} className="ms-3">
          {line.substring(1).trim()}
        </li>
      );
    }

    return (
      <p key={index} className="mb-2">
        {line}
      </p>
    );
  });
};

function UploadResume() {
  const [file, setFile] = useState(null);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
    setResume(null);
    setMessage("");
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a PDF Resume.");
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

      setResume(response.data);
      setMessage("✅ Resume analyzed successfully!");
    } catch (error) {
      console.error(error);
      setMessage("❌ Upload Failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">

      <div
        className="card shadow-lg border-0 rounded-4 p-4"
        style={{
          maxWidth: "900px",
          margin: "auto",
          background: "linear-gradient(to right,#ffffff,#f8fbff)"
        }}
      >

        <div className="text-center mb-4">

          <h2 className="fw-bold text-primary">
            🤖 AI Resume Analyzer
          </h2>

          <p className="text-muted">
            Upload your resume and get an instant ATS Analysis.
          </p>

        </div>

        <div className="mb-4">

          <label className="form-label fw-bold">
            Select Resume (PDF)
          </label>

          <input
            type="file"
            className="form-control form-control-lg"
            accept=".pdf"
            onChange={handleFileChange}
          />

        </div>

        {file && (
          <div className="alert alert-info">
            📄 Selected File :
            <strong> {file.name}</strong>
          </div>
        )}

        <div className="d-grid">

          <button
            className="btn btn-primary btn-lg"
            onClick={handleUpload}
            disabled={loading}
          >
            {loading ? "Analyzing Resume..." : "Upload Resume"}
          </button>

        </div>

        {message && (
          <div className="alert alert-success mt-4">
            {message}
          </div>
        )}

        {resume && (

          <div className="mt-5">

            <h3 className="text-center mb-4 fw-bold">
              📊 Resume Analysis
            </h3>

            <div className="card border-0 shadow p-4">

              <div className="row">

                <div className="col-md-6">

                  <h5>📄 File Name</h5>
                  <p>{resume.fileName}</p>

                </div>

                <div className="col-md-6">

                  <h5>⭐ ATS Score</h5>

                  <div
                    className="progress"
                    style={{ height: "30px" }}
                  >

                    <div
                      className="progress-bar progress-bar-striped progress-bar-animated bg-success"
                      style={{
                        width: `${resume.score}%`
                      }}
                    >
                      {resume.score}%
                    </div>

                  </div>

                </div>

              </div>

              <hr />

              <div className="mb-4">

                <h5 className="text-success">
                  ✅ Detected Skills
                </h5>

                {resume.detectedSkills &&
                  resume.detectedSkills.split(",").map((skill, index) => (
                    <span
                      key={index}
                      className="badge bg-success me-2 mb-2 p-2"
                    >
                      {skill.trim()}
                    </span>
                  ))}

              </div>

              <div className="mb-4">

                <h5 className="text-danger">
                  ❌ Missing Skills
                </h5>

                {resume.missingSkills &&
                  resume.missingSkills.split(",").map((skill, index) => (
                    <span
                      key={index}
                      className="badge bg-danger me-2 mb-2 p-2"
                    >
                      {skill.trim()}
                    </span>
                  ))}

              </div>

              <div className="card bg-light border-0">

                <div className="card-body">

                  <h5 className="text-primary mb-3">
                    💡 AI Suggestions
                  </h5>

                  <div
                    style={{
                      lineHeight: "1.8",
                      fontSize: "16px"
                    }}
                  >
                    {formatSuggestions(resume.suggestions)}
                  </div>

                </div>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default UploadResume;