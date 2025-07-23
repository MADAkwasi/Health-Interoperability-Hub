export interface TableColumn {
  key: string;
  label: string;
}

export type TableRow = Record<string, unknown>;

export type ActionType = 'GRANT' | 'REVOKE' | 'NONE' | 'UPDATE' | 'CREATE';
