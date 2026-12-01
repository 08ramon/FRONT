import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Cliente } from '../models/cliente';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private api = inject(HttpClient)
  private apiUrl = 'http://localhost:3001/clientes';

  // GET /clientes -> listar todos
  listar(): Observable<Cliente[]> {
    return this.api.get<Cliente[]>(this.apiUrl);
  }

  // POST /clientes -> cadastrar cliente
  cadastrar(cliente: Cliente): Observable<Cliente> {
    return this.api.post<Cliente>(this.apiUrl, cliente);
  }
}
