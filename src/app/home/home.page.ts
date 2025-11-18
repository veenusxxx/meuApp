import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { faEye, faEyeSlash, faCircleUp, faCircleDown } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Chart, registerables } from 'chart.js';
import { faUtensils, faBolt, faMobile, faHome, faMugSaucer } from '@fortawesome/free-solid-svg-icons';

Chart.register(...registerables);

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IonicModule, FontAwesomeModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements AfterViewInit {
  faEye = faEye;
  faEyeSlash = faEyeSlash;
  faCircleUp = faCircleUp;
  faCircleDown = faCircleDown;

  // Valores
  saldoTotal = 12500.75;
  receitaMes = 8000.50;
  despesaMes = 4500.25;

 transacoes = [
    { nome: 'Supermercado', categoria: 'Alimentação', valor: 234.50, data: '28 Set', icone: faUtensils },
    { nome: 'Café da Manhã', categoria: 'Alimentação', valor: 45.00, data: '28 Set', icone: faMugSaucer },
    { nome: 'Conta de Luz', categoria: 'Utilidades', valor: 189.32, data: '27 Set', icone: faBolt },
    { nome: 'Plano de Celular', categoria: 'Telecomunicações', valor: 99.90, data: '26 Set', icone: faMobile },
    { nome: 'Aluguel', categoria: 'Moradia', valor: 1850.00, data: '25 Set', icone: faHome },
  ];

  // controle do olho (mostrar/ocultar)
  mostrarSaldo: boolean = true;

  toggleSaldo() {
    this.mostrarSaldo = !this.mostrarSaldo;
  }

  ngAfterViewInit() {
    setTimeout(() => this.renderizarGrafico(), 200);
  }

  renderizarGrafico() {
    const canvas = document.getElementById('graficoGastos') as HTMLCanvasElement;
    if (!canvas) return; // evita erro caso o elemento ainda não exista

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
        plugins: {
          legend: { display: false },
        },
        scales: {
          x: {
            grid: { display: false },
          },
          y: {
            beginAtZero: true,
            grid: { color: '#f1f1f1' },
            ticks: { color: '#666' },
          },
        },
      },
    });
  }
}
