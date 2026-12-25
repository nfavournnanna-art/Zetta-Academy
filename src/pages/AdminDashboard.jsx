import React, { useEffect, useState } from 'react';

const API_BASE = 'https://your-api-domain.com';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem('zetta_admin_token');
        const res = await fetch(`${API_BASE}/api/admin/overview`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error('Dashboard fetch failed:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <div style={{ padding: '2rem' }}>Loading Zetta Academy Admin...</div>;
  if (!data) return <div style={{ padding: '2rem' }}>Unable to load dashboard data.</div>;

  const isOnline = data.serverHealth.status === 'Online';

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif', background: '#f8fafc' }}>
      {/* Sidebar */}
      <aside style={{ width: '240px', background: '#0f172a', color: '#fff', padding: '1.5rem' }}>
        <h2 style={{ marginBottom: '2rem', fontSize: '1.25rem' }}>Zetta Academy</h2>
        {['overview', 'students', 'courses', 'payments', 'logs'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              display: 'block',
              width: '100%',
              textAlign: 'left',
              padding: '0.75rem 1rem',
              marginBottom: '0.5rem',
              background: activeTab === tab ? '#1e293b' : 'transparent',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              textTransform: 'capitalize'
            }}
          >
            {tab}
          </button>
        ))}
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '2rem' }}>
        {/* Top Server Health Banner (UptimeRobot Live Data) */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: '#fff',
          padding: '1rem 1.5rem',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          marginBottom: '1.5rem'
        }}>
          <div>
            <strong>Backend Status: </strong>
            <span style={{ color: isOnline ? '#16a34a' : '#dc2626', fontWeight: 'bold' }}>
              ● {data.serverHealth.status}
            </span>
          </div>
          <div>Uptime: <strong>{data.serverHealth.uptimeRatio}%</strong></div>
          <div>Latency: <strong>{data.serverHealth.responseTimeMs} ms</strong></div>
        </div>

        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px' }}>
            <div style={{ color: '#64748b', fontSize: '0.875rem' }}>Total Students</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{data.stats.totalStudents}</div>
          </div>
          <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px' }}>
            <div style={{ color: '#64748b', fontSize: '0.875rem' }}>Active Courses</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{data.stats.activeCourses}</div>
          </div>
          <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px' }}>
            <div style={{ color: '#64748b', fontSize: '0.875rem' }}>Monthly Revenue</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{data.stats.monthlyRevenue}</div>
          </div>
        </div>

        {/* Dynamic Tab Panels */}
        {(activeTab === 'overview' || activeTab === 'students') && (
          <section style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
            <h3>Recent Student Enrollments</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid #e2e8f0' }}>
                  <th style={{ padding: '0.5rem' }}>Student</th>
                  <th style={{ padding: '0.5rem' }}>Course</th>
                  <th style={{ padding: '0.5rem' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {data.recentStudents.map((s) => (
                  <tr key={s.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '0.5rem' }}>{s.name}</td>
                    <td style={{ padding: '0.5rem' }}>{s.course}</td>
                    <td style={{ padding: '0.5rem' }}>{s.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {(activeTab === 'overview' || activeTab === 'payments') && (
          <section style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
            <h3>Recent Payments</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid #e2e8f0' }}>
                  <th style={{ padding: '0.5rem' }}>Ref</th>
                  <th style={{ padding: '0.5rem' }}>Student</th>
                  <th style={{ padding: '0.5rem' }}>Amount</th>
                  <th style={{ padding: '0.5rem' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {data.recentPayments.map((p) => (
                  <tr key={p.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '0.5rem' }}>{p.id}</td>
                    <td style={{ padding: '0.5rem' }}>{p.student}</td>
                    <td style={{ padding: '0.5rem' }}>{p.amount}</td>
                    <td style={{ padding: '0.5rem' }}>{p.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {(activeTab === 'overview' || activeTab === 'logs') && (
          <section style={{ background: '#0f172a', color: '#e2e8f0', padding: '1.5rem', borderRadius: '8px' }}>
            <h3 style={{ color: '#fff', marginBottom: '0.75rem' }}>Server & Activity Logs</h3>
            {data.logs.map((log, i) => (
              <div key={i} style={{ fontFamily: 'monospace', fontSize: '0.875rem', marginBottom: '0.35rem' }}>
                [{log.time}] <strong>{log.level}</strong>: {log.message}
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
