import { ComponentFixture, TestBed, fakeAsync, tick, waitForAsync } from '@angular/core/testing';
import { Router } from '@angular/router';

import { CadastroConcluidoComponent } from './cadastro-concluido.component';

describe('CadastroConcluidoComponent', () => {
  let component: CadastroConcluidoComponent;
  let fixture: ComponentFixture<CadastroConcluidoComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CadastroConcluidoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CadastroConcluidoComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('does not redirect after leaving the confirmation page', fakeAsync(() => {
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate');
    fixture.detectChanges();
    fixture.destroy();
    tick(5000);
    expect(router.navigate).not.toHaveBeenCalled();
  }));
});
