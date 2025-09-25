import React from "react";
import { useParams, useSearchParams } from "react-router-dom";

// Healthcare Agents
import LabResultsExtractorAiAgent from "./industrySpecificAgents/healthcare/labResultsExtractorAiAgent";

// Sales Agents
import LeadGeneration from "./industrySpecificAgents/Sales/leadgeneration";   
// Legal Agents
import ContractManagementAiAgent from "./industrySpecificAgents/legal/contractManagementAiAgent/contractManagementAiAgent";

// General Agents - Email Triage
import EmailTriageAiAgent from "./industrySpecificAgents/general/emailTriageAiAgent";

const AgentRouter = () => {
  const { agentId } = useParams();
  const [searchParams] = useSearchParams();

  // If there's a category query parameter but no agentId, show the AgentDisplay
  if (searchParams.get('category') && !agentId) {
    return <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      fontFamily: 'Manrope, sans-serif',
      background: '#ffffff',
      color: '#213547'
    }}>
      <div style={{
        background: '#ffffff',
        padding: '3rem',
        borderRadius: '20px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        textAlign: 'center',
        border: '1px solid #e0e0e0'
      }}>
        <h1 style={{
          fontFamily: 'Manrope',
          fontWeight: 700,
          fontSize: '42px',
          color: '#064EE3',
          margin: '0 0 1rem 0'
        }}>
          Agent Display
        </h1>
        <p style={{
          color: '#666',
          fontSize: '18px',
          margin: '0'
        }}>
          Select an agent to get started
        </p>
      </div>
    </div>;
  }

  // Map known agent ids to components
  const agentIdToComponent = {
    // Healthcare Agents
    "healthcare-agent-2": <LabResultsExtractorAiAgent />,

    // Sales Agents
    "sales-agent-1": <LeadGeneration />,
    
    // Legal Agents
    "legal-agent-1": <ContractManagementAiAgent />,

    // General Agents
    "general-agent-1": <EmailTriageAiAgent />,
  };

  return agentIdToComponent[agentId] || <div style={{ 
    minHeight: '100vh', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center',
    fontFamily: 'Manrope, sans-serif',
    background: '#ffffff',
    color: '#213547'
  }}>
    <div style={{
      background: '#ffffff',
      padding: '3rem',
      borderRadius: '20px',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
      textAlign: 'center',
      border: '1px solid #e0e0e0'
    }}>
      <h1 style={{
        fontFamily: 'Manrope',
        fontWeight: 700,
        fontSize: '42px',
        color: '#064EE3',
        margin: '0 0 1rem 0'
      }}>
        Agent Not Found
      </h1>
      <p style={{
        color: '#666',
        fontSize: '18px',
        margin: '0'
      }}>
        The requested agent could not be found
      </p>
    </div>
  </div>;
};

export default AgentRouter;
