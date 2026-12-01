import { Component, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { UntypedFormBuilder } from '@angular/forms';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { ModalNotCadastroComponent } from '../modal-not-cadastro/modal-not-cadastro.component';
import { SingletonRouterService } from '../../services/singletonRouter.service';
import { AuthService } from '../../../auth.service';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class HeaderComponent implements OnInit, OnDestroy {
  private navegacaoSub: Subscription;
  formLogin;
  theEvent;
  key;
  regex;
  keys;
  getCadastro;
  message;
  constructor(
    private fb: UntypedFormBuilder,
    private router: Router,
    private authService: AuthService,
    public dialog: MatDialog) { }

  ngOnInit() {
    this.navegacaoSub = this.router.events.subscribe(evento => {
      if (evento instanceof NavigationEnd) {
        this.fecharMenu();
      }
    });
    this.formLogin = this.fb.group({
      cpf: ['']
    });

  }
  ngOnDestroy() {
    this.navegacaoSub?.unsubscribe();
  }

  // O Bootstrap controla o colapso pela classe "show"; o aria-expanded é mantido em sincronia.
  fecharMenu() {
    document.getElementById('navbarTogglerDemo02')?.classList.remove('show');
    document.querySelector('.navbar-toggler')?.setAttribute('aria-expanded', 'false');
  }

  // regexp
  onlynumber(evt) {
    this.theEvent = evt || window.event;
    this.key = this.theEvent.keyCode || this.theEvent.which;
    this.key = String.fromCharCode(this.key);
    this.regex = /^[0-9.]+$/;
    if (!this.regex.test(this.key)) {
      this.theEvent.returnValue = false;
      if (this.theEvent.preventDefault) {
        this.theEvent.preventDefault();
      }
    }
  }
  login() {
    const cpfDigitado = this.formLogin.get('cpf').value;
    if (this.authService.login(cpfDigitado)) {
      this.router.navigate(['home-logada']);
    } else {
      this.openDialog();
    }
  }

  openDialog() {
    const dialogRef = this.dialog.open(ModalNotCadastroComponent, {
      height: '350px'
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
    });
  }

  gotoCadastroClientes() {
    this.router.navigate(['cadastro-clientes']);
   }

  goLogin() {
    this.router.navigate(['login']);
  }

}
