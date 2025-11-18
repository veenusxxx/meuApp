import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faUtensils, faBolt, faMobile, faHome, faMugSaucer } from '@fortawesome/free-solid-svg-icons';
import { ModalRegistroComponent } from '../modal-registro/modal-registro.component';

@Component({
  selector: 'app-gastos',
  standalone: true,
  imports: [CommonModule, IonicModule, FontAwesomeModule,  ModalRegistroComponent],
  templateUrl: './gastos.page.html',
  styleUrls: ['./gastos.page.scss']
})
export class GastosPage {

 
  transacoes = [
     { nome: 'Supermercado', categoria: 'Alimentação', valor: 234.50, data: '28 Set', icone: faUtensils },
     { nome: 'Café da Manhã', categoria: 'Alimentação', valor: 45.00, data: '28 Set', icone: faMugSaucer },
     { nome: 'Conta de Luz', categoria: 'Utilidades', valor: 189.32, data: '27 Set', icone: faBolt },
     { nome: 'Plano de Celular', categoria: 'Telecomunicações', valor: 99.90, data: '26 Set', icone: faMobile },
     { nome: 'Aluguel', categoria: 'Moradia', valor: 1850.00, data: '25 Set', icone: faHome },
   ];
 
  criarNovoRegistro() {
   
    console.log('Botão Adicionar gasto clicado');

  }
    mostrarModal = false;

  abrirModal() { this.mostrarModal = true; }
  fecharModal() { this.mostrarModal = false; }
}

 