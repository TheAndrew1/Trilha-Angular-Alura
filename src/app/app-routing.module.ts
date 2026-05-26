import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BuscaComponent } from './pages/busca/busca.component';

const routes: Routes = [
  { path: "auth", loadChildren: () => import("./autenticacao/autenticacao.module").then(m => m.AutenticacaoModule) },
  { path: "busca", component: BuscaComponent },
  {
    path: "home",
    loadChildren: () => import("./home/home.module").then(m => m.HomeModule)
  },
  {
    path: "pagina-nao-encontrada",
    loadChildren: () => import("./core/erro/erro.module").then(m => m.ErroModule)
  },
  { path: "", redirectTo: "/home", pathMatch: "full" },
  { path: "**", redirectTo: "/pagina-nao-encontrada", pathMatch: "full" }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
