
import { useState } from "react";
import {
  LayoutDashboard,
  FolderCode,
  Network,
  Search,
  ScanSearch,
  BrainCircuit,
  Code2,
  GitBranch,
  Settings,
  Bell,
  Plus,
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  FileCode2,
  Activity,
  Clock3,
  Sparkles,
  Zap,
  CircleCheck,
  AlertTriangle,
  Menu,
  X,
  Command,
  Terminal,
  Layers3,
} from "lucide-react";

import "./App.css";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "My Projects", icon: FolderCode },
  { name: "Architecture & Flow", icon: Network },
  { name: "Dependency Analysis", icon: GitBranch },
  { name: "Multilingual Scanner", icon: ScanSearch },
  { name: "Code Explanation", icon: BrainCircuit },
  { name: "Dead Code Detection", icon: Code2 },
  { name: "Path Generation", icon: GitBranch },
];

const projects = [
  {
    name: "Campusphere",
    description: "College management platform",
    language: "React",
    files: 128,
    functions: 346,
    color: "purple",
    initials: "CA",
    updated: "2 hours ago",
  },
  {
    name: "ResQRoute AI",
    description: "Intelligent ambulance routing",
    language: "Python",
    files: 94,
    functions: 218,
    color: "cyan",
    initials: "RQ",
    updated: "Yesterday",
  },
  {
    name: "DataFlow",
    description: "Data analytics and visualization",
    language: "Python",
    files: 76,
    functions: 192,
    color: "orange",
    initials: "DF",
    updated: "2 days ago",
  },
];

const activities = [
  {
    title: "Dependency analysis completed",
    detail: "Campusphere · 42 relationships found",
    time: "10 min ago",
    icon: GitBranch,
    color: "purple",
  },
  {
    title: "Codebase successfully scanned",
    detail: "ResQRoute AI · 94 files indexed",
    time: "1 hour ago",
    icon: ScanSearch,
    color: "cyan",
  },
  {
    title: "Dead code detected",
    detail: "DataFlow · 6 unused functions",
    time: "Yesterday",
    icon: AlertTriangle,
    color: "orange",
  },
];

function Sidebar({ active, setActive, mobileOpen, setMobileOpen }) {
  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Command size={23} />
          </div>
          <div>
            <h2>CodeMatrix</h2>
            <span>CODE INTELLIGENCE</span>
          </div>
          <button
            className="mobile-close"
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="workspace">
          <div className="workspace-avatar">P</div>
          <div className="workspace-info">
            <strong>Personal Workspace</strong>
            <span>Free workspace</span>
          </div>
          <ChevronDown size={16} />
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav className="nav-menu">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  active === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActive(item.name);
                  setMobileOpen(false);
                }}
              >
                <Icon size={18} />
                <span>{item.name}</span>
                {item.name === "Dependency Analysis" && (
                  <span className="nav-count">NEW</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon">
              <Sparkles size={19} />
            </div>
            <h4>Unlock more insights</h4>
            <p>Explore deeper intelligence across your codebase.</p>
            <button onClick={() => setActive("Settings")}>
              Explore features <ArrowRight size={14} />
            </button>
          </div>

          <button
            className={`nav-item settings-link ${
              active === "Settings" ? "active" : ""
            }`}
            onClick={() => setActive("Settings")}
          >
            <Settings size={18} />
            <span>Settings</span>
          </button>

          <div className="profile">
            <div className="profile-avatar">PM</div>
            <div className="profile-info">
              <strong>Project Member</strong>
              <span>Developer account</span>
            </div>
            <ChevronDown size={16} />
          </div>
        </div>
      </aside>
    </>
  );
}

function StatCard({ title, value, change, icon: Icon, color }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className={`stat-icon ${color}`}>
          <Icon size={20} />
        </div>
        <span className="stat-change">
          <ArrowUpRight size={14} /> {change}
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-title">{title}</div>
    </div>
  );
}

