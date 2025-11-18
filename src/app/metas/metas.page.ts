import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ Necessário para pipes como number/date
import { IonicModule } from '@ionic/angular';   // ✅ Necessário para elementos ion-
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome'; // ✅ Para usar <fa-icon>
import { faPlus, faTrash, faPen, faPiggyBank, faChartLine, faBullseye, faCalendarAlt, faFlagCheckered } from '@fortawesome/free-solid-svg-icons';


@Component({
  selector: 'app-metas',
  standalone: true, // Mantém true
  imports: [
    CommonModule,
    IonicModule,
    FontAwesomeModule, // ✅ Adiciona FontAwesome
  ],
  templateUrl: './metas.page.html',
  styleUrls: ['./metas.page.scss']
})
export class MetasPage implements OnInit {
  metas: any[] = [];
  progressoMedio = 0;
  totalEconomizado = 0;
  totalMeta = 0;

  // ✅ Ícones FontAwesome
  faPlus = faPlus;
  faTrash = faTrash;
  faPen = faPen;
  faPiggyBank = faPiggyBank;
  faChartLine = faChartLine;
  faBullseye = faBullseye;
  faCalendarAlt = faCalendarAlt;
  faFlagCheckered = faFlagCheckered;

  ngOnInit() {
    this.metas = [
      {
        nome: 'Viagem para Europa',
        categoria: 'Viagem',
        atual: 8500,
        meta: 15000,
        data: new Date(2025, 11, 30),
        progresso: Math.round((8500 / 15000) * 100),
        expirado: false,
        diasRestantes: 51
      },
      {
        nome: 'Fundo de Emergência',
        categoria: 'Segurança',
        atual: 12000,
        meta: 20000,
        data: new Date(2025, 5, 29),
        progresso: Math.round((12000 / 20000) * 100),
        expirado: true,
        diasRestantes: 0
      }
    ];

    this.atualizarResumo();
  }

  atualizarResumo() {
    const totalProgresso = this.metas.reduce((sum, m) => sum + m.progresso, 0);
    const totalEconomizado = this.metas.reduce((sum, m) => sum + m.atual, 0);
    const totalMeta = this.metas.reduce((sum, m) => sum + m.meta, 0);
    this.progressoMedio = Math.round(totalProgresso / this.metas.length);
    this.totalEconomizado = totalEconomizado;
    this.totalMeta = totalMeta;
  }
}
