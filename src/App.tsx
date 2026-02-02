import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Dashboard } from "@/pages/Dashboard";
import { History } from "@/pages/History";

export function App() {
  const [currentView, setCurrentView] = useState("dashboard");

  return (
    <Layout currentView={currentView} onNavigate={setCurrentView}>
      {currentView === "dashboard" && <Dashboard />}
      {currentView === "history" && <History />}
    </Layout>
  );
}

export default App;