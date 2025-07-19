import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { LabResultsService } from './lab-results.service';
import { endpoints } from '@shared/constants/endpoints';
import { LabResultsResponse, LabResultsData } from '@shared/models/labResults';
import { environment } from '@core/environments/environments';

describe('LabResultsService', () => {
  let service: LabResultsService;
  let httpMock: HttpTestingController;
  const baseUrl = environment.gatewayUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(LabResultsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getLabResults', () => {
    it('should fetch lab results by ID', () => {
      const mockResponse: LabResultsResponse = {
        success: true,
        message: 'Fetched successfully',
        data: [
          {
            id: '1',
            testName: 'Blood Sugar',
            date: '2025-07-05',
            results: [
              {
                labTest: 'Blood Sugar',
                value: '5.4',
                unit: 'mmol/L',
                referenceRange: '3.5 - 6.0',
                status: 'Normal',
                notes: 'All good',
              },
            ],
          },
        ],
        timestamp: new Date(),
      };

      const id = '123';
      service.getLabResults(id).subscribe((res) => {
        expect(res).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoints.labResults.getLabResults(id)}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getPatientLabResults', () => {
    it('should fetch lab results by patient ID', () => {
      const mockResponse: LabResultsResponse = {
        success: true,
        message: 'Fetched successfully',
        data: [
          {
            id: '1',
            testName: 'Blood Sugar',
            date: '2025-07-05',
            results: [
              {
                labTest: 'Blood Sugar',
                value: '5.4',
                unit: 'mmol/L',
                referenceRange: '3.5 - 6.0',
                status: 'Normal',
                notes: 'All good',
              },
            ],
          },
        ],
        timestamp: new Date(),
      };

      const patientId = '123';
      service.getPatientLabResults(patientId).subscribe((res) => {
        expect(res).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(
        `${baseUrl}/${endpoints.labResults.getPatientLabResults(patientId)}`,
      );
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('addLabResults', () => {
    it('should add new lab results', () => {
      const mockData: LabResultsData = {
        id: 1,
        labTest: 'Blood Sugar',
        resultDate: '2025-07-05',
        results: [
          {
            labTest: 'Blood Sugar',
            value: '5.4',
            unit: 'mmol/L',
            referenceRange: '3.5 - 6.0',
            status: 'Normal',
            notes: 'All good',
          },
        ],
      };

      const mockResponse: LabResultsData = {
        ...mockData,
        id: 1,
      };

      service.addLabResults(mockData).subscribe((res) => {
        expect(res).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoints.labResults.addLabResults}`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockData);
      req.flush(mockResponse);
    });
  });
});
