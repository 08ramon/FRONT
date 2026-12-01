import { Component, inject, signal } from '@angular/core';
import { ClienteService } from '../../services/cliente.service';

@Component({
  selector: 'app-cadastrar',
  imports: [],
  templateUrl: './cadastrar.html',
  styleUrl: './cadastrar.css',
})
export class Cadastrar {
  private clienteService = inject(ClienteService)

  // VAMPOS DO FORMULÁRIO.
  nome = signal('')
  email = signal('')
  telefone = signal('')

  // MENSAGENS DE RETORNO.
  mensagem = signal('')
  erro = signal('')

  // FUNÇÃO PARA CADASTRAR.
  cadastrar():  void{
    this.mensagem.set('')
    this.erro.set('')

    const novoCliente ={
      nome: this.nome(),
      email: this.email(),
      telefone: this.telefone()
    }

    this.clienteService.cadastrar(novoCliente).subscribe({
      next: () => {
        this.nome.set('')
        this.email.set('')
        this.telefone.set('')
        this.mensagem.set('Cliente cadastrado com sucesso!')
      },
      error: (error) => {
        console.log('Erro ao cadastrar:', error)
        this.erro.set('Erro ao cadastrar cliente.')
      }
    })
  }
}