import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular'; 
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome'; 
import { faCirclePlay, faNewspaper, faLightbulb } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-educacao-financeira',
  standalone: true,
  imports: [CommonModule, IonicModule, FontAwesomeModule],
  templateUrl: './educacao.page.html',
  styleUrls: ['./educacao.page.scss']
})
export class EducacaoPage implements OnInit {

  faCirclePlay = faCirclePlay;
  faNewspaper = faNewspaper;
  faLightbulb = faLightbulb;

  artigos = [
    {
      categoria: 'Planejamento',
      tempo: '8 min',
      titulo: 'Os 7 passos para alcançar a independência financeira',
      descricao: 'Descubra como construir um caminho sólido rumo à liberdade financeira.',
      link: 'https://seusite.com/artigo1',
    },
    {
      categoria: 'Investimentos',
      tempo: '6 min',
      titulo: 'Investimentos de baixo risco para 2025',
      descricao: 'Conheça as melhores opções de investimento conservador.',
      link: 'https://seusite.com/artigo2',
    },
    {
      categoria: 'Economia',
      tempo: '5 min',
      titulo: 'Como criar um fundo de emergência eficiente',
      descricao: 'Aprenda a montar uma reserva financeira segura para emergências.',
      link: 'https://seusite.com/artigo3',
    },
    {
      categoria: 'Economia',
      tempo: '5 min',
      titulo: 'Como criar um fundo de emergência eficiente',
      descricao: 'Aprenda a montar uma reserva financeira segura para emergências.',
      link: 'https://seusite.com/artigo3',
    },
  ];

  videos = [
    {
      titulo: 'Como criar um orçamento mensal',
      thumb: 'https://img.freepik.com/fotos-premium/pilha-de-dinheiro-crescendo-em-fundo-rosa-valor-agregado-economizando-crescimento-de-renda-em-dinheiro-pilha-de-dolares-investimento-dinheiro-saco-de-dinheiro-moedas-notas-conceito-de-aumento-de-receita-3d-render-ilustracao_473922-640.jpg',
      duracao: '15:30',
      link: 'https://youtu.be/zAJgVIOw6KU?si=pKiw0mVxJosdeL3w',
    },
    {
      titulo: 'Investimentos para iniciantes',
      thumb: 'https://img.freepik.com/fotos-premium/conceito-de-investimento-financeiro-com-lampadas-e-dinheiro-em-fundo-rosa_265427-400.jpg',
      duracao: '22:15',
      link: 'https://www.youtube.com/watch?v=yyyyyyyyy',
    },
    {
      titulo: 'Como economizar dinheiro',
      thumb: 'https://img.freepik.com/fotos-premium/otimizacao-de-analise-de-grafico-de-crescimento-minimo-de-desenho-animado-em-fundo-rosa-investimento-conceito-de-desenvolvimento-de-negocios-estatisticas-financas-planejamento-de-alvo-de-seta-bordada-3d-render-ilustracao_598821-708.jpg',
      duracao: '12:45',
      link: 'https://www.youtube.com/watch?v=zzzzzzzzz',
    },
    {
      titulo: 'Como economizar dinheiro',
      thumb:'https://static.vecteezy.com/ti/vetor-gratis/p1/12617296-lideranca-3d-para-uma-nova-ideia-bem-sucedida-excelente-grafico-de-negocios-de-investimento-em-segundo-plano-solucao-criativa-de-investimento-com-moeda-de-dinheiro-e-conceito-de-grafico-renderizacao-de-financas-de-3d-em-fundo-rosa-vetor.jpg',
      duracao: '12:45',
      link: 'https://www.youtube.com/watch?v=zzzzzzzzz',
    },
  ];
  
  dicas = [
    { numero: 1, texto: 'Guarde pelo menos 10% da sua renda mensal' },
    { numero: 2, texto: 'Evite compras por impulso, espere 24h antes de decidir' },
    { numero: 3, texto: 'Tenha uma reserva de emergência de 6 meses' },
    { numero: 4, texto: 'Compare preços antes de fazer grandes compras' },
    { numero: 5, texto: 'Acompanhe seus gastos diariamente' },
    { numero: 6, texto: 'Estabeleça metas financeiras claras e realistas' },
    { numero: 7, texto: 'Estabeleça metas financeiras claras e realistas' },
    { numero: 8, texto: 'Estabeleça metas financeiras claras e realistas' },
  ];

  constructor() {}

  ngOnInit() {}

  abrirLink(link: string) {
    window.open(link, '_blank');
  }
}
