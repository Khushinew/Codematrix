
import { useState, useRef } from "react";

import {
  FolderUp,
  FileCode,
  Network,
  BrainCircuit,
  GitBranch,
  ScanSearch,
  Route,
  Search,
  CheckCircle2,
  X,
  Sparkles,
  Folder,
  ArrowRight,
  Code2
} from "lucide-react";

import "./UploadCodebase.css";

function UploadCodebase({ onFeatureSelect }) {

  const [files, setFiles] = useState([]);
  const [activeFeature, setActiveFeature] = useState("");
  const [dragging, setDragging] = useState(false);

  const folderInput = useRef(null);
  const fileInput = useRef(null);

  const features = [
    {
      title: "Architecture & Flow",
      description: "Visualize project structure and code flow.",
      icon: Network
    },
    {
      title: "Dependency Analysis",
      description: "Discover relationships between files.",
      icon: GitBranch
    },
    {
      title: "Multilingual Scanner",
      description: "Scan and understand multiple languages.",
      icon: ScanSearch
    },
    {
      title: "Code Explanation",
      description: "Understand functions and complex logic.",
      icon: BrainCircuit
    },
    {
      title: "Dead Code Detection",
      description: "Identify unused functions and code.",
      icon: Search
    },
    {
      title: "Path Generation",
      description: "Trace execution paths across files.",
      icon: Route
    }
  ];

  const addFiles = (selectedFiles) => {

    const validFiles = Array.from(selectedFiles).filter(
      (file) => !file.name.startsWith(".")
    );

    if (validFiles.length > 0) {
      setFiles(validFiles);
      setActiveFeature("");
    }
  };

  const removeFiles = () => {

    setFiles([]);
    setActiveFeature("");

    if (folderInput.current) {
      folderInput.current.value = "";
    }

    if (fileInput.current) {
      fileInput.current.value = "";
    }
  };

  const handleDrop = (e) => {

    e.preventDefault();
    setDragging(false);

    addFiles(e.dataTransfer.files);
  };

  const handleFeatureClick = (feature) => {

    setActiveFeature(feature);

    if (onFeatureSelect) {
      onFeatureSelect(feature);
    }
  };

  return (

    <div className="codebase-container">

      {/* Welcome Section */}

      <div className="welcome-section">

        <div className="welcome-copy">

          <div className="welcome-tag">
            <Sparkles size={15} />
            AI CODE INTELLIGENCE
          </div>

          <h1>
            Understand your codebase.
            <span> Think beyond the code.</span>
          </h1>

          <p>
            Upload your project and unlock intelligent insights
            into architecture, dependencies and code behavior.
          </p>

        </div>

        {/* Animated Brain Illustration */}

        <div className="brain-visual">

          <div className="brain-orbit orbit-one"></div>
          <div className="brain-orbit orbit-two"></div>
          <div className="brain-orbit orbit-three"></div>

          <div className="brain-center">
            <BrainCircuit size={48} />
          </div>

          <div className="brain-node node-one">
            <Code2 size={18} />
          </div>

          <div className="brain-node node-two">
            <Network size={18} />
          </div>

          <div className="brain-node node-three">
            <GitBranch size={18} />
          </div>

          <div className="brain-node node-four">
            <Sparkles size={18} />
          </div>

        </div>

      </div>


      {/* Upload Section */}

      <div
        className={`upload-card ${dragging ? "drag-active" : ""}`}

        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}

        onDragLeave={() => setDragging(false)}

        onDrop={handleDrop}
      >

        <div className="upload-heading">

          <div>
            <h2>
              <Sparkles size={19} />
              Upload your codebase
            </h2>

            <p>
              Start exploring your project with CodeMatrix AI
            </p>
          </div>

          {files.length > 0 && (
            <span className="success-badge">
              <CheckCircle2 size={14} />
              Files added
            </span>
          )}

        </div>


        <div className="drop-area">

          {files.length === 0 ? (

            <>
              <div className="upload-icon">
                <FolderUp size={34} />
              </div>

              <h3>
                Drag and drop your project here
              </h3>

              <p>
                Or choose a folder or individual files
              </p>

              <div className="upload-buttons">

                <button
                  className="folder-button"
                  onClick={() => folderInput.current.click()}
                >
                  <Folder size={17} />
                  Upload Folder
                </button>

                <button
                  className="file-button"
                  onClick={() => fileInput.current.click()}
                >
                  <FileCode size={17} />
                  Upload Files
                </button>

              </div>

              <span className="supported-text">
                Supports Python, JavaScript, Java, C++, and more
              </span>
            </>

          ) : (

            <div className="uploaded-content">

              <div className="uploaded-icon">
                <CheckCircle2 size={38} />
              </div>

              <h3>
                Codebase added successfully!
              </h3>

              <p>
                {files.length} files selected and ready for analysis.
              </p>

              <div className="file-summary">

                <FileCode size={18} />

                <span>
                  {files[0].webkitRelativePath || files[0].name}
                </span>

                <button
                  onClick={removeFiles}
                  title="Remove selected files"
                >
                  <X size={17} />
                </button>

              </div>

              <div className="upload-buttons">

                <button
                  className="change-files"
                  onClick={() => folderInput.current.click()}
                >
                  <Folder size={16} />
                  Change Folder
                </button>

                <button
                  className="change-files"
                  onClick={() => fileInput.current.click()}
                >
                  <FileCode size={16} />
                  Change Files
                </button>

              </div>

            </div>

          )}

        </div>


        {/* Folder Input */}

        <input
          type="file"
          ref={folderInput}
          style={{ display: "none" }}
          webkitdirectory=""
          directory=""
          multiple
          onChange={(e) => addFiles(e.target.files)}
        />


        {/* Individual Files Input */}

        <input
          type="file"
          ref={fileInput}
          style={{ display: "none" }}
          multiple
          onChange={(e) => addFiles(e.target.files)}
        />


        {files.length > 0 && (

          <div className="analyze-row">

            <span>
              <CheckCircle2 size={15} />
              Your project is ready to explore
            </span>

            <button
              onClick={() => handleFeatureClick("Architecture & Flow")}
            >
              Start Exploring
              <ArrowRight size={16} />
            </button>

          </div>

        )}

      </div>


      {/* Feature Cards */}

      {files.length > 0 && (

        <section className="feature-section">

          <div className="feature-heading">

            <div>
              <h2>
                Explore Code Intelligence
              </h2>

              <p>
                Choose an analysis feature for your uploaded codebase.
              </p>
            </div>

            <span className="available-badge">
              <CheckCircle2 size={14} />
              Project loaded
            </span>

          </div>


          <div className="feature-grid">

            {features.map((feature, index) => {

              const Icon = feature.icon;

              return (

                <button
                  className={`feature-card ${
                    activeFeature === feature.title
                      ? "feature-active"
                      : ""
                  }`}

                  key={feature.title}

                  style={{
                    "--delay": `${index * 90}ms`
                  }}

                  onClick={() => handleFeatureClick(feature.title)}
                >

                  <div className="feature-icon">
                    <Icon size={23} />
                  </div>

                  <h3>
                    {feature.title}
                  </h3>

                  <p>
                    {feature.description}
                  </p>

                  <ArrowRight
                    className="feature-arrow"
                    size={17}
                  />

                </button>

              );

            })}

          </div>

        </section>

      )}

    </div>

  );

}

export default UploadCodebase;
