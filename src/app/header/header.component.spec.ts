import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HeaderComponent } from './header.component';
import { AuthService } from '../../../auth.service';
import { RouterTestingModule } from '@angular/router/testing';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ HeaderComponent ],
      imports: [RouterTestingModule],
      providers: [AuthService]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('identifies unfinished menu items without linking to a placeholder page', () => {
    const header: HTMLElement = fixture.nativeElement;
    const items = header.querySelectorAll('.dropdown-menu .dropdown-item');

    expect(items.length).toBe(6);
    items.forEach(item => {
      expect(item.textContent).toContain('indisponível');
      expect(item.getAttribute('href')).toBeNull();
    });
  });
});
