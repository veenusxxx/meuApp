import { Routes } from '@angular/router';
import { HomePage } from './home/home.page';
import { GastosPage } from './gastos/gastos.page';
import { MetasPage } from './metas/metas.page';
import { EducacaoPage } from './educacao/educacao.page';
import { ConfiguracaoPage } from './configuracao/config.page';
import { NovaMetaPage } from './nova-meta/nova-meta'; 

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomePage },
  { path: 'gastos', component: GastosPage },
  { path: 'metas', component: MetasPage },
  { path: 'nova-meta', component: NovaMetaPage }, 
  { path: 'educacao', component: EducacaoPage },
  { path: 'configuracoes', component: ConfiguracaoPage }
];
