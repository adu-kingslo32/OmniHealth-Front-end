import React, { createContext, useContext, useMemo } from 'react';

const DoctorPortalContext = createContext(null);

const doctorProfile = {
  name: 'Dr. Emmanuel Fru',
  specialty: 'Chief Cardiologist',
  department: 'Cardiology',
  workerId: 'HB-DOC-2041',
  hospitalName: 'HeartBeat Medical Center',
  hospitalLogoUrl: '',
};

const appointments = [
  {
    id: 'APT-001',
    patientName: 'Samuel Bah',
    time: '08:00 AM',
    visitType: 'Cardiology Consultation',
    reason: 'Blood pressure review',
    status: 'completed',
    priority: 'medium',
  },
  {
    id: 'APT-002',
    patientName: 'Fadimatou Musa',
    time: '09:00 AM',
    visitType: 'MRI Follow-up',
    reason: 'Neurology imaging discussion',
    status: 'completed',
    priority: 'medium',
  },
  {
    id: 'APT-003',
    patientName: 'James Ambe',
    time: '10:30 AM',
    visitType: 'Heart Checkup',
    reason: 'Routine cardiac evaluation',
    status: 'completed',
    priority: 'low',
  },
  {
    id: 'APT-004',
    patientName: 'Peter Tanyi',
    time: '12:00 PM',
    visitType: 'Post-op Follow-up',
    reason: 'Recovery assessment after procedure',
    status: 'next',
    priority: 'high',
  },
  {
    id: 'APT-005',
    patientName: 'Alice Nkemdi',
    time: '01:30 PM',
    visitType: 'Routine Cardiac Screening',
    reason: 'Preventive screening visit',
    status: 'upcoming',
    priority: 'medium',
  },
  {
    id: 'APT-006',
    patientName: 'Charles Nfor',
    time: '03:00 PM',
    visitType: 'ECG Review',
    reason: 'ECG interpretation and review',
    status: 'upcoming',
    priority: 'high',
  },
  {
    id: 'APT-007',
    patientName: 'Mary Tah',
    time: '04:00 PM',
    visitType: 'Hypertension Consultation',
    reason: 'Medication adjustment',
    status: 'upcoming',
    priority: 'medium',
  },
  {
    id: 'APT-008',
    patientName: 'Paul Nkeng',
    time: '05:00 PM',
    visitType: 'Emergency Consult',
    reason: 'Chest pain escalation',
    status: 'cancelled',
    priority: 'high',
  },
];

const messages = [
  {
    id: 'MSG-001',
    name: 'Admin Office',
    context: 'Bed reassignment · Ward operations',
    unread: 2,
    lastMessage: 'The patient in Room 204 has been moved to Room 206. Please confirm the update.',
  },
  {
    id: 'MSG-002',
    name: 'Samuel Bah',
    context: 'Follow-up question · Recovery plan',
    unread: 1,
    lastMessage: 'Good morning Doctor. Is it okay for me to start light exercise now?',
  },
  {
    id: 'MSG-003',
    name: 'Fadimatou Musa',
    context: 'MRI results · Patient message',
    unread: 1,
    lastMessage: 'Good day Doctor. Are my MRI results back yet?',
  },
  {
    id: 'MSG-004',
    name: 'Lab Team',
    context: 'Test results · Internal communication',
    unread: 0,
    lastMessage: 'Your requested cardiology panel has been uploaded to the system.',
  },
];

const draftReports = [
  {
    id: 'DR-001',
    patient: 'Samuel Bah',
    type: 'Post-consultation note',
    updatedAt: 'Updated 35 min ago',
    status: 'draft',
  },
  {
    id: 'DR-002',
    patient: 'Fadimatou Musa',
    type: 'MRI follow-up report',
    updatedAt: 'Updated 1 hr ago',
    status: 'review',
  },
  {
    id: 'DR-003',
    patient: 'Alice Nkemdi',
    type: 'Routine screening summary',
    updatedAt: 'Updated 2 hr ago',
    status: 'submitted',
  },
];

export function DoctorPortalProvider({ children }) {
  const value = useMemo(() => {
    const completedCount = appointments.filter(
      (item) => String(item.status).toLowerCase() === 'completed'
    ).length;

    const upcomingCount = appointments.filter((item) =>
      ['next', 'upcoming', 'pending', 'confirmed', 'active'].includes(
        String(item.status).toLowerCase()
      )
    ).length;

    const unreadCount = messages.reduce((sum, item) => sum + Number(item.unread || 0), 0);

    const todayStats = [
      {
        label: 'Appointments today',
        value: appointments.length,
        tone: 'teal',
      },
      {
        label: 'Completed',
        value: completedCount,
        tone: 'green',
      },
      {
        label: 'Upcoming',
        value: upcomingCount,
        tone: 'blue',
      },
      {
        label: 'Unread messages',
        value: unreadCount,
        tone: 'amber',
      },
    ];

    return {
      doctorProfile,
      appointments,
      messages,
      draftReports,
      todayStats,
    };
  }, []);

  return (
    <DoctorPortalContext.Provider value={value}>
      {children}
    </DoctorPortalContext.Provider>
  );
}

export function useDoctorPortal() {
  const context = useContext(DoctorPortalContext);

  if (!context) {
    throw new Error('useDoctorPortal must be used within a DoctorPortalProvider');
  }

  return context;
}