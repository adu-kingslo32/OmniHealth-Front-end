import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function PatientDashboard() {
  const navigate = useNavigate();
  const raw = localStorage.getItem('patientUser');
  const patient = raw ? JSON.parse(raw) : { firstName: 'Patient', lastName: '' };

  const handleLogout = () => {
    localStorage.removeItem('patientToken');
    localStorage.removeItem('patientUser');
    navigate('/tenant/patient-login');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f0f6f5',
      fontFamily: "'DM Sans', sans-serif",
    }}>

      {/* TOP BAR */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid #d8ecea',
        padding: '0 32px',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '8px',
            background: 'linear-gradient(135deg, #0FA89B, #1458B8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: '700', fontSize: '0.85rem',
          }}>O</div>
          <span style={{ fontWeight: '700', color: '#0b1e3d', fontSize: '1rem' }}>
            OmniHealth
          </span>
          <span style={{
            marginLeft: '8px', fontSize: '0.75rem', color: '#5a6b85',
            background: '#f0f6f5', padding: '2px 10px', borderRadius: '20px',
            border: '1px solid #d8ecea',
          }}>Patient Portal</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '0.85rem', color: '#5a6b85' }}>
            Welcome, <strong style={{ color: '#0b1e3d' }}>{patient.firstName}</strong>
          </span>
          <button onClick={handleLogout} style={{
            padding: '7px 16px', borderRadius: '8px',
            border: '1px solid #d8ecea', background: '#fff',
            color: '#5a6b85', fontSize: '0.82rem', cursor: 'pointer',
          }}>Sign out</button>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ padding: '32px', maxWidth: '1100px', margin: '0 auto' }}>

        {/* WELCOME BANNER */}
        <div style={{
          background: 'linear-gradient(135deg, #0b1e3d, #1458B8)',
          borderRadius: '20px',
          padding: '28px 32px',
          color: '#fff',
          marginBottom: '28px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <div>
            <h1 style={{ margin: '0 0 6px', fontSize: '1.5rem', fontWeight: '700' }}>
              Good morning, {patient.firstName} 👋
            </h1>
            <p style={{ margin: 0, color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem' }}>
              Welcome to your patient dashboard at HeartBeat Medical Center.
            </p>
          </div>
          <button onClick={() => navigate('/patient/book')} style={{
            padding: '12px 24px', borderRadius: '12px',
            background: '#0FA89B', border: 'none',
            color: '#fff', fontWeight: '700', fontSize: '0.9rem',
            cursor: 'pointer',
          }}>
            + Book Appointment
          </button>
        </div>

        {/* STAT CARDS */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginBottom: '28px',
        }}>
          {[
            { label: 'Upcoming Appointments', value: '2', color: '#0FA89B', icon: '📅' },
            { label: 'Completed Visits', value: '5', color: '#1458B8', icon: '✅' },
            { label: 'Pending Results', value: '1', color: '#F5A623', icon: '🔬' },
            { label: 'Unread Messages', value: '3', color: '#E53E3E', icon: '💬' },
          ].map((stat) => (
            <div key={stat.label} style={{
              background: '#fff',
              borderRadius: '14px',
              padding: '20px',
              border: '1px solid #d8ecea',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}>
              <div style={{
                width: '46px', height: '46px', borderRadius: '12px',
                background: `${stat.color}18`,
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: '1.3rem',
              }}>{stat.icon}</div>
              <div>
                <div style={{ fontSize: '1.6rem', fontWeight: '700', color: '#0b1e3d' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.76rem', color: '#5a6b85', marginTop: '2px' }}>
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* UPCOMING APPOINTMENTS */}
        <div style={{
          background: '#fff',
          borderRadius: '16px',
          border: '1px solid #d8ecea',
          overflow: 'hidden',
          marginBottom: '20px',
        }}>
          <div style={{
            padding: '16px 20px',
            borderBottom: '1px solid #d8ecea',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <div>
              <div style={{ fontWeight: '700', color: '#0b1e3d', fontSize: '0.95rem' }}>
                Upcoming Appointments
              </div>
              <div style={{ fontSize: '0.75rem', color: '#5a6b85', marginTop: '2px' }}>
                Your next scheduled visits
              </div>
            </div>
            <button onClick={() => navigate('/patient/appointments')} style={{
              padding: '6px 14px', borderRadius: '8px',
              border: '1px solid #d8ecea', background: '#fff',
              fontSize: '0.78rem', color: '#5a6b85', cursor: 'pointer',
            }}>View all</button>
          </div>

          {[
            { doctor: 'Dr. Emmanuel Fru', spec: 'Cardiology', date: 'Mon, 16 Jun 2026', time: '10:00 AM', room: 'Room 204', status: 'Confirmed' },
            { doctor: 'Dr. Fadimatou Musa', spec: 'Neurology', date: 'Wed, 18 Jun 2026', time: '2:30 PM', room: 'Room 110', status: 'Pending' },
          ].map((appt, i) => (
            <div key={i} style={{
              padding: '16px 20px',
              borderBottom: i === 0 ? '1px solid #d8ecea' : 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #0FA89B, #1458B8)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontWeight: '700', fontSize: '0.85rem', flexShrink: 0,
                }}>
                  {appt.doctor.split(' ').slice(-1)[0][0]}
                </div>
                <div>
                  <div style={{ fontWeight: '600', color: '#0b1e3d', fontSize: '0.88rem' }}>
                    {appt.doctor}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#5a6b85', marginTop: '2px' }}>
                    {appt.spec} · {appt.room}
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: '600', color: '#0b1e3d' }}>
                  {appt.date}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#5a6b85', marginTop: '2px' }}>
                  {appt.time}
                </div>
              </div>
              <span style={{
                padding: '4px 12px', borderRadius: '20px', fontSize: '0.72rem', fontWeight: '600',
                background: appt.status === 'Confirmed' ? 'rgba(15,168,155,0.1)' : 'rgba(245,166,35,0.1)',
                color: appt.status === 'Confirmed' ? '#0FA89B' : '#F5A623',
                border: `1px solid ${appt.status === 'Confirmed' ? 'rgba(15,168,155,0.3)' : 'rgba(245,166,35,0.3)'}`,
              }}>{appt.status}</span>
            </div>
          ))}
        </div>

        {/* QUICK LINKS */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '14px',
        }}>
          {[
            { label: 'Book Appointment', icon: '📅', path: '/patient/book', color: '#0FA89B' },
            { label: 'My Appointments', icon: '📋', path: '/patient/appointments', color: '#1458B8' },
            { label: 'My Profile', icon: '👤', path: '/patient/profile', color: '#6C3FC5' },
            { label: 'Back to Hospital', icon: '🏥', path: '/tenant', color: '#5a6b85' },
          ].map((link) => (
            <button key={link.label} onClick={() => navigate(link.path)} style={{
              padding: '18px', borderRadius: '14px',
              border: '1px solid #d8ecea', background: '#fff',
              cursor: 'pointer', textAlign: 'left',
              transition: 'all 0.2s',
            }}>
              <div style={{ fontSize: '1.4rem', marginBottom: '8px' }}>{link.icon}</div>
              <div style={{ fontWeight: '600', color: link.color, fontSize: '0.85rem' }}>
                {link.label}
              </div>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}