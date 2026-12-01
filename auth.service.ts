import { Injectable } from '@angular/core';

export interface Cadastro {
  nome: string;
  cpf: string;
  email: string;
  telefone: string;
  endereco: string;
}

@Injectable()
export class AuthService {
  getCadastro(): Cadastro | null {
    const stored = localStorage.getItem('cadastro');
    if (!stored) {
      return null;
    }

    try {
      const cadastro = JSON.parse(stored);
      if (cadastro && typeof cadastro.nome === 'string' && typeof cadastro.cpf === 'string') {
        return cadastro;
      }
    } catch (error) {
      console.error('Não foi possível ler o cadastro local.', error);
      return null;
    }

    console.error('O cadastro local está em formato inválido.');
    return null;
  }

  login(cpf: string): boolean {
    const cadastro = this.getCadastro();
    if (!cadastro || cadastro.cpf !== cpf) {
      sessionStorage.removeItem('cofinara-sessao');
      return false;
    }

    sessionStorage.setItem('cofinara-sessao', cadastro.cpf);
    return true;
  }

  isAuthenticated() {
    const cadastro = this.getCadastro();
    return !!cadastro && sessionStorage.getItem('cofinara-sessao') === cadastro.cpf;
  }
}
