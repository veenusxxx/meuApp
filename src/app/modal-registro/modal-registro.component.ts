import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTag, faCalendar, faWallet, faFileLines, faDollarSign } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-modal-registro',
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule, FontAwesomeModule],
  templateUrl: './modal-registro.component.html',
  styleUrls: ['./modal-registro.component.scss']
})
export class ModalRegistroComponent {

  @Input() meta: any;
  @Output() fecharModal = new EventEmitter<any>();

  faTag = faTag;
  faCalendar = faCalendar;
  faWallet = faWallet;
  faFileLines = faFileLines;
  faDollarSign = faDollarSign;

  categorias = [
    'Alimentação',
    'Transporte',
    'Lazer',
    'Moradia',
    'Saúde',
    'Educação',
    'Assinaturas',
    'Compras',
    'Outros'
  ];

  formasPagamento = [
    'Pix',
    'Crédito',
    'Débito',
    'Dinheiro',
    'Transferência',
    'Boleto'
  ];

  dados = {
    valor: null,
    tipo: '',          
    categoria: '',
    data: '',
    pagamento: '',
    descricao: '',
    formaPagamento:''
  };

  fechar() {
    this.fecharModal.emit(null);
  }

  salvar() {
    console.log(this.dados);
    this.fecharModal.emit(this.dados);
  }
}
