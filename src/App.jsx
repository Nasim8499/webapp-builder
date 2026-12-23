import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Index from "./pages/Index.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import Dashboard from "./pages/system/Dashboard.jsx";
import Settings from "./pages/system/Settings.jsx";
import Logs from "./pages/system/Logs.jsx";
import Services from "./pages/system/Services.jsx";
import EnvironmentVariables from "./pages/system/EnvironmentVariables.jsx";
import DeploymentHistory from "./pages/system/DeploymentHistory.jsx";
import ResourceMonitor from "./pages/system/ResourceMonitor.jsx";
import NetworkTopology from "./pages/system/NetworkTopology.jsx";
import BuildLogs from "./pages/system/BuildLogs.jsx";
import Volumes from "./pages/system/Volumes.jsx";
import Secrets from "./pages/system/Secrets.jsx";
import HealthChecks from "./pages/system/HealthChecks.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route exact path="/" element={<Index />} />
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/logs" element={<Logs />} />
          <Route path="/services" element={<Services />} />
          <Route path="/environment-variables" element={<EnvironmentVariables />} />
          <Route path="/deployment-history" element={<DeploymentHistory />} />
          <Route path="/resource-monitor" element={<ResourceMonitor />} />
          <Route path="/network-topology" element={<NetworkTopology />} />
          <Route path="/build-logs" element={<BuildLogs />} />
          <Route path="/volumes" element={<Volumes />} />
          <Route path="/secrets" element={<Secrets />} />
          <Route path="/health-checks" element={<HealthChecks />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
