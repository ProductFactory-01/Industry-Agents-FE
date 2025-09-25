import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mail,
  Brain,
  Database,
  AlertTriangle,
  CheckCircle,
  Filter,
  Search,
  RefreshCw,
  Play,
  BarChart3,
  Clock,
  Shield,
  Zap,
  ArrowLeft,
  Settings,
  Activity,
  Users,
  UserCheck,
  Calendar,
  FileText,
  TrendingUp
} from 'lucide-react';

const EmailTriageAiAgent = () => {
  const navigate = useNavigate();
  const [systemStatus, setSystemStatus] = useState(null);
  const [emails, setEmails] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTopic, setFilterTopic] = useState('');
  const [filterUrgency, setFilterUrgency] = useState('');
  // HR specific state
  const [hrAnalytics, setHrAnalytics] = useState(null);
  const [pendingApprovals, setPendingApprovals] = useState([]);
  const [hrLoading, setHrLoading] = useState(false);

  // API Base URL
  const API_BASE = 'http://localhost:8000/general/email-triage';

  // Fetch system health status
  const fetchSystemStatus = async () => {
    try {
      const response = await fetch(`${API_BASE}/health`);
      const data = await response.json();
      setSystemStatus(data);
    } catch (error) {
      console.error('Failed to fetch system status:', error);
    }
  };

  // Fetch HR analytics
  const fetchHRAnalytics = async () => {
    try {
      const response = await fetch(`${API_BASE}/hr/analytics`);
      const data = await response.json();
      if (data.success) {
        setHrAnalytics(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch HR analytics:', error);
    }
  };

  // Fetch pending HR approvals
  const fetchPendingApprovals = async () => {
    try {
      const response = await fetch(`${API_BASE}/hr/pending-approvals`);
      const data = await response.json();
      if (data.success) {
        setPendingApprovals(data.data || []);
      }
    } catch (error) {
      console.error('Failed to fetch pending approvals:', error);
    }
  };

  // Fetch emails with filters
  const fetchEmails = async () => {
    try {
      setLoading(true);
      let url = `${API_BASE}/emails?limit=20`;
      if (filterTopic) url += `&topic=${filterTopic}`;
      if (filterUrgency) url += `&urgency=${filterUrgency}`;
      if (searchTerm) url += `&search=${searchTerm}`;

      const response = await fetch(url);
      const data = await response.json();
      if (data.success) {
        setEmails(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch emails:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch analytics
  const fetchAnalytics = async () => {
    try {
      const response = await fetch(`${API_BASE}/analytics`);
      const data = await response.json();
      if (data.success) {
        setAnalytics(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    }
  };

  // Fetch recent activity (derived from analytics endpoint)
  const fetchRecentActivity = async () => {
    try {
      const response = await fetch(`${API_BASE}/analytics`);
      const data = await response.json();
      if (data.success) {
        const recent = data?.data?.recent_activity?.high_priority_emails || [];
        // Normalize to UI's expected shape
        const normalized = recent.map((item) => ({
          status_icon: '✅',
          subject: item.subject || 'No Subject',
          spam: !!item.spam_flag,
          type: item.topic || 'General',
          sender: item.sender_email || item.sender || 'unknown@unknown',
          ai_provider: item.ai_provider || 'None',
          forwarded: (item.urgency === 'high') && !item.spam_flag,
          timestamp_formatted: item.timestamp_formatted,
          time_ago: undefined
        }));
        setRecentActivity(normalized);
      }
    } catch (error) {
      console.error('Failed to fetch recent activity:', error);
    }
  };

  // Trigger the complete triage workflow
  const runTriageWorkflow = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/triage-emails`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ force_fetch: false, limit: 10 })
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data?.detail || data?.message || 'Triage failed');
      }
      // Refresh UI datasets
      await Promise.all([
        fetchEmails(),
        fetchAnalytics(),
        fetchRecentActivity(),
      ]);
      // Optional UX feedback
      try { alert(data.message || 'Triage completed'); } catch (_) {}
    } catch (error) {
      console.error('Failed to run triage workflow:', error);
      try { alert(`Failed to run triage: ${error.message || error}`); } catch (_) {}
    } finally {
      setLoading(false);
    }
  };

  // Create demo emails
  const createDemoEmails = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/simulate-test-emails`, {
        method: 'POST'
      });
      const data = await response.json();

      if (data.success) {
        await Promise.all([fetchEmails(), fetchAnalytics(), fetchRecentActivity()]);
        alert(`Created ${data.data.created_count} demo emails for testing!`);
      }
    } catch (error) {
      console.error('Failed to create demo emails:', error);
    } finally {
      setLoading(false);
    }
  };

  // Load initial data
  useEffect(() => {
    fetchSystemStatus();
    fetchEmails();
    fetchAnalytics();
    fetchRecentActivity();
    // Preload HR data as well
    fetchHRAnalytics();
    fetchPendingApprovals();
  }, []);

  // Reload data when filters change
  useEffect(() => {
    fetchEmails();
  }, [filterTopic, filterUrgency, searchTerm]);

  // UI Components
  const StatusIndicator = ({ status, label }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <div style={{
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        background: status ? 'linear-gradient(90deg, #10b981 0%, #34d399 100%)' : '#ef4444'
      }} />
      <span style={{ fontSize: '13px', color: status ? '#10b981' : '#ef4444', fontWeight: 600 }}>
        {label}
      </span>
    </div>
  );

  const MetricCard = ({ title, value, icon, color = '#064EE3', subtitle }) => (
    <div style={{
      background: '#ffffff',
      border: '1px solid rgba(6, 78, 227, 0.1)',
      borderRadius: '16px',
      padding: '1.5rem',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <h3 style={{ fontSize: '14px', fontWeight: 600, color: '#64748b', margin: 0 }}>
          {title}
        </h3>
        <div style={{ color: color }}>{icon}</div>
      </div>
      <div style={{ fontSize: '28px', fontWeight: 800, color: color, marginBottom: '4px' }}>
        {value}
      </div>
      {subtitle && (
        <div style={{ fontSize: '12px', color: '#94a3b8' }}>
          {subtitle}
        </div>
      )}
    </div>
  );

  const EmailCard = ({ email }) => {
    const getTopicColor = (topic) => {
      const colors = {
        'Support': '#ef4444',
        'Sales': '#10b981',
        'HR': '#8b5cf6',
        'General': '#6b7280',
        'Spam': '#f59e0b'
      };
      return colors[topic] || '#6b7280';
    };

    const getUrgencyIcon = (urgency) => {
      if (urgency === 'high') return '🚨';
      if (urgency === 'medium') return '📋';
      return '📝';
    };

    return (
      <div style={{
        background: '#ffffff',
        border: '1px solid rgba(6, 78, 227, 0.1)',
        borderRadius: '12px',
        padding: '1rem',
        marginBottom: '0.75rem',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(6, 78, 227, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
      }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span style={{ fontSize: '16px' }}>{getUrgencyIcon(email.urgency)}</span>
              <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#1e293b', margin: 0, lineHeight: 1.3 }}>
                {email.subject}
              </h4>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span style={{ fontSize: '14px', color: '#64748b' }}>
                From: {email.sender_email}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
            <div style={{
              background: getTopicColor(email.topic) + '15',
              color: getTopicColor(email.topic),
              padding: '2px 8px',
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: 600
            }}>
              {email.topic}
            </div>
            {email.spam_flag && (
              <div style={{
                background: '#fef3c7',
                color: '#d97706',
                padding: '2px 6px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: 600
              }}>
                SPAM
              </div>
            )}
          </div>
        </div>

        <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '0.75rem', lineHeight: 1.4 }}>
          {email.body_excerpt}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>
            {email.timestamp_formatted} • AI: {email.ai_provider}
          </div>
          {email.department_assigned && (
            <div style={{
              background: 'rgba(6, 78, 227, 0.1)',
              color: '#064EE3',
              padding: '2px 6px',
              borderRadius: '6px',
              fontSize: '11px',
              fontWeight: 600
            }}>
              → {email.department_assigned.split('@')[0].toUpperCase()}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'Manrope, sans-serif' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(90deg, #064EE3 0%, #3D76EC 100%)',
        color: '#ffffff',
        padding: '1.5rem 2rem',
        boxShadow: '0 4px 12px rgba(6, 78, 227, 0.15)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={() => navigate('/general/agent-1')}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                color: '#ffffff',
                padding: '8px',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 style={{ fontSize: '24px', fontWeight: 700, margin: 0 }}>
                Email Triage AI Agent
              </h1>
              <p style={{ fontSize: '14px', opacity: 0.9, margin: 0 }}>
                Intelligent email processing and management dashboard
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {systemStatus && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '13px' }}>
                <StatusIndicator status={systemStatus.system_status?.mongodb} label="Database" />
                <StatusIndicator status={systemStatus.system_status?.gmail} label="Gmail" />
                <StatusIndicator status={systemStatus.system_status?.gemini_ai || systemStatus.system_status?.groq_ai} label="AI" />
              </div>
            )}

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={createDemoEmails}
                disabled={loading}
                style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: 'none',
                  color: '#ffffff',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontSize: '14px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Database size={16} />
                Demo Data
              </button>

              <button
                onClick={runTriageWorkflow}
                disabled={loading}
                style={{
                  background: '#ffffff',
                  border: 'none',
                  color: '#064EE3',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontSize: '14px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                {loading ? <RefreshCw size={16} className="spin" /> : <Play size={16} />}
                {loading ? 'Processing...' : 'Run Triage'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={{ background: '#ffffff', borderBottom: '1px solid rgba(6, 78, 227, 0.1)', padding: '0 2rem' }}>
        <div style={{ display: 'flex', gap: '2rem' }}>
          {[
            { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 size={16} /> },
            { id: 'emails', label: 'Emails', icon: <Mail size={16} /> },
            { id: 'activity', label: 'Activity', icon: <Activity size={16} /> },
            { id: 'hr', label: 'HR', icon: <Users size={16} /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'none',
                border: 'none',
                padding: '1rem 0',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 600,
                color: activeTab === tab.id ? '#064EE3' : '#64748b',
                borderBottom: activeTab === tab.id ? '2px solid #064EE3' : '2px solid transparent',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'color 0.2s ease'
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: '2rem' }}>
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            {/* Metrics Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
              <MetricCard
                title="Total Emails Processed"
                value={analytics?.summary?.total_emails || '0'}
                icon={<Mail size={20} />}
                color="#064EE3"
                subtitle="All time processing count"
              />
              <MetricCard
                title="Spam Filtered"
                value={analytics?.summary?.spam_filtered || '0'}
                icon={<Shield size={20} />}
                color="#ef4444"
                subtitle={`${analytics?.summary?.spam_percentage || 0}% of total emails`}
              />
              <MetricCard
                title="High Priority"
                value={analytics?.summary?.high_priority || '0'}
                icon={<AlertTriangle size={20} />}
                color="#f59e0b"
                subtitle="Urgent emails forwarded"
              />
              {/* <MetricCard
                title="AI Classification"
                value={analytics?.performance?.classification_accuracy || '95%'}
                icon={<Brain size={20} />}
                color="#8b5cf6"
                subtitle="Processing accuracy rate"
              /> */}
            </div>

            {/* Charts and Analytics */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
              {/* Topic Distribution */}
              <div style={{
                background: '#ffffff',
                border: '1px solid rgba(6, 78, 227, 0.1)',
                borderRadius: '16px',
                padding: '1.5rem',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
              }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BarChart3 size={20} />
                  Email Topic Distribution
                </h3>

                <div style={{ space: '1rem' }}>
                  {analytics?.distributions?.topics?.map((topic, index) => (
                    <div key={index} style={{ marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <span style={{ fontSize: '14px', fontWeight: 600, color: '#1e293b' }}>
                          {topic._id}
                        </span>
                        <span style={{ fontSize: '14px', color: '#64748b' }}>
                          {topic.count} emails
                        </span>
                      </div>
                      <div style={{
                        width: '100%',
                        height: '8px',
                        background: '#f1f5f9',
                        borderRadius: '4px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${(topic.count / (analytics?.summary?.total_emails || 1)) * 100}%`,
                          height: '100%',
                          background: {
                            'Support': 'linear-gradient(90deg, #ef4444 0%, #f87171 100%)',
                            'Sales': 'linear-gradient(90deg, #10b981 0%, #34d399 100%)',
                            'HR': 'linear-gradient(90deg, #8b5cf6 0%, #a855f7 100%)',
                            'General': 'linear-gradient(90deg, #6b7280 0%, #9ca3af 100%)',
                            'Spam': 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%)'
                          }[topic._id] || 'linear-gradient(90deg, #064EE3 0%, #3D76EC 100%)',
                          borderRadius: '4px'
                        }} />
                      </div>
                    </div>
                  )) || []}
                </div>
              </div>

              {/* System Status */}
              <div style={{
                background: '#ffffff',
                border: '1px solid rgba(6, 78, 227, 0.1)',
                borderRadius: '16px',
                padding: '1.5rem',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
              }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Settings size={20} />
                  System Health
                </h3>

                <div style={{ space: '1rem' }}>
                  {systemStatus?.components && Object.entries(systemStatus.components).map(([key, value]) => (
                    <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ fontSize: '14px', color: '#1e293b', textTransform: 'capitalize' }}>
                        {key.replace(/_/g, ' ')}
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: value.includes('✅') ? '#10b981' : value.includes('⚠️') ? '#f59e0b' : '#ef4444' }}>
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Performance Metrics */}
                <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(6, 78, 227, 0.05)', borderRadius: '8px', border: '1px solid rgba(6, 78, 227, 0.2)' }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#064EE3', marginBottom: '0.5rem' }}>
                    Performance
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.4 }}>
                    • Processing: {analytics?.performance?.average_processing_time || '1.2s'}<br />
                    • Uptime: 99.9%<br />
                    • Accuracy: {analytics?.performance?.classification_accuracy || '95%'}
                  </div>
                </div>
              </div>
            </div>

            {/* Recent High Priority Emails */}
            <div style={{
              background: '#ffffff',
              border: '1px solid rgba(6, 78, 227, 0.1)',
              borderRadius: '16px',
              padding: '1.5rem',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1e293b', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertTriangle size={20} />
                Recent High Priority Emails
              </h3>

              <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                {analytics?.recent_activity?.high_priority_emails?.slice(0, 5).map((email, index) => (
                  <EmailCard key={index} email={email} />
                )) || (
                  <div style={{ textAlign: 'center', color: '#64748b', fontSize: '14px', padding: '2rem' }}>
                    No high priority emails found
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Emails Tab */}
        {activeTab === 'emails' && (
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            {/* Search and Filter Controls */}
            <div style={{
              background: '#ffffff',
              border: '1px solid rgba(6, 78, 227, 0.1)',
              borderRadius: '16px',
              padding: '1.5rem',
              marginBottom: '2rem',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
            }}>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: '1', minWidth: '250px' }}>
                  <Search size={18} style={{ color: '#64748b' }} />
                  <input
                    type="text"
                    placeholder="Search emails by subject, sender..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '14px',
                      outline: 'none'
                    }}
                  />
                </div>
                
                <select
                  value={filterTopic}
                  onChange={(e) => setFilterTopic(e.target.value)}
                  style={{
                    padding: '8px 12px',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px',
                    outline: 'none',
                    minWidth: '120px'
                  }}
                >
                  <option value="">All Topics</option>
                  <option value="Support">Support</option>
                  <option value="Sales">Sales</option>
                  <option value="HR">HR</option>
                  <option value="General">General</option>
                  <option value="Spam">Spam</option>
                </select>
                
                <select
                  value={filterUrgency}
                  onChange={(e) => setFilterUrgency(e.target.value)}
                  style={{
                    padding: '8px 12px',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px',
                    outline: 'none',
                    minWidth: '120px'
                  }}
                >
                  <option value="">All Urgency</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setFilterTopic('');
                    setFilterUrgency('');
                  }}
                  style={{
                    background: 'linear-gradient(90deg, #064EE3 0%, #3D76EC 100%)',
                    color: '#ffffff',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <Filter size={16} />
                  Clear
                </button>
              </div>
            </div>

            {/* Email List */}
            <div style={{
              background: '#ffffff',
              border: '1px solid rgba(6, 78, 227, 0.1)',
              borderRadius: '16px',
              padding: '1.5rem',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
            }}>
              <div style={{ 
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.5rem'
              }}>
                <h3 style={{ 
                  fontSize: '18px', 
                  fontWeight: 700, 
                  color: '#1e293b',
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <Mail size={20} />
                  Processed Emails ({emails.length})
                </h3>
                
                <button
                  onClick={fetchEmails}
                  disabled={loading}
                  style={{
                    background: 'rgba(6, 78, 227, 0.1)',
                    color: '#064EE3',
                    border: 'none',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <RefreshCw size={14} />
                  Refresh
                </button>
              </div>
              
              <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                {loading ? (
                  <div style={{ 
                    textAlign: 'center', 
                    color: '#64748b', 
                    fontSize: '14px',
                    padding: '2rem'
                  }}>
                    Loading emails...
                  </div>
                ) : emails.length > 0 ? (
                  emails.map((email, index) => (
                    <EmailCard key={email._id || index} email={email} />
                  ))
                ) : (
                  <div style={{ 
                    textAlign: 'center', 
                    color: '#64748b', 
                    fontSize: '14px',
                    padding: '2rem'
                  }}>
                    No emails found. Try running the email triage workflow or create demo data.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Activity Tab */}
        {activeTab === 'activity' && (
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{
              background: '#ffffff',
              border: '1px solid rgba(6, 78, 227, 0.1)',
              borderRadius: '16px',
              padding: '1.5rem',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
            }}>
              <h3 style={{ 
                fontSize: '18px', 
                fontWeight: 700, 
                color: '#1e293b',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <Activity size={20} />
                Recent Processing Activity
              </h3>
              
              <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                {recentActivity.length > 0 ? (
                  recentActivity.map((activity, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '1rem',
                      padding: '1rem 0',
                      borderBottom: index < recentActivity.length - 1 ? '1px solid #f1f5f9' : 'none'
                    }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        background: activity.urgency === 'high' ? '#ef4444' : activity.urgency === 'medium' ? '#f59e0b' : '#10b981',
                        borderRadius: '50%',
                        marginTop: '6px'
                      }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                          <span style={{ fontSize: '16px' }}>{activity.status_icon}</span>
                          <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#1e293b', margin: 0 }}>
                            {activity.subject}
                          </h4>
                          <div style={{
                            background: activity.spam ? '#fef3c7' : 'rgba(6, 78, 227, 0.1)',
                            color: activity.spam ? '#d97706' : '#064EE3',
                            padding: '2px 6px',
                            borderRadius: '6px',
                            fontSize: '11px',
                            fontWeight: 600
                          }}>
                            {activity.spam ? 'SPAM' : activity.type}
                          </div>
                        </div>
                        <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '4px' }}>
                          From: {activity.sender} • {activity.ai_provider} classification
                          {activity.forwarded && ' • Forwarded to department'}
                        </div>
                        <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                          {activity.timestamp_formatted || activity.time_ago}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div style={{ 
                    textAlign: 'center', 
                    color: '#64748b', 
                    fontSize: '14px',
                    padding: '2rem'
                  }}>
                    No recent activity found
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailTriageAiAgent;