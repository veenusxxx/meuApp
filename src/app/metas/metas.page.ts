import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { IonicModule, ModalController } from '@ionic/angular';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPlus, faTrash, faPen, faPiggyBank, faChartLine, faBullseye, faCalendarAlt, faFlagCheckered } from '@fortawesome/free-solid-svg-icons';
import { Router } from '@angular/router';  
import { ModalRegistroComponent } from '../modal-registro/modal-registro.component';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-metas',
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    FontAwesomeModule,
    ModalRegistroComponent
  ],
  templateUrl: './metas.page.html',
  styleUrls: ['./metas.page.scss']
})
export class MetasPage implements OnInit {

  constructor(
    private router: Router,
    private modalCtrl: ModalController,
    private navCtrl: NavController
  ) {}

  metas: any[] = [];
  progressoMedio = 0;
  totalEconomizado = 0;
  totalMeta = 0;

  faPlus = faPlus;
  faTrash = faTrash;
  faPen = faPen;
  faPiggyBank = faPiggyBank;
  faChartLine = faChartLine;
  faBullseye = faBullseye;
  faCalendarAlt = faCalendarAlt;
  faFlagCheckered = faFlagCheckered;

  mostrarModal = false;

  ngOnInit() {
    this.carregarMetas();
  }

  ionViewWillEnter() {
    this.carregarMetas();
  }

  carregarMetas() {
    const metasSalvas = JSON.parse(localStorage.getItem('metas') || '[]');

    if (metasSalvas.length > 0) {
      this.metas = metasSalvas.map((m: any) => ({
        ...m,
        atual: m.valorInicial ?? 0,
        meta: m.valorAlvo ?? 0,
        data: m.dataLimite ? new Date(m.dataLimite) : new Date(),
        progresso: m.progresso ?? Math.round((m.valorInicial / m.valorAlvo) * 100),
        diasRestantes: m.dataLimite ? this.calcularDiasRestantes(m.dataLimite) : 0
      }));
    } else {
      this.metas = [
        {
          id: 1,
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
          id: 2,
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
    }

    this.atualizarResumo();
  }

  atualizarResumo() {
    if (this.metas.length === 0) {
      this.progressoMedio = 0;
      this.totalEconomizado = 0;
      this.totalMeta = 0;
      return;
    }

    const totalProgresso = this.metas.reduce((sum, m) => sum + m.progresso, 0);
    const totalEconomizado = this.metas.reduce((sum, m) => sum + (m.atual ?? m.valorInicial ?? 0), 0);
    const totalMeta = this.metas.reduce((sum, m) => sum + (m.meta ?? m.valorAlvo ?? 0), 0);

    this.progressoMedio = Math.round(totalProgresso / this.metas.length);
    this.totalEconomizado = totalEconomizado;
    this.totalMeta = totalMeta;
  }

  irParaNovaMeta() {
    this.router.navigate(['/nova-meta']);
  }

  adicionarValor(meta: any) {
  this.router.navigate(['/nova-meta'], { state: { meta } });
}

  excluir(meta: any) {
    this.metas = this.metas.filter(m => m.id !== meta.id);
    localStorage.setItem('metas', JSON.stringify(this.metas));
    this.atualizarResumo();
  }

  editar(meta: any) {
    this.router.navigate(['/nova-meta'], { state: { meta } });
  }

  calcularDiasRestantes(dataLimite: string) {
    const hoje = new Date();
    const fim = new Date(dataLimite);
    const diffMs = fim.getTime() - hoje.getTime();
    return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  }

}
