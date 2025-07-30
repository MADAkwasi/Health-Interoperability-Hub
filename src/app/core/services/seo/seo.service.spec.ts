import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { SeoService } from './seo.service';

describe('SeoService', () => {
  let service: SeoService;
  let mockTitleService: jest.Mocked<Title>;
  let mockMetaService: jest.Mocked<Meta>;

  beforeEach(() => {
    mockTitleService = {
      setTitle: jest.fn(),
    } as unknown as jest.Mocked<Title>;

    mockMetaService = {
      updateTag: jest.fn(),
    } as unknown as jest.Mocked<Meta>;

    TestBed.configureTestingModule({
      providers: [
        SeoService,
        { provide: Title, useValue: mockTitleService },
        { provide: Meta, useValue: mockMetaService },
      ],
    });

    service = TestBed.inject(SeoService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('updateMetaData', () => {
    it('should update title and basic meta tags', () => {
      const testData = {
        title: 'Test Title',
        description: 'Test Description',
        keywords: 'test,keywords',
      };

      service.updateMetaData(testData);

      expect(mockTitleService.setTitle).toHaveBeenCalledWith('Test Title');
      expect(mockMetaService.updateTag).toHaveBeenCalledWith({
        name: 'description',
        content: 'Test Description',
      });
      expect(mockMetaService.updateTag).toHaveBeenCalledWith({
        name: 'keywords',
        content: 'test,keywords',
      });
      expect(mockMetaService.updateTag).toHaveBeenCalledWith({
        name: 'author',
        content: 'Amalitech Team',
      });
    });

    it('should update Open Graph tags when provided', () => {
      const testData = {
        title: 'OG Title',
        description: 'OG Description',
        image: 'test-image.jpg',
        url: 'https://test.com',
      };

      service.updateMetaData(testData);

      expect(mockMetaService.updateTag).toHaveBeenCalledWith({
        property: 'og:title',
        content: 'OG Title',
      });
      expect(mockMetaService.updateTag).toHaveBeenCalledWith({
        property: 'og:description',
        content: 'OG Description',
      });
      expect(mockMetaService.updateTag).toHaveBeenCalledWith({
        property: 'og:image',
        content: 'test-image.jpg',
      });
      expect(mockMetaService.updateTag).toHaveBeenCalledWith({
        property: 'og:url',
        content: 'https://test.com',
      });
    });

    it('should handle optional fields when not provided', () => {
      const testData = {
        title: 'Minimal Title',
        description: 'Minimal Description',
      };

      service.updateMetaData(testData);

      expect(mockMetaService.updateTag).not.toHaveBeenCalledWith(
        expect.objectContaining({ property: 'og:image' }),
      );
      expect(mockMetaService.updateTag).not.toHaveBeenCalledWith(
        expect.objectContaining({ property: 'og:url' }),
      );
      expect(mockMetaService.updateTag).toHaveBeenCalledWith({
        name: 'keywords',
        content: '',
      });
    });

    it('should not add empty keywords when not provided', () => {
      const testData = {
        title: 'No Keywords',
        description: 'No Keywords Description',
      };

      service.updateMetaData({ ...testData, keywords: undefined });

      expect(mockMetaService.updateTag).toHaveBeenCalledWith({
        name: 'keywords',
        content: '',
      });
    });
  });

  it('should call updateTag for each meta property', () => {
    const testData = {
      title: 'Complete Test',
      description: 'Complete Description',
      image: 'complete.jpg',
      url: 'https://complete.com',
      keywords: 'complete,test',
    };

    service.updateMetaData(testData);

    expect(mockTitleService.setTitle).toHaveBeenCalledTimes(1);
    expect(mockMetaService.updateTag).toHaveBeenCalledTimes(7);
  });
});
