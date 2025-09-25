import { Routes, Route } from "react-router-dom";
import Home from "../components/pages/home";

// Healthcare Agents

// Sales Agents

// Legal Agents

// General Agents - Email Triage
import EmailTriageAiAgent from "../components/pages/industrySpecificAgents/general/emailTriage/emailTriageAiAgent";
import EmailTriageDetails from "../components/pages/industrySpecificAgents/general/emailTriage/emailTriageDetails";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      
      {/* Healthcare Routes */}
      
      {/* Retail Routes */}
      
      {/* Fintech Routes */}

      {/* Sales Routes */}

      {/* Legal Routes */}
      
      {/* General Routes - Email Triage */}
      <Route path="/general/agent-1" element={<EmailTriageDetails />} />
      <Route path="/general/agent-1/run" element={<EmailTriageAiAgent />} />

    </Routes>
  );
}
