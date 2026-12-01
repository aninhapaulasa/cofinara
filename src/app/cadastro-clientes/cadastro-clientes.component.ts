import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { UntypedFormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
    selector: 'app-cadastro-clientes',
    templateUrl: './cadastro-clientes.component.html',
    styleUrls: ['./cadastro-clientes.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class CadastroClientesComponent implements OnInit {
  formCadastro;
  constructor(
    private fb: UntypedFormBuilder,
    private router: Router) { }

  ngOnInit() {
    this.formCadastro = this.fb.group({
      nome: ['', [Validators.required, Validators.pattern(/\S/)]],
      cpf: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
      cnpj: [''],
      nomeFantasia: [''],
      razaoSocial: [''],
      rua: [''],
      numero: [''],
      bairro: [''],
      cidade: [''],
      cep: [''],
      cep2: [''],
      email: ['', Validators.email],
      telefone: [''],
    });
  }
  cadastro() {
    if (this.formCadastro.invalid) {
      this.formCadastro.markAllAsTouched();
      return;
    }

    const dados = this.formCadastro.getRawValue();
    dados.nome = dados.nome.trim();
    const endereco = [dados.rua, dados.numero, dados.bairro, dados.cidade,
      [dados.cep, dados.cep2].filter(Boolean).join('-')].filter(Boolean).join(', ');
    localStorage.setItem('cadastro', JSON.stringify({ ...dados, endereco }));
    sessionStorage.removeItem('cofinara-sessao');
    this.router.navigate(['/cadastro-concluido']);
  }
}
