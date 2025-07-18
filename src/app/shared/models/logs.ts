export interface LogEntry {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: string;
  details?: string;
}

export interface DropdownItem {
  id: string;
  label: string;
  url?: string;
}

export interface LogsResponseData {
  content: LogEntry[];
  pageable: Pageable;
  totalElements: number;
  totalPages: number;
}

export interface Pageable {
  pageNumber?: number;
  pageSize?: number;
  date?: string;
  search?: string;
}

export interface LogsResponse {
  data: LogsResponseData;
  message: string;
}
