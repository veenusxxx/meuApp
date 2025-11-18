import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { FormsModule } from '@angular/forms';
import { faUser, faBell, faGlobe } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-configuracao',
  standalone: true,
  imports: [CommonModule, IonicModule, FontAwesomeModule, FormsModule],
  templateUrl: './config.page.html',
  styleUrls: ['./config.page.scss'],
})
export class ConfiguracaoPage {
  faUser = faUser;
  faBell = faBell;
  faGlobe = faGlobe;

  notificacoesPush = true;
  alertasEmail = false;
  idioma = 'Português (Brasil)';

  editarPerfil() {
    console.log('Editar perfil clicado!');
  }
}
