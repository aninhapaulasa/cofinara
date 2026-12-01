import { AuthService } from '../../../auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let previousCadastro: string | null;
  let previousSession: string | null;

  beforeEach(() => {
    service = new AuthService();
    previousCadastro = localStorage.getItem('cadastro');
    previousSession = sessionStorage.getItem('cofinara-sessao');
    localStorage.setItem('cadastro', JSON.stringify({ nome: 'Teste', cpf: '12345678901' }));
    sessionStorage.removeItem('cofinara-sessao');
  });

  afterEach(() => {
    if (previousCadastro === null) { localStorage.removeItem('cadastro'); }
    else { localStorage.setItem('cadastro', previousCadastro); }
    if (previousSession === null) { sessionStorage.removeItem('cofinara-sessao'); }
    else { sessionStorage.setItem('cofinara-sessao', previousSession); }
  });

  it('requires a matching CPF before granting access', () => {
    expect(service.isAuthenticated()).toBeFalse();
    expect(service.login('00000000000')).toBeFalse();
    expect(service.isAuthenticated()).toBeFalse();
    expect(service.login('12345678901')).toBeTrue();
    expect(service.isAuthenticated()).toBeTrue();
    expect(service.login('00000000000')).toBeFalse();
    expect(service.isAuthenticated()).toBeFalse();
  });
});
