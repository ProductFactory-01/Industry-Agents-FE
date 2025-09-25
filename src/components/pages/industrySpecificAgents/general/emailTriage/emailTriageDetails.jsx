import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Filter, 
  Send, 
  Database, 
  Brain, 
  MoveRight,
  Shield,
  Zap,
  BarChart3,
  Settings
} from 'lucide-react';

// Lightweight UI components
const Badge = ({ children, variant = 'outline', style = {} }) => {
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: '9999px',
    padding: '4px 12px',
    fontSize: '12px',
    fontWeight: 600,
    border: variant === 'secondary' ? '1px solid rgba(6, 78, 227, 0.2)' : '1px solid #d1d5db',
    color: variant === 'secondary' ? '#064EE3' : '#374151',
    background: variant === 'secondary' ? 'rgba(6, 78, 227, 0.05)' : '#ffffff',
    ...style,
  };
  return <span style={baseStyle}>{children}</span>;
};

const Button = ({ children, size = 'md', onClick, style = {} }) => {
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '12px',
    fontWeight: 600,
    fontSize: size === 'lg' ? '16px' : '14px',
    padding: size === 'lg' ? '16px 32px' : '12px 24px',
    cursor: 'pointer',
    border: 'none',
    background: 'linear-gradient(90deg, #064EE3 0%, #3D76EC 100%)',
    color: '#ffffff',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    ...style,
  };
  
  return (
    <button 
      onClick={onClick} 
      style={baseStyle}
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateY(-2px)';
        e.target.style.boxShadow = '0 10px 24px rgba(6, 78, 227, 0.3)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = 'none';
      }}
    >
      {children}
    </button>
  );
};

const Card = ({ children, style = {} }) => {
  const baseStyle = {
    borderRadius: '16px',
    border: '1px solid rgba(6, 78, 227, 0.1)',
    background: '#ffffff',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
    ...style,
  };
  return <div style={baseStyle}>{children}</div>;
};

