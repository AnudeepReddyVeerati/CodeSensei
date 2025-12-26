import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

import Dashboard from "./pages/Dashboard";
import Agents from "./pages/Agents";
import Visualizer from "./pages/Visualizer";
import Arena from "./pages/Arena";
import Projects from "./pages/Projects";

export default function App() {
  return (
    <BrowserRouter>
      <div className="layout">

        {/* Sidebar */}
        <aside className="sidebar">
          <h2>⚡ CodeSensei</h2>

          <nav>
            <Link to="/">Dashboard</Link>
            <Link to="/agents">AI Agents</Link>
            <Link to="/visualizer">Visualizer</Link>
            <Link to="/arena">Arena</Link>
            <Link to="/projects">Projects</Link>
          </nav>
        </aside>

        {/* Page Content */}
        <main className="page">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/agents" element={<Agents />} />
            <Route path="/visualizer" element={<Visualizer />} />
            <Route path="/arena" element={<Arena />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}
