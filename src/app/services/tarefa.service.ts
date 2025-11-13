import { Injectable } from '@angular/core'; // Faz com que o serviço possa ser injetado em outros componentes ou serviços
import { Tarefa } from '../models/tarefa.interface'; // Importa a interface Tarefa para tipagem

@Injectable({
  providedIn: 'root' // Declara que o serviço está disponível em toda a aplicação
})
export class TarefaService {
  private tarefas: Tarefa[] = []; // Array para armazenar as tarefas
  private nextId = 1; // Id incremental para novas tarefas

  constructor() { } // Construtor padrão

  listar(): Tarefa[] { // Retorna a lista de tarefas
    return this.tarefas; // Retorna o array de tarefas
  }

  adicionar(descricao: string): void { // Adiciona uma nova tarefa
    const novaTarefa: Tarefa = { // Cria um novo objeto Tarefa
      id: this.nextId++, // Atribui um id único e incrementa para a próxima tarefa
      descricao, // Atribui a descrição passada como parâmetro
      concluida: false // Inicializa a tarefa como não concluída
    };
    this.tarefas.push(novaTarefa); // Adiciona a nova tarefa ao array de tarefas
  }

  remover(id: number): void { // Remove uma tarefa pelo id
    const index = this.tarefas.findIndex(tarefa => tarefa.id === id); // Encontra o índice da tarefa com o id fornecido
    if (index !== -1) { // Se a tarefa for encontrada
      this.tarefas.splice(index, 1); // Remove a tarefa do array
    } // Se a tarefa não for encontrada, não faz nada
  }

  marcarConcluida(id: number): void { // Marca uma tarefa como concluída pelo id
    const tarefa = this.tarefas.find(t => t.id === id); // Encontra a tarefa com o id fornecido
    if (tarefa) { // Se a tarefa for encontrada
      tarefa.concluida = !tarefa.concluida; // Alterna o status de concluída
    }
  }

  contarTarefas(): number { // Retorna o número total de tarefas
    return this.tarefas.length; // Retorna o tamanho do array de tarefas
  }
}