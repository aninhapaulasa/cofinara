import { Component, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    selector: 'app-cadastro-concluido',
    templateUrl: './cadastro-concluido.component.html',
    styleUrls: ['./cadastro-concluido.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class CadastroConcluidoComponent implements OnInit, OnDestroy {

  private redirectTimer: ReturnType<typeof setTimeout>;

  constructor(private router: Router) { }

  ngOnInit() {
    this.navegarParaLogin();
  }
  navegarParaLogin() {
    this.redirectTimer = setTimeout(() => {
      this.router.navigate(['/login']);
    }, 5000);
  }

  ngOnDestroy() {
    clearTimeout(this.redirectTimer);
  }
}
