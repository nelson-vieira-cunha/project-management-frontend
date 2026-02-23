import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllocationsFormComponent } from './allocations-form.component';

describe('AllocationsFormComponent', () => {
  let component: AllocationsFormComponent;
  let fixture: ComponentFixture<AllocationsFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllocationsFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllocationsFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
