import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HomeLogadaComponent } from './home-logada.component';
import { AuthService } from '../../../auth.service';

describe('HomeLogadaComponent', () => {
  let component: HomeLogadaComponent;
  let fixture: ComponentFixture<HomeLogadaComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ HomeLogadaComponent ],
      providers: [AuthService]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeLogadaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
