export interface SupportTicket {
  id: number;
  ticketNumber: string;
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED';
  patientId: string;
  createdAt: string;
  updatedAt: string;
  closedAt: string;
  closedByUserId: string;
  approvedByAdminId: string;
  userName: string;
}
