import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { AuthService } from './core/services/auth.service';
import { PushNotificationService } from './core/services/push-notification.service';
import { UserHelper } from './shared/helpers/user';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor(
    private readonly authService: AuthService,
    private readonly pushNotificationService: PushNotificationService
  ) {
    if (UserHelper.isConnect()) {
      this.authService.loadUser();
    }
    void this.pushNotificationService.init();
  }
}
