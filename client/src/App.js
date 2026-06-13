import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "./index.css";
import Navbar from "./components/Navbar";
import StarField from "./components/StarField";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Results from "./pages/Results";
import Catalog from "./pages/Catalog";
import GemDetail from "./pages/GemDetail";
import History from "./pages/History";
import { AppProvider } from "./context/AppContext";

function App() {
  return (
    <AppProvider>
      <Router>
        <StarField />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/results" element={<Results />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/catalog/:id" element={<GemDetail />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </main>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#1E1A30",
              color: "#F0EDE8",
              border: "1px solid rgba(255,255,255,0.1)",
              fontFamily: "Inter, sans-serif",
              fontSize: "0.875rem",
            },
            success: { iconTheme: { primary: "#C9A84C", secondary: "#06040E" } },
          }}
        />
      </Router>
    </AppProvider>
  );
}

export default App;
