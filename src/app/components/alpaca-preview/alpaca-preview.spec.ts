import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlpacaPreview } from './alpaca-preview';

describe('AlpacaPreview', () => {
  let component: AlpacaPreview;
  let fixture: ComponentFixture<AlpacaPreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlpacaPreview]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlpacaPreview);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
