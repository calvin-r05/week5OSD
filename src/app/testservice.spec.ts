import { TestBed } from '@angular/core/testing';
import { TestserviceService } from './testservice';

describe('TestserviceService', () => {
  let service: TestserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TestserviceService);
  });

  it('should return "lastname, firstname"', () => {
    const result = service.fullName('John', 'Smith');
    expect(result).toBe('Smith, John');
  });

  it('compute returns number if > 0', () => {
    expect(service.compute(5)).toBe(5);
  });

  it('compute returns 0 if <= 0', () => {
    expect(service.compute(0)).toBe(0);
    expect(service.compute(-1)).toBe(0);
  });
});