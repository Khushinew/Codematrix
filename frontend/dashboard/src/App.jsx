
import { useState } from "react";

import {
  LayoutDashboard,
  FolderCode,
  Network,
  ScanSearch,
  BrainCircuit,
  Code2,
  GitBranch,
  Settings,
  Bell,
  ArrowRight,
  ChevronDown,
  Sparkles,
  Menu,
  X,
  Command,
  Layers3
} from "lucide-react";

import UploadCodebase from "./components/UploadCodebase";
import "./App.css";


const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "My Projects", icon: FolderCode },
  { name: "Architecture & Flow", icon: Network },
  { name: "Dependency Analysis", icon: GitBranch },
  { name: "Multilingual Scanner", icon: ScanSearch },
  { name: "Code Explanation", icon: BrainCircuit },
  { name: "Dead Code Detection", icon: Code2 },
  { name: "Path Generation", icon: GitBranch }
];


function Sidebar({
  active,
  setActive,
  mobileOpen,
  setMobileOpen
}) {

  return (
    <>

      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}
      >

        {/* Brand */}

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


        {/* Workspace */}

        <div className="workspace">

          <div className="workspace-avatar">
            P
          </div>

          <div className="workspace-info">
            <strong>Personal Workspace</strong>
            <span>Free workspace</span>
          </div>

          <ChevronDown size={16} />

        </div>


        {/* Navigation */}

        <div className="nav-label">
          WORKSPACE
        </div>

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
                  <span className="nav-count">
                    NEW
                  </span>
                )}

              </button>

            );

          })}

        </nav>


        {/* Sidebar Bottom */}

        <div className="sidebar-bottom">

          <div className="upgrade-card">

            <div className="upgrade-icon">
              <Sparkles size={19} />
            </div>

            <h4>
              Unlock more insights
            </h4>

            <p>
              Explore deeper intelligence across your codebase.
            </p>

            <button
              onClick={() => {
                setActive("Settings");
                setMobileOpen(false);
              }}
            >
              Explore features
              <ArrowRight size={14} />
            </button>

          </div>


          {/* Settings */}

          <button
            className={`nav-item settings-link ${
              active === "Settings" ? "active" : ""
            }`}

            onClick={() => {
              setActive("Settings");
              setMobileOpen(false);
            }}
          >

            <Settings size={18} />
            <span>Settings</span>

          </button>


          {/* Profile */}

          <div className="profile">

            <div className="profile-avatar">
              PM
            </div>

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


function App() {

  const [active, setActive] = useState("Overview");

  // Sidebar stays closed when dashboard opens
  const [mobileOpen, setMobileOpen] = useState(false);


  return (

    <div className="app-layout">

      {/* Sidebar */}

      <Sidebar
        active={active}
        setActive={setActive}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />


      {/* Main Dashboard */}

      <main className="main-content">


        {/* Top Navigation Bar */}

        <header className="topbar">

          <div className="topbar-left">

            {/* Hamburger Menu */}

            <button
              className="mobile-menu"
              onClick={() => setMobileOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>


            <div>

              <div className="breadcrumb">
                Workspace <span>/</span> {active}
              </div>

              <div className="page-heading">
                {active}
              </div>

            </div>

          </div>


          {/* Top Right */}

          <div className="topbar-right">

            <div className="system-status">
              <span />
              All systems operational
            </div>

            <button
              className="icon-button notification-button"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

            <div className="top-avatar">
              PM
            </div>

          </div>

        </header>


        {/* Main Content */}

        {active === "Overview" ? (

          <div className="dashboard-content">

            <UploadCodebase
              onFeatureSelect={setActive}
            />

          </div>

        ) : (

          <div className="module-placeholder">

            <div className="placeholder-icon">
              <Layers3 size={32} />
            </div>

            <span className="eyebrow">
              CODEMATRIX MODULE
            </span>

            <h1>
              {active}
            </h1>

            <p>
              This workspace is ready for the{" "}
              {active.toLowerCase()} module.
              We will build this feature as a separate page.
            </p>

            <button
              className="primary-button"
              onClick={() => setActive("Overview")}
            >
              <ArrowRight size={16} />
              Back to overview
            </button>

          </div>

        )}

      </main>

    </div>

  );

}


export default App;

