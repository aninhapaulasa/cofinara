import { AuthService } from './auth.service';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable()
export class AuthGuard  {

    base_url: string;

    constructor(
        private authService: AuthService,
        private router: Router) { }

    canActivate() {
        // Verifica se existe Token
        if (this.authService.isAuthenticated()) {
            // Caso exista token retorna true
            return true;
        } else {
            // Caso não exista envia para página de cpf não é cadastrado
            this.router.navigate(['/acesso-negado']);
            return false;
        }
    }

}
