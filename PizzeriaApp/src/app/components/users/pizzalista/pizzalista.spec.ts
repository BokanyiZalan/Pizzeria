import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Pizzalista } from './pizzalista';

describe('Pizzalista', () => {
  let component: Pizzalista;
  let fixture: ComponentFixture<Pizzalista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pizzalista],
    }).compileComponents();

    fixture = TestBed.createComponent(Pizzalista);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
