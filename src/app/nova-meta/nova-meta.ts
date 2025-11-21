import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBullseye, faCalendar, faPlus, faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; 

@Component({
  standalone: true,
  selector: 'app-nova-meta',
  templateUrl: './nova-meta.html',
  styleUrls: ['./nova-meta.scss'],
  imports: [IonicModule, CommonModule, FontAwesomeModule, FormsModule]
})
export class NovaMetaPage {

  faBullseye = faBullseye;
  faCalendar = faCalendar;
  faPlus = faPlus;
  faArrowLeft = faArrowLeft;

  meta: any = {
    id: null,
    nome: '',
    valorAlvo: null,
    valorInicial: null,
    dataLimite: '',
    categoria: '',
    descricao: ''
  };

  editando = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const metaData = history.state.meta;

    if (metaData) {
      this.editando = true;
      this.meta = { ...metaData };
    }
  }

  voltar() {
    window.history.back();
  }

  calcularDiasRestantes(dataLimite: string) {
    const hoje = new Date();
    const fim = new Date(dataLimite);
    const diffMs = fim.getTime() - hoje.getTime();
    return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  }

  salvar() {
    let metas = JSON.parse(localStorage.getItem('metas') || '[]');

    if (!this.editando) {
      this.meta.id = Date.now();
      this.meta.progresso = Math.round((this.meta.valorInicial / this.meta.valorAlvo) * 100);
      this.meta.diasRestantes = this.calcularDiasRestantes(this.meta.dataLimite);
      this.meta.expirado = false;

      metas.push(this.meta);

    } else {
      metas = metas.map((m: any) =>
        m.id === this.meta.id
          ? {
              ...this.meta,
              progresso: Math.round((this.meta.valorInicial / this.meta.valorAlvo) * 100),
              diasRestantes: this.calcularDiasRestantes(this.meta.dataLimite),
              expirado: false
            }
          : m
      );
    }

    localStorage.setItem('metas', JSON.stringify(metas));

    this.voltar();
  }
}
