import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import * as Typed from 'typed.js';
import { Router } from '@angular/router';

@Component({
    selector: 'app-content',
    templateUrl: './content.component.html',
    styleUrls: ['./content.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ContentComponent implements OnInit {

  constructor(private router: Router) { }
  ngOnInit() {
    const options = {
      stringsElement: '#typed-strings',
      strings: ['Bem-vindo ao Cofinara', 'Sinta-se à vontade', 'Cofinara'],
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 200,
      smartBackspace: true,
      fadeOut: true,
      showCursor: false,
      startDelay: 1000,
      loop: true
    };

    const typed = new Typed('.typing-element', options);
  }

  gotoCadastroClientes() {
    this.router.navigate(['cadastro-clientes']);
   }
}