function AICore() {
  return (
    <div className="ai-visual">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />

      <div className="ai-glow" />

      <div className="ai-core">
        <BrainCircuit size={43} strokeWidth={1.4} />
      </div>

      <div className="floating-node node-one">
        <Code2 size={18} />
      </div>

      <div className="floating-node node-two">
        <Network size={18} />
      </div>

      <div className="floating-node node-three">
        <GitBranch size={18} />
      </div>

      <div className="floating-node node-four">
        <Sparkles size={18} />
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="project-card-top">
        <div className={`project-logo ${project.color}`}>
          {project.initials}
        </div>
        <button className="icon-button">
          <ArrowUpRight size={18} />
        </button>
      </div>

      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p>

      <div className="project-language">
        <span className={`language-dot ${project.color}`} />
        {project.language}
      </div>

      <div className="project-divider" />

      <div className="project-metrics">
        <div>
          <FileCode2 size={15} />
          <span>{project.files} files</span>
        </div>
        <div>
          <Code2 size={15} />
          <span>{project.functions} functions</span>
        </div>
      </div>

      <div className="project-footer">
        <span>Updated {project.updated}</span>
        <span className="project-status">
          <span /> Indexed
        </span>
      </div>
    </div>
  );
}

function ActivityItem({ activity }) {
  const Icon = activity.icon;

  return (
    <div className="activity-item">
      <div className={`activity-icon ${activity.color}`}>
        <Icon size={17} />
      </div>
      <div className="activity-content">
        <strong>{activity.title}</strong>
        <p>{activity.detail}</p>
      </div>
      <span className="activity-time">{activity.time}</span>
    </div>
  );
}

