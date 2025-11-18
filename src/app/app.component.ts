import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { IonIcon } from '@ionic/angular/standalone';
import { RouterModule } from '@angular/router';
import {
  IonApp,
  IonMenu,
  IonRouterOutlet,
  IonList,
  IonItem,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logoIonic } from 'ionicons/icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { library } from '@fortawesome/fontawesome-svg-core';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { far } from '@fortawesome/free-regular-svg-icons';
// import { fab } from '@fortawesome/free-brands-svg-icons';

//fas = solid, far = regular, fab = brands
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    IonApp,
    IonMenu,
    IonRouterOutlet,
    IonList,
    IonItem,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonIcon,
    FontAwesomeModule
  ],
})
export class AppComponent {
  constructor() {
    addIcons({ logoIonic });
  }
  menuItems = [
    { label: 'Home', route: '/home', faicon: far['faHouse'] },
    { label: 'Registrar Gastos', route: '/gastos', faicon: far['faSquarePlus'] },
    { label: 'Metas', route: '/metas', faicon: far['faStar']},
    { label: 'Educação Financeira', route: '/educacao', faicon: far['faPenToSquare']  },
    { label: 'Configurações', route: '/configuracoes', faicon: far['faSun']  },
    { label: 'Sair', route: '/logout',faicon: far['faCircleLeft']  },
  ];

}
