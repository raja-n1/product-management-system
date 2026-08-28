import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddsellerComponent } from './addseller-component';

describe('AddsellerComponent', () => {
  let component: AddsellerComponent;
  let fixture: ComponentFixture<AddsellerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddsellerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AddsellerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