export default function EmailTriageDetails() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      {/* Header Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)', 
        padding: '4rem 1.5rem',
        borderBottom: '1px solid rgba(6, 78, 227, 0.1)'
      }}>
        <div style={{ maxWidth: '1024px', margin: '0 auto', textAlign: 'center' }}>
          <Badge variant="secondary" style={{ marginBottom: '1.5rem' }}>
            AI Agent - General Operations
          </Badge>
          
          <h1 style={{ 
            fontSize: '48px', 
            fontWeight: 800, 
            marginBottom: '1.5rem', 
            background: 'linear-gradient(90deg,rgb(0, 0, 0) 0%,rgb(0, 0, 0) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            lineHeight: 1.5,
            fontFamily: 'Manrope, sans-serif'
          }}>
            Email Triage AI Agent
          </h1>
          
          <p style={{ 
            fontSize: '18px', 
            color: '#64748b', 
            marginBottom: '2rem', 
            maxWidth: '720px', 
            marginLeft: 'auto', 
            marginRight: 'auto',
            lineHeight: 1.6
          }}>
            Intelligent email management system that automatically sorts incoming emails by urgency and topic, 
            assigns them to appropriate departments, filters spam, and forwards high-priority emails for immediate attention.
          </p>
          
          <Button
            size="lg"
            onClick={() => navigate('/general/agent-1/run')}
          >
            <Zap size={20} style={{ marginRight: '8px' }} />
            Try now
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: '3rem 1.5rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* Agent Flow Panel */}
          <Card style={{ 
            padding: '2.5rem',
            marginBottom: '3rem',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
            border: '1px solid rgba(6, 78, 227, 0.2)',
            color: '#ffffff'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '0.5rem' }}>
                <div style={{ 
                  width: '8px', 
                  height: '8px', 
                  background: 'linear-gradient(90deg, #064EE3 0%, #3D76EC 100%)', 
                  borderRadius: '50%' 
                }} />
                <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#ffffff', margin: 0 }}>
                  Intelligent Email Processing Workflow
                </h2>
              </div>
              <p style={{ color: '#94a3b8', fontSize: '16px', margin: 0 }}>
                Automated LangGraph workflow for smart email triage and management
              </p>
            </div>
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              gap: '1.5rem', 
              flexWrap: 'wrap'
            }}>
              {[
                { 
                  icon: <Mail size={24} />, 
                  title: "Fetch Emails", 
                  description: "Connect to Gmail via IMAP and retrieve unread emails",
                  color: '#3b82f6'
                },
                { 
                  icon: <Brain size={24} />, 
                  title: "AI Classification", 
                  description: "Analyze content with Gemini/GROQ for topic and urgency detection",
                  color: '#8b5cf6'
                },
                { 
                  icon: <Database size={24} />, 
                  title: "Store & Analyze", 
                  description: "Save processed data to MongoDB with analytics tracking",
                  color: '#10b981'
                },
                { 
                  icon: <Filter size={24} />, 
                  title: "Smart Filtering", 
                  description: "Block spam and route emails to appropriate departments",
                  color: '#f59e0b'
                },
                { 
                  icon: <Send size={24} />, 
                  title: "Priority Forward", 
                  description: "Instant notifications for high-priority emails to managers",
                  color: '#ef4444'
                }
              ].map((step, index) => (
                <React.Fragment key={index}>
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    textAlign: 'center', 
                    flex: '1', 
                    minWidth: '140px',
                    maxWidth: '160px'
                  }}>
                    <div style={{ 
                      background: `linear-gradient(135deg, ${step.color}20 0%, ${step.color}40 100%)`, 
                      color: step.color,
                      borderRadius: '16px', 
                      width: '64px', 
                      height: '64px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      marginBottom: '1rem',
                      border: `2px solid ${step.color}30`,
                      boxShadow: `0 8px 24px ${step.color}20`
                    }}>
                      {step.icon}
                    </div>
                    <h4 style={{ 
                      fontWeight: 600, 
                      fontSize: '16px', 
                      color: '#ffffff', 
                      margin: '0 0 0.5rem 0',
                      lineHeight: '1.3' 
                    }}>
                      {step.title}
                    </h4>
                    <p style={{ 
                      color: '#94a3b8', 
                      fontSize: '13px', 
                      margin: '0', 
                      lineHeight: '1.4',
                      fontWeight: 400 
                    }}>
                      {step.description}
                    </p>
                  </div>
                  
                  {index < 4 && (
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      margin: '0 0.5rem',
                      marginTop: '-2rem'
                    }}>
                      <MoveRight style={{ 
                        color: 'rgba(6, 78, 227, 0.6)', 
                        width: '20px', 
                        height: '20px'
                      }} />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </Card>

          {/* Features Grid */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '2rem',
            marginBottom: '3rem'
          }}>
            
            {/* Key Features */}
            {/* <Card style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px',
                  background: 'linear-gradient(90deg, #064EE3 0%, #3D76EC 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff'
                }}>
                  <Settings size={20} />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
                  Key Features
                </h3>
              </div>
              
              <div style={{ space: '1rem' }}>
                {[
                  'AI-powered topic classification (Support, Sales, HR, General, Spam)',
                  'Intelligent urgency detection (High, Medium, Low)',
                  'Automated department routing and forwarding',
                  'Advanced spam filtering with 98%+ accuracy',
                  'PDF attachment processing and text extraction',
                  'Real-time analytics and performance tracking',
                  'Google Drive integration for file storage',
                  'MongoDB Atlas for scalable data management'
                ].map((feature, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    alignItems: 'flex-start', 
                    gap: '8px',
                    marginBottom: '12px'
                  }}>
                    <div style={{ 
                      width: '6px', 
                      height: '6px',
                      background: 'linear-gradient(90deg, #064EE3 0%, #3D76EC 100%)',
                      borderRadius: '50%',
                      marginTop: '6px'
                    }} />
                    <span style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.5 }}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </Card> */}

            {/* Performance Metrics */}
            {/* <Card style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px',
                  background: 'linear-gradient(90deg, #10b981 0%, #34d399 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff'
                }}>
                  <BarChart3 size={20} />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
                  Performance Metrics
                </h3>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                {[
                  { value: '98%+', label: 'Spam Detection', color: '#ef4444' },
                  { value: '1.2s', label: 'Avg Processing', color: '#3b82f6' },
                  { value: '95%+', label: 'AI Accuracy', color: '#8b5cf6' },
                  { value: '24/7', label: 'Availability', color: '#10b981' }
                ].map((metric, index) => (
                  <div key={index} style={{ textAlign: 'center' }}>
                    <div style={{ 
                      fontSize: '28px', 
                      fontWeight: 800, 
                      color: metric.color,
                      marginBottom: '4px'
                    }}>
                      {metric.value}
                    </div>
                    <div style={{ 
                      fontSize: '13px', 
                      color: '#64748b',
                      fontWeight: 500
                    }}>
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
              
              <div style={{ 
                marginTop: '1.5rem', 
                padding: '1rem',
                background: 'rgba(16, 185, 129, 0.05)',
                borderRadius: '8px',
                border: '1px solid rgba(16, 185, 129, 0.2)'
              }}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#10b981', marginBottom: '4px' }}>
                  Production Ready
                </div>
                <div style={{ fontSize: '13px', color: '#64748b' }}>
                  Handles thousands of emails per day with enterprise-grade reliability
                </div>
              </div>
            </Card> */}

            {/* System Integration */}
            {/* <Card style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px',
                  background: 'linear-gradient(90deg, #8b5cf6 0%, #a855f7 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff'
                }}>
                  <Shield size={20} />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
                  System Status
                </h3>
              </div>
              
              <div style={{ space: '1rem' }}>
                {[
                  { service: 'MongoDB Atlas', status: 'Connected', color: '#10b981' },
                  { service: 'Gmail IMAP/SMTP', status: 'Active', color: '#10b981' },
                  { service: 'AI Classification', status: 'Online', color: '#10b981' },
                  { service: 'Email Processing', status: 'Running', color: '#10b981' },
                  { service: 'Analytics Engine', status: 'Operational', color: '#10b981' },
                  { service: 'Google Drive', status: 'Optional', color: '#f59e0b' }
                ].map((item, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 0',
                    borderBottom: index < 5 ? '1px solid #f1f5f9' : 'none'
                  }}>
                    <span style={{ fontSize: '14px', color: '#64748b' }}>{item.service}</span>
                    <div style={{ 
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}>
                      <div style={{ 
                        width: '8px', 
                        height: '8px',
                        background: item.color,
                        borderRadius: '50%'
                      }} />
                      <span style={{ 
                        fontSize: '13px', 
                        fontWeight: 600,
                        color: item.color
                      }}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card> */}

            {/* Getting Started */}
            {/* <Card style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px',
                  background: 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff'
                }}>
                  <Zap size={20} />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
                  Getting Started
                </h3>
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '14px', color: '#64748b', marginBottom: '1rem' }}>
                  The agent automatically processes emails sent to your configured Gmail account:
                </div>
                
                <div style={{ 
                  background: 'rgba(6, 78, 227, 0.05)', 
                  padding: '12px', 
                  borderRadius: '8px', 
                  fontSize: '13px',
                  fontFamily: 'monospace',
                  color: '#064EE3',
                  marginBottom: '8px',
                  border: '1px solid rgba(6, 78, 227, 0.2)'
                }}>
                  pf1testt@gmail.com
                </div>
                
                <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '1rem' }}>
                  Send test emails with different content types to see classification in action:
                </div>
                
                <div style={{ space: '8px' }}>
                  {[
                    { type: 'Support', example: '"URGENT: System is down"' },
                    { type: 'Sales', example: '"Demo request for 100 users"' },
                    { type: 'HR', example: '"Job application attached"' }
                  ].map((example, index) => (
                    <div key={index} style={{ 
                      display: 'flex', 
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '8px'
                    }}>
                      <div style={{ 
                        fontSize: '11px',
                        padding: '2px 6px',
                        background: 'rgba(6, 78, 227, 0.1)',
                        color: '#064EE3',
                        borderRadius: '4px',
                        fontWeight: 600
                      }}>
                        {example.type}
                      </div>
                      <span style={{ fontSize: '13px', color: '#64748b', fontStyle: 'italic' }}>
                        {example.example}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              <Button
                onClick={() => navigate('/general/agent-1/run')}
                style={{ width: '100%' }}
              >
                Launch Dashboard
              </Button>
            </Card> */}
          </div>
          
          {/* Technical Architecture */}
          {/* <Card style={{ 
            padding: '2.5rem',
            background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
            border: '1px solid rgba(6, 78, 227, 0.1)'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <h3 style={{ 
                fontSize: '24px', 
                fontWeight: 700, 
                color: '#1e293b',
                marginBottom: '0.5rem'
              }}>
                Technical Architecture
              </h3>
              <p style={{ color: '#64748b', fontSize: '16px', margin: 0 }}>
                Built on modern, scalable technology stack for enterprise deployment
              </p>
            </div>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.5rem'
            }}>
              {[
                { 
                  title: 'LangGraph Workflow',
                  description: 'Orchestrated email processing pipeline',
                  tech: 'Python • LangChain'
                },
                { 
                  title: 'AI Classification',
                  description: 'Gemini & GROQ integration',
                  tech: 'Google AI • GROQ'
                },
                { 
                  title: 'Database',
                  description: 'MongoDB Atlas cloud database',
                  tech: 'MongoDB • Analytics'
                },
                { 
                  title: 'Email Integration',
                  description: 'Gmail IMAP/SMTP connection',
                  tech: 'IMAP • SMTP'
                },
                { 
                  title: 'API Backend',
                  description: 'FastAPI REST endpoints',
                  tech: 'FastAPI • Pydantic'
                },
                { 
                  title: 'Frontend Dashboard',
                  description: 'React-based management UI',
                  tech: 'React • Modern UI'
                }
              ].map((item, index) => (
                <div key={index} style={{ 
                  padding: '1.5rem',
                  background: '#ffffff',
                  borderRadius: '12px',
                  border: '1px solid rgba(6, 78, 227, 0.1)',
                  textAlign: 'center'
                }}>
                  <h4 style={{ 
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#1e293b',
                    marginBottom: '0.5rem'
                  }}>
                    {item.title}
                  </h4>
                  <p style={{ 
                    fontSize: '13px',
                    color: '#64748b',
                    marginBottom: '0.75rem',
                    lineHeight: 1.4
                  }}>
                    {item.description}
                  </p>
                  <div style={{ 
                    fontSize: '11px',
                    color: '#064EE3',
                    fontWeight: 600,
                    background: 'rgba(6, 78, 227, 0.05)',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    display: 'inline-block'
                  }}>
                    {item.tech}
                  </div>
                </div>
              ))}
            </div>
          </Card> */}
        </div>
      </div>
    </div>
  );
}