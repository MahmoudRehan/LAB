import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudenGrade } from './studen-grade';

describe('StudenGrade', () => {
  let component: StudenGrade;
  let fixture: ComponentFixture<StudenGrade>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudenGrade],
    }).compileComponents();

    fixture = TestBed.createComponent(StudenGrade);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
