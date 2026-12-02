import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartaoJogo } from './cartao-jogo';

describe('CartaoJogo', () => {
  let component: CartaoJogo;
  let fixture: ComponentFixture<CartaoJogo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartaoJogo],
    }).compileComponents();

    fixture = TestBed.createComponent(CartaoJogo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
