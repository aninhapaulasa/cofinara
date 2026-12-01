import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { AuthService } from '../../../auth.service';

import { LoginComponent } from './login.component';
import { ModalNotCadastroComponent } from '../modal-not-cadastro/modal-not-cadastro.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let auth: jasmine.SpyObj<AuthService>;
  let router: jasmine.SpyObj<Router>;
  let dialog: jasmine.SpyObj<MatDialog>;

  beforeEach(waitForAsync(() => {
    auth = jasmine.createSpyObj('AuthService', ['login']);
    router = jasmine.createSpyObj('Router', ['navigate']);
    dialog = jasmine.createSpyObj('MatDialog', ['open']);
    const dialogRef = jasmine.createSpyObj<MatDialogRef<ModalNotCadastroComponent>>('MatDialogRef', ['afterClosed']);
    dialogRef.afterClosed.and.returnValue(of(undefined));
    dialog.open.and.returnValue(dialogRef);
    TestBed.configureTestingModule({
      declarations: [ LoginComponent ],
      imports: [ReactiveFormsModule],
      providers: [
        { provide: AuthService, useValue: auth },
        { provide: Router, useValue: router },
        { provide: MatDialog, useValue: dialog }
      ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('rejects incomplete CPF without attempting login', () => {
    component.formLogin.setValue({ cpf: '123' });
    component.login();
    expect(auth.login).not.toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('shows the existing dialog for a nonmatching CPF', () => {
    auth.login.and.returnValue(false);
    component.formLogin.setValue({ cpf: '12345678901' });
    component.login();
    expect(dialog.open).toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('navigates to the profile after a matching CPF', () => {
    auth.login.and.returnValue(true);
    component.formLogin.setValue({ cpf: '12345678901' });
    component.login();
    expect(auth.login).toHaveBeenCalledWith('12345678901');
    expect(router.navigate).toHaveBeenCalledWith(['home-logada']);
  });
});
