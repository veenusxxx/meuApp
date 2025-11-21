import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { faEye, faEyeSlash, faCircleUp, faCircleDown, faUtensils } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IonicModule, FontAwesomeModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements AfterViewInit, OnDestroy {

  faEye = faEye;
  faEyeSlash = faEyeSlash;
  faCircleUp = faCircleUp;
  faCircleDown = faCircleDown;
  faUtensils = faUtensils;

  saldoTotal = 0;
  receitaMes = 0;
  despesaMes = 0;

  transacoes: any[] = [];

  mostrarSaldo = true;

  private transacoesUpdatedHandler = (event: any) => this.carregarTransacoes();

  toggleSaldo() {
    this.mostrarSaldo = !this.mostrarSaldo;
  }

  ngAfterViewInit() {
    this.carregarTransacoes();
    window.addEventListener('transacoesUpdated', this.transacoesUpdatedHandler);
    setTimeout(() => this.renderizarGrafico(), 200);
  }

  ngOnDestroy() {
    window.removeEventListener('transacoesUpdated', this.transacoesUpdatedHandler);
  }

  carregarTransacoes() {
    const raw = JSON.parse(localStorage.getItem('transacoes') || '[]') || [];
    this.transacoes = raw.map((t: any) => ({
      ...t,
      valor: Number(t.valor) || 0,
      tipo: t.tipo || (t.valor < 0 ? 'saida' : 'entrada')
    }));
    this.receitaMes = this.transacoes
      .filter(t => t.tipo === 'entrada' || t.valor > 0)
      .reduce((total, t) => total + (t.valor > 0 ? t.valor : 0), 0);

    this.despesaMes = this.transacoes
      .filter(t => t.tipo === 'saida' || t.valor < 0)
      .reduce((total, t) => total + (t.valor < 0 ? Math.abs(t.valor) : 0), 0);

    this.saldoTotal = this.receitaMes - this.despesaMes;
  }

  renderizarGrafico() {
    const canvas = document.getElementById('graficoGastos') as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai','Jun', 'Jul', 'Ago', 'Set', 'Out'],
        datasets: [
          {
            label: 'Gastos (R$)',
            data: [3200, 4100, 3800, 4600, 4200, 1300, 2990, 2379, 4900, 4300, 2500],
            backgroundColor: '#f8a1d1',
            borderRadius: 10,
            barThickness: 30,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false } },
          y: { beginAtZero: true, grid: { color: '#f1f1f1' }, ticks: { color: '#666' } },
        },
      },
    });
  }
}