function App() {
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  const [searchResult, setSearchResult] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [projectName, setProjectName] = useState("");

  const [projectList, setProjectList] = useState(projects);

  function handleSearch(e) {
    e.preventDefault();

    if (!query.trim()) return;

    setSearchResult(true);
  }

  function addProject(e) {
    e.preventDefault();

    if (!projectName.trim()) return;

    setProjectList([
      ...projectList,
      {
        name: projectName,
        description: "New project workspace",
        language: "Not scanned",
        files: 0,
        functions: 0,
        color: "purple",
        initials: projectName.slice(0, 2).toUpperCase(),
        updated: "Just now",
      },
    ]);

    setProjectName("");
    setShowAddModal(false);
  }

  return (
    <div className="app-layout">
      <Sidebar
        active={active}
        setActive={setActive}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={21} />
            </button>

            <div>
              <div className="breadcrumb">
                Workspace <span>/</span> {active}
              </div>
              <div className="page-heading">{active}</div>
            </div>
          </div>

          <div className="topbar-right">
            <div className="system-status">
              <span /> All systems operational
            </div>

            <button className="icon-button notification-button">
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

            <div className="top-avatar">PM</div>
          </div>
        </header>

        {active === "Overview" ? (
          <div className="dashboard-content">
            <section className="welcome-row">
              <div>
                <div className="eyebrow">
                  <Sparkles size={14} /> YOUR CODE INTELLIGENCE HUB
                </div>

                <h1>
                  Understand your code.
                  <br />
                  <span>Think beyond the code.</span>
                </h1>

                <p>
                  Explore your software architecture, discover hidden
                  connections, and understand your codebase with AI.
                </p>
              </div>

              <AICore />
            </section>

            <section className="search-section">
              <div className="search-heading">
                <div>
                  <Sparkles size={17} />
                  <strong>Ask your codebase</strong>
                  <span>AI-powered semantic search</span>
                </div>
                <span className="powered-label">CODEMATRIX AI</span>
              </div>

              <form className="search-box" onSubmit={handleSearch}>
                <Search size={21} />
                <input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchResult(false);
                  }}
                  placeholder="Ask anything... e.g. Where is the API called?"
                />
                <button type="submit">
                  Analyze <ArrowRight size={16} />
                </button>
              </form>

              {searchResult && (
                <div className="search-response">
                  <Sparkles size={18} />
                  <div>
                    <strong>Query received</strong>
                    <p>
                      Your question: "{query}". Connect the analysis backend
                      to retrieve real code relationships and explanations.
                    </p>
                  </div>
                </div>
              )}

              <div className="suggestion-row">
                <span>Try asking:</span>
                <button onClick={() => setQuery("Where is the API called?")}>
                  API callers
                </button>
                <button onClick={() => setQuery("Explain authentication flow")}>
                  Authentication flow
                </button>
                <button onClick={() => setQuery("Find unused functions")}>
                  Unused functions
                </button>
              </div>
            </section>

            <section className="stats-grid">
              <StatCard
                title="Total Projects"
                value="12"
                change="+2 this month"
                icon={FolderCode}
                color="purple"
              />
              <StatCard
                title="Files Analyzed"
                value="1,284"
                change="+12.8%"
                icon={FileCode2}
                color="cyan"
              />
              <StatCard
                title="Functions Mapped"
                value="3,846"
                change="+8.4%"
                icon={Code2}
                color="orange"
              />
              <StatCard
                title="Dependencies"
                value="2,109"
                change="+5.2%"
                icon={Network}
                color="pink"
              />
            </section>

            <section className="projects-section">
              <div className="section-heading">
                <div>
                  <h2>Your Projects</h2>
                  <p>Explore and manage your analyzed codebases.</p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => setShowAddModal(true)}
                >
                  <Plus size={17} /> Add project
                </button>
              </div>

              <div className="projects-grid">
                {projectList.map((project, index) => (
                  <ProjectCard key={index} project={project} />
                ))}
              </div>
            </section>

            <section className="bottom-grid">
              <div className="panel activity-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Recent Activity</h2>
                    <p>Latest updates from your workspace</p>
                  </div>
                  <button className="text-button">
                    View all <ArrowRight size={15} />
                  </button>
                </div>

                <div className="activity-list">
                  {activities.map((activity, index) => (
                    <ActivityItem key={index} activity={activity} />
                  ))}
                </div>
              </div>

              <div className="panel health-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Workspace Health</h2>
                    <p>Your codebase overview</p>
                  </div>
                  <Activity size={19} className="health-heading-icon" />
                </div>

                <div className="health-score">
                  <div className="health-circle">
                    <div>
                      <strong>92</strong>
                      <span>/100</span>
                    </div>
                  </div>
                  <div>
                    <strong>Excellent</strong>
                    <p>Your workspace is looking healthy.</p>
                  </div>
                </div>

                <div className="health-item">
                  <span><CircleCheck size={16} /> Indexed files</span>
                  <strong>1,284</strong>
                </div>
                <div className="health-item">
                  <span><Zap size={16} /> Active projects</span>
                  <strong>12</strong>
                </div>
                <div className="health-item">
                  <span><Clock3 size={16} /> Last scan</span>
                  <strong>10 min ago</strong>
                </div>
              </div>
            </section>

            <footer className="footer">
              <span>© 2026 CodeMatrix. Built for developers.</span>
              <span><span className="footer-dot" /> AI Workspace</span>
            </footer>
          </div>
        ) : (
          <div className="module-placeholder">
            <div className="placeholder-icon">
              <Layers3 size={32} />
            </div>
            <span className="eyebrow">CODEMATRIX MODULE</span>
            <h1>{active}</h1>
            <p>
              This workspace is ready for the {active.toLowerCase()} module.
              We will build this frontend as a separate application.
            </p>
            <button
              className="primary-button"
              onClick={() => setActive("Overview")}
            >
              <ArrowRight size={16} /> Back to overview
            </button>
          </div>
        )}
      </main>

      {showAddModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="add-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowAddModal(false)}
            >
              <X size={19} />
            </button>

            <div className="modal-icon">
              <FolderCode size={25} />
            </div>

            <h2>Add a project</h2>
            <p>Give your new CodeMatrix workspace a name.</p>

            <form onSubmit={addProject}>
              <label>Project name</label>
              <input
                autoFocus
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g. My React Application"
              />

              <button type="submit" className="primary-button modal-submit">
                Create project <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
