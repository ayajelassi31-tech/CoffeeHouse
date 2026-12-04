import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Commander } from './commander';

describe('Commander', () => {
  let component: Commander;
  let fixture: ComponentFixture<Commander>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Commander],
    }).compileComponents();

    fixture = TestBed.createComponent(Commander);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
