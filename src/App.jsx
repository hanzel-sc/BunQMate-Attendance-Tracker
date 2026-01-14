import React, { useState } from "react";
import {useEffect} from "react";
import {loadState, saveState} from "./utils/storage";
import SubjectForm from "./components/SubjectForm";
import SubjectTable from "./components/SubjectTable";
import OverallSummary from "./components/OverallSummary";
import ChartDisplay from "./components/ChartDisplay";
import "./index.css";


function App() {
  const [subjects, setSubjects] = useState(() => {
  const saved = loadState();
  return (
    saved?.subjects || [
      { name: "Math", totalClasses: 60, attended: 40, missed: 5, minPercentage: 75 },
      { name: "Physics", totalClasses: 50, attended: 35, missed: 3, minPercentage: 75 },
      { name: "English", totalClasses: 45, attended: 40, missed: 2, minPercentage: 75 }
    ]
  );
});

const [overallMin, setOverallMin] = useState(() => {
  const saved = loadState();
  return saved?.overallMin || 85;
});

useEffect(() => {
  saveState({ subjects, overallMin });
}, [subjects, overallMin]);

  return (
    <>
      <div className="container">
        {/* Left Column - Header */}
        <div className="header-section">
          <h1 className="header">BunQMate</h1>
          <p className="subtitle">
            Calculate how many classes you can safely skip without falling below minimum requirements. Smart, simple, instant. <br /><br />
            Upload your timetable, set your subject hours, and then enter your wonderful attendance choices. <br /><br />
            Happy Bunking :)
          </p>
        </div>

        {/* Right Column - Main Content */}
        <div className="main-content">
          {/* Summary Cards */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Overview</h2>
              <p className="card-description">Your current attendance status</p>
            </div>
            <OverallSummary subjects={subjects} overallMin={overallMin} />
          </div>

          {/* Subject Form */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Manage Subjects</h2>
              <p className="card-description">Add or update your subjects and attendance data</p>
            </div>
            <SubjectForm 
              subjects={subjects} 
              setSubjects={setSubjects} 
              overallMin={overallMin} 
              setOverallMin={setOverallMin} 
            />
          </div>

          {/* Subject Table */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Subject Breakdown</h2>
              <p className="card-description">Detailed attendance analytics per subject</p>
            </div>
            <SubjectTable subjects={subjects} />
          </div>

          {/* Chart */}
          <ChartDisplay subjects={subjects} />
        </div>
      </div>

      {/* Premium Footer */}
      <footer className="footer">
        <div className="footer-content">
          {/* About Section */}
          <div className="footer-section" style={{ '--section-index': 0 }}>
            <h3 className="footer-title">BunQMate</h3>
            <p className="footer-description">
              Your smart companion for managing attendance strategically. 
              Never fall below minimum requirements again.
            </p>
            <div className="footer-social">
              <a href="https://github.com/hanzel-sc/BunQMate-Attendance-Tracker" target="_blank" aria-label="GitHub" title="GitHub">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/hans-elkan-sam/" target="_blank" aria-label="LinkedIn" title="LinkedIn">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links 
          <div className="footer-section" style={{ '--section-index': 1 }}>
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#features">Features</a></li>
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>*/}

          {/* Resources 
          <div className="footer-section" style={{ '--section-index': 2 }}>
            <h3 className="footer-title">Resources</h3>
            <ul className="footer-links">
              <li><a href="#documentation">Documentation</a></li>
              <li><a href="#tutorials">Tutorials</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#support">Support</a></li>
            </ul>
          </div>*/}

          {/* Legal 
          <div className="footer-section" style={{ '--section-index': 3 }}>
            <h3 className="footer-title">Legal</h3>
            <ul className="footer-links">
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#cookies">Cookie Policy</a></li>
              <li><a href="#disclaimer">Disclaimer</a></li>
            </ul>
          </div>*/}
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-logo">BunQMate</div>
          <p className="footer-copyright">
            © {new Date().getFullYear()} Made by Hans. All rights reserved.
          </p>
          <div className="footer-badges">
            <span className="footer-badge">Open Source</span>
          </div>
        </div>
      </footer>
     
    </>
  );
}

export default App;