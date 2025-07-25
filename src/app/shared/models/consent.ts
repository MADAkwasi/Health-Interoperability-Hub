export type ConsentStatus = 'GRANTED' | 'REVOKED' | 'PENDING';

export interface PageableSort {
  sorted: boolean;
  empty: boolean;
  unsorted: boolean;
}

export interface PageableData {
  pageNumber: number;
  pageSize: number;
}

export interface ConsentBase {
  id: number;
  patientId: string;
  providerId: string;
  providerName: string;
  providerDepartment: string;
  providerPhoneNumber: string;
  consentGiven: boolean;
  consentedOn: string;
  status: ConsentStatus;
}

export interface SharingResponse {
  content: ConsentBase[];
  pageable: PageableData;
  totalElements: number;
  totalPages: number;
  last: boolean;
  size: number;
  number: number;
  sort: PageableSort;
  numberOfElements: number;
  first: boolean;
  empty: boolean;
}

export interface SharingResponseData {
  data: SharingResponse;
  message: string;
}
