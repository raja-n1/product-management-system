import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowsellersComponent } from './showsellers-component';

describe('ShowsellersComponent', () => {
  let component: ShowsellersComponent;
  let fixture: ComponentFixture<ShowsellersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ShowsellersComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowsellersComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
