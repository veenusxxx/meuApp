import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faUtensils, faBolt, faMobile, faHome, faMugSaucer, faTrash } from '@fortawesome/free-solid-svg-icons';
import { ModalRegistroComponent } from '../modal-registro/modal-registro.component';

@Component({
  selector: 'app-gastos',
  standalone: true,
  imports: [CommonModule, IonicModule, FontAwesomeModule, ModalRegistroComponent],
  templateUrl: './gastos.page.html',
  styleUrls: ['./gastos.page.scss']
})
export class GastosPage {

  faTrash = faTrash;

  transacoes = [
  { nome: 'Supermercado', categoria: 'Alimentação', valor: -234.50, data: '28 Set', formaPagamento: 'Cartão', icone: faUtensils },
  { nome: 'Café da Manhã', categoria: 'Alimentação', valor: -45.00, data: '28 Set', formaPagamento: 'Pix', icone: faMugSaucer },
  { nome: 'Conta de Luz', categoria: 'Utilidades', valor: -189.32, data: '27 Set', formaPagamento: 'Boleto', icone: faBolt },
  { nome: 'Plano de Celular', categoria: 'Telecomunicações', valor: -99.90, data: '26 Set', formaPagamento: 'Cartão', icone: faMobile },
  { nome: 'Aluguel', categoria: 'Moradia', valor: -1850.00, data: '25 Set', formaPagamento: 'Pix', icone: faHome }
  ];

  mostrarModal = false;

  constructor() {
    const salvas = JSON.parse(localStorage.getItem('transacoes') || '[]');

    if (salvas.length > 0) {
      this.transacoes = salvas;
    }
  }

  abrirModal() {
    this.mostrarModal = true;
  }

  receberNovoRegistro(dados: any) {
    if (!dados) {
      this.mostrarModal = false;
      return;
    }

    let valorCalculado = Number(dados.valor);
    if (dados.tipo === 'Saída' || dados.tipo === 'saida') {
      valorCalculado = -Math.abs(valorCalculado);
    } else if (dados.tipo === 'Entrada' || dados.tipo === 'entrada') {
      valorCalculado = Math.abs(valorCalculado);
    }

    const novaTransacao = {
      nome: dados.descricao || 'Registro',
      categoria: dados.categoria,
      valor: valorCalculado,
      data: dados.data,
      formaPagamento: dados.formaPagamento, 
      icone: faUtensils,
      tipo: dados.tipo?.toLowerCase() 
    };

    this.transacoes.push(novaTransacao);

    localStorage.setItem('transacoes', JSON.stringify(this.transacoes));

    window.dispatchEvent(new CustomEvent('transacoesUpdated', { detail: novaTransacao }));

    this.mostrarModal = false;
  }

  excluirTransacao(item: any) {
    this.transacoes = this.transacoes.filter(t => t !== item);

    localStorage.setItem('transacoes', JSON.stringify(this.transacoes));

    window.dispatchEvent(new CustomEvent('transacoesUpdated', { detail: { acao: 'excluir' } }));
  }
}
