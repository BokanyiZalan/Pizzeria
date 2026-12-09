import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PassmodComponent } from './passmod.component';

describe('PassmodComponent', () => {
  let component: PassmodComponent;
  let fixture: ComponentFixture<PassmodComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PassmodComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PassmodComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
