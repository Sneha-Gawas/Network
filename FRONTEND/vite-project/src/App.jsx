import React from "react";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <header className="header">
        Network Traffic Simulator
      </header>

      <main className="main-content">
        <Dashboard />
      </main>

      <footer className="footer">
       MERN Network Simulator
      </footer>
    </div>
  );
}

export default App;
