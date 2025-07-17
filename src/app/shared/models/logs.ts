export interface LogEntry {
  id: string;
  timestamp: string; // ISO date string
  user: string;
  role: string;
  action: string;
  details?: string;
}
