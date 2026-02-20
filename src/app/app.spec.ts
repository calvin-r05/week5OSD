import { TestBed, ComponentFixture } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { vi } from 'vitest';

import { AppComponent } from './app';
import { TestserviceService } from './testservice';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let component: AppComponent;
  let service: TestserviceService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(TestserviceService);
    fixture.detectChanges();
  });

  it('should call fullName() when the form is submitted', () => {
    // Arrange
    const spy = vi.spyOn(service, 'fullName').mockReturnValue('Doe, Jane');
    component.firstname = 'Jane';
    component.lastname = 'Doe';
    fixture.detectChanges();

    const form = fixture.debugElement.query(By.css('form'));

    // Actq
    form.triggerEventHandler('ngSubmit', {});
    fixture.detectChanges();

    // Assert
    expect(spy).toHaveBeenCalledWith('Jane', 'Doe');
  });

  it('should display formatted name in <p> after submit', () => {
    // Arrange
    vi.spyOn(service, 'fullName').mockReturnValue('Smith, John');
    component.firstname = 'John';
    component.lastname = '';
    fixture.detectChanges();

    const form = fixture.debugElement.query(By.css('form'));

    // Act
    form.triggerEventHandler('ngSubmit', {});
    fixture.detectChanges();

    // Assert
    const p: HTMLParagraphElement = fixture.debugElement.query(By.css('p')).nativeElement;
    expect(p.textContent?.trim()).toBe('Smith, John');
  });
});