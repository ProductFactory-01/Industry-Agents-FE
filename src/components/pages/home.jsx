import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [selectedIndustry, setSelectedIndustry] = useState('');

  const agentNames = {
    healthcare: [
      'Lab Results Extractor AI Agent',
    ],
    sales: ['Lead Generation AI Agent'],
    legal: ['Contract Management AI Agent', 'Legal Document Classifier AI Agent'],
    general: ['Email Triage AI Agent', 'HR Email Segregation AI Agent'],
  };

  const industries = [
    { id: 'healthcare', name: 'Healthcare', count: 1 },
    { id: 'general', name: 'General', count: 1 },
    { id: 'sales', name: 'Sales & Marketing', count: 1 },
    { id: 'legal', name: 'Legal & Compliance', count: 1 }
  ];

  const handleIndustryClick = (industry) => {
    setSelectedIndustry(industry);
  };

  const handleAgentClick = (industry, agentNumber) => {
    navigate(`/${industry}/agent-${agentNumber}`);
  };

  const renderAgentCards = (industry, count) => {
    const cards = [];
    for (let i = 1; i <= count; i++) {
      cards.push(
        <div
          key={i}
          onClick={() => handleAgentClick(industry, i)}
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '1.5rem',
            border: '1px solid #e0e0e0',
            cursor: 'pointer',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.borderColor = '#064EE3';
            e.currentTarget.style.boxShadow = '0 10px 24px rgba(6, 78, 227, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.borderColor = '#e0e0e0';
            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
          }}
        >
          {/* Gradient background */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '60px',
            background: 'linear-gradient(135deg, #d3d3d3, rgb(0 14 85), rgb(223 234 255))',
            borderRadius: '16px 16px 0 0'
          }} />
          
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{
              background: '#f0f4ff',
              color: '#064EE3',
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 600,
              display: 'inline-block',
              marginBottom: '1rem',
              textTransform: 'uppercase'
            }}>
              {industry.toUpperCase()}
            </div>
            
            <h3 style={{
              color: '#213547',
              fontSize: '20px',
              fontWeight: 700,
              margin: '0 0 1rem 0',
              fontFamily: 'Manrope, sans-serif'
            }}>
              {agentNames[industry]?.[i - 1] || `Agent ${i}`}
            </h3>
            
            <div style={{ marginTop: '1rem' }}>
              <div style={{
                color: '#666',
                fontSize: '12px',
                fontWeight: 600,
                marginBottom: '8px',
                textTransform: 'uppercase'
              }}>
                Workflows
              </div>
              <div style={{
                background: '#f0f4ff',
                color: '#064EE3',
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '14px',
                marginBottom: '4px',
                display: 'inline-block',
                marginRight: '8px'
              }}>
                Workflow {i}
              </div>
            </div>
          </div>
        </div>
      );
    }
    return cards;
  };

  return (
    <div style={{ 
      minHeight: '100dvh', 
      width: '100%',
      background: '#ffffff',
      fontFamily: 'Manrope, sans-serif',
      color: '#213547',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <div style={{ 
        padding: '2rem 3rem',
        borderBottom: '1px solid #e0e0e0'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: '#000000',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            fontWeight: 'bold',
            color: '#fff'
          }}>
            ⚡
          </div>
          <span style={{ fontSize: '24px', fontWeight: 'bold' }}>Home</span>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <h1 style={{
            fontFamily: 'Manrope',
            fontWeight: 700,
            fontSize: '48px',
            color: '#064EE3',
            margin: '0 0 1rem 0'
          }}>
            AI Agents
          </h1>
          <p style={{
            color: '#666',
            fontSize: '18px',
            margin: '0 0 0.5rem 0'
          }}>
            Access 200+ industry-ready workflows. Tailor them to your needs in minutes. Launch instantly.
          </p>
          <p style={{
            color: '#666',
            fontSize: '18px',
            margin: '0'
          }}>
            These aren’t prototypes—they’re fully functional AI agents!
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ 
        display: 'flex', 
        flex: 1,
        padding: '2rem 3rem'
      }}>
        {/* Left Sidebar - Filter */}
        <div style={{ 
          width: '300px',
          marginRight: '3rem'
        }}>
          <h2 style={{
            color: '#213547',
            fontSize: '18px',
            fontWeight: 700,
            marginBottom: '1.5rem'
          }}>
            Filter
          </h2>
          
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{
              color: '#213547',
              fontSize: '16px',
              fontWeight: 600,
              marginBottom: '1rem'
            }}>
              By Industry
            </h3>
            {industries.map((industry) => (
              <div
                key={industry.id}
                onClick={() => handleIndustryClick(industry.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '8px 0',
                  cursor: 'pointer',
                  color: selectedIndustry === industry.id ? '#064EE3' : '#666',
                  backgroundColor: selectedIndustry === industry.id ? '#f0f4ff' : 'transparent',
                  borderRadius: '8px',
                  paddingLeft: '8px',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  border: `2px solid ${selectedIndustry === industry.id ? '#064EE3' : '#666'}`,
                  backgroundColor: selectedIndustry === industry.id ? '#064EE3' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {selectedIndustry === industry.id && (
                    <div style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      backgroundColor: '#fff'
                    }} />
                  )}
                </div>
                <span style={{ fontSize: '14px' }}>{industry.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Content - Agent Cards */}
        <div style={{ flex: 1 }}>
          {selectedIndustry ? (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1.5rem'
            }}>
              {renderAgentCards(selectedIndustry, industries.find(i => i.id === selectedIndustry)?.count || 0)}
            </div>
          ) : (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '400px',
              color: '#999',
              fontSize: '18px'
            }}>
              Select an industry to view available agents
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;