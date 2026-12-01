import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ContentComponent } from './../content/content.component';
import { CadastroClientesComponent } from './../cadastro-clientes/cadastro-clientes.component';
import { CadastroConcluidoComponent } from '../cadastro-concluido/cadastro-concluido.component';
import { HomeLogadaComponent } from '../home-logada/home-logada.component';
import { AuthGuard } from '../../../auth.guard';
import { AcessoNegadoComponent } from '../acesso-negado/acesso-negado.component';
import { LoginComponent } from '../login/login.component';

const routes: Routes = [
  { path: '', component: ContentComponent, title: 'Cofinara' },
  { path: 'cadastro-clientes', component: CadastroClientesComponent, title: 'Cadastro | Cofinara' },
  { path: 'cadastro-concluido', component: CadastroConcluidoComponent, title: 'Cadastro concluído | Cofinara' },
  { path: 'home-logada', component: HomeLogadaComponent, canActivate: [AuthGuard], title: 'Perfil | Cofinara' },
  { path: 'acesso-negado', component: AcessoNegadoComponent, title: 'Acesso negado | Cofinara' },
  { path: 'login', component: LoginComponent, title: 'Entrar | Cofinara' },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forRoot(routes, {})
  ],
  declarations: [],
  exports: [RouterModule]
})
export class AppRoutingModule { }
