import { Component, OnInit, ElementRef, ChangeDetectionStrategy } from '@angular/core';
import { AuthService } from '../../../auth.service';
@Component({
    selector: 'app-home-logada',
    templateUrl: './home-logada.component.html',
    styleUrls: ['./home-logada.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class HomeLogadaComponent implements OnInit {
  getCadastro;
  nameCliente;
  cpfCliente;
  email;
  telefone;
  endereco;
  constructor(private el: ElementRef, private authService: AuthService) { }

  ngOnInit() {
    this.getCadastro = this.authService.getCadastro();
    if (this.getCadastro) {
      this.nameCliente = this.getCadastro['nome'];
      this.cpfCliente = this.getCadastro['cpf'];
      this.email = this.getCadastro['email'];
      this.telefone = this.getCadastro['telefone'];
      this.endereco = this.getCadastro['endereco'];
    }
  }

}
