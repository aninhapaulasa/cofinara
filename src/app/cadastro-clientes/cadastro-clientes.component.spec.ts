import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { CadastroClientesComponent } from './cadastro-clientes.component';

describe('CadastroClientesComponent', () => {
  let component: CadastroClientesComponent;
  let fixture: ComponentFixture<CadastroClientesComponent>;
  let router: jasmine.SpyObj<Router>;
  let previousCadastro: string | null;
  let previousSession: string | null;

  beforeEach(waitForAsync(() => {
    router = jasmine.createSpyObj('Router', ['navigate']);
    TestBed.configureTestingModule({
      declarations: [ CadastroClientesComponent ],
      imports: [ReactiveFormsModule],
      providers: [{ provide: Router, useValue: router }]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    previousCadastro = localStorage.getItem('cadastro');
    previousSession = sessionStorage.getItem('cofinara-sessao');
    fixture = TestBed.createComponent(CadastroClientesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    if (previousCadastro === null) { localStorage.removeItem('cadastro'); }
    else { localStorage.setItem('cadastro', previousCadastro); }
    if (previousSession === null) { sessionStorage.removeItem('cofinara-sessao'); }
    else { sessionStorage.setItem('cofinara-sessao', previousSession); }
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('rejects invalid data without replacing the existing registration', () => {
    localStorage.setItem('cadastro', 'existing');
    component.formCadastro.patchValue({ nome: '   ', cpf: '123' });
    component.cadastro();
    expect(localStorage.getItem('cadastro')).toBe('existing');
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('saves current form data immediately and invalidates the previous session', () => {
    sessionStorage.setItem('cofinara-sessao', 'old');
    component.formCadastro.patchValue({ nome: ' Teste ', cpf: '12345678901', rua: 'Rua Teste', numero: '5' });
    component.cadastro();
    const saved = JSON.parse(localStorage.getItem('cadastro'));
    expect(saved.nome).toBe('Teste');
    expect(saved.cpf).toBe('12345678901');
    expect(saved.endereco).toBe('Rua Teste, 5');
    expect(sessionStorage.getItem('cofinara-sessao')).toBeNull();
    expect(router.navigate).toHaveBeenCalledWith(['/cadastro-concluido']);
  });
});
