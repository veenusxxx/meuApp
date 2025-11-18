import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTag, faCalendar, faWallet, faFileLines, faDollarSign } from '@fortawesome/free-solid-svg-icons';
import { Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-modal-registro',
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule, FontAwesomeModule],
  templateUrl: './modal-registro.component.html',
  styleUrls: ['./modal-registro.component.scss']
})
export class ModalRegistroComponent {
   @Output() fecharModal = new EventEmitter<void>();
   
  faTag = faTag;
  faCalendar = faCalendar;
  faWallet = faWallet;
  faFileLines = faFileLines;
  faDollarSign = faDollarSign;
 

fechar() {
  this.fecharModal.emit();
}
}
