export interface LogEntry {
  id: string;
  action: string;
  details: string;
  status: string;
  userRole?: string;
  username?: string;
  timestamp: string;
}

export interface DropdownItem {
  id: string | boolean;
  label: string;
  url?: string;
  extension?: string;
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
  period?: string;
  searchQuery?: string;
  exportType?: string;
}

export interface LogsResponse {
  data: LogsResponseData;
  message: string;
}
