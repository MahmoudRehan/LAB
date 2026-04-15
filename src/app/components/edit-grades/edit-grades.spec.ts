import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditGrades } from './edit-grades';

describe('EditGrades', () => {
  let component: EditGrades;
  let fixture: ComponentFixture<EditGrades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditGrades],
    }).compileComponents();

    fixture = TestBed.createComponent(EditGrades);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
