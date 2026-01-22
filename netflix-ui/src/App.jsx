import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Browse from "./pages/Browse";
import Watchlist from "./pages/Watchlist";
import Friends from "./pages/Friends";
import ComingSoon from "./pages/ComingSoon";
import Settings from "./pages/Settings";

import "./App.css";

export default function App() {
  // 🔍 global search state (shared across pages)
  const [search, setSearch] = useState("");

  return (
    <div className="layout">
      {/* Sidebar always visible */}
      <Sidebar />

      {/* Main content */}
      <div className="main">
        {/* Topbar search */}
        <Topbar setSearch={setSearch} />

        {/* Page routing */}
        <Routes>
          {/* Browse receives search */}
          <Route path="/" element={<Browse search={search} />} />
          <Route path="/browse" element={<Browse search={search} />} />

          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/coming" element={<ComingSoon />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  );
}
