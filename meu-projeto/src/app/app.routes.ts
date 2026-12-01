import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Clientes } from './pages/clientes/clientes';
import { Cadastrar } from './pages/cadastrar/cadastrar';

export const routes: Routes = [
    { path: ' ', component: Home},
    { path: 'listar-clientes', component: Clientes },
    {path: 'cadastrar', component: Cadastrar},
    { path: '**', redirectTo: '' }
];
