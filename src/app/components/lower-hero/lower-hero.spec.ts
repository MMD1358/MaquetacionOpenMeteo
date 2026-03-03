import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LowerHero } from './lower-hero';

describe('LowerHero', () => {
  let component: LowerHero;
  let fixture: ComponentFixture<LowerHero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LowerHero]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LowerHero);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
