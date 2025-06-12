export const providerSettings = {
  firstSet: [
    { name: 'Email Notifications', description: 'Receive notifications via email' },
    { name: 'Message Notifications', description: 'Receive in-app message notifications' },
    { name: 'SMS Alerts', description: 'Receive text messages for urgent notifications' },
  ],
  secondSet: [
    { name: 'Appointment Reminders', description: 'Notifications about upcoming appointments' },
    { name: 'Patient Messages', description: 'Alerts when patients send you messages' },
    { name: 'System Updates', description: 'Updates about the platform and new features' },
  ],
};

export const patientSettings = {
  firstSet: [
    { name: 'Appointment Reminders', description: 'Receive reminders about upcoming appointments' },
    { name: 'New Lab Results', description: 'Get notified when new lab results are available' },
    {
      name: 'Prescription Refill Reminders',
      description: 'Receive alerts when your prescriptions are due for refill',
    },
    {
      name: 'Prescription Ready',
      description: 'Get notified when your prescriptions are ready for pickup',
    },
    {
      name: 'Account Activity',
      description: 'Receive notifications about logins and security events',
    },
  ],
  secondSet: [
    { name: 'Appointment Reminders', description: 'Receive text reminders before appointments' },
    {
      name: 'Prescription Refill Reminders',
      description: 'Receive alerts when your prescriptions are due for refill',
    },
    {
      name: 'Prescription Ready',
      description: 'Get notified when your prescriptions are ready for pickup',
    },
  ],
};

export const providersDefault = {
  notifyByEmail: true,
  notifyByInAppMessage: false,
  notifyBySMS: false,
  appointmentAlerts: true,
  patientMessages: true,
  systemUpdates: false,
};

export const patientDefault = {
  notifyByEmailAppointments: true,
  notifyEmailLabResults: true,
  notifyByEmailRefills: true,
  notifyByEmailPrescriptionReady: true,
  notifyByEmailAccountActivities: true,
  notifyBySMSAppointments: false,
  notifyBySMSRefills: false,
  notifyBySMSPrescriptionReady: false,
};
