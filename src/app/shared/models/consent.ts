export type ConsentStatus = 'GRANTED' | 'REVOKED' | 'PENDING';

export interface PageableSort {
  sorted: boolean;
  empty: boolean;
  unsorted: boolean;
}

export interface PageableData {
  pageNumber: number;
  pageSize: number;
  providerName?: string;
}

export interface ConsentBase {
  id: number;
  patientId?: string;
  providerId: string;
  providerName: string;
  providerDepartment: string;
  providerPhoneNumber: string;
  consentGiven?: boolean;
  consentedOn?: string;
  status?: ConsentStatus;
}

export interface SharingResponse {
  content: ConsentBase[];
  pageable: PageableData;
  totalElements: number;
  totalPages: number;
  size: number;
  sort: PageableSort;
  numberOfElements: number;
}

export interface SharingResponseData {
  data: SharingResponse;
  message: string;
}
