import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import {
  PushNotifications,
  Token,
  ActionPerformed,
  PushNotificationSchema,
} from '@capacitor/push-notifications';
import { UiToastService } from '../../shared/services/ui-toast.service';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PushNotificationService {
  private listenersRegistered = false;

  constructor(private readonly toastService: UiToastService) {}

  async init(): Promise<void> {
    if (!Capacitor.isNativePlatform()) {
      return;
    }

    if (!environment.nativePushEnabled) {
      return;
    }

    try {
      if (!this.listenersRegistered) {
        await this.registerListeners();
        this.listenersRegistered = true;
      }

      const permission = await PushNotifications.requestPermissions();
      if (permission.receive !== 'granted') {
        void this.toastService.showError('Permission notifications refusee');
        return;
      }

      await PushNotifications.register();
    } catch (err) {
      console.warn('[Push] Init skipped or failed (Firebase / config):', err);
    }
  }

  private async registerListeners(): Promise<void> {
    await PushNotifications.addListener('registration', (token: Token) => {
      // TODO: send token.value to backend device endpoint
      console.log('[Push] Registration token:', token.value);
      void this.toastService.showSuccess('Notifications activees');
    });

    await PushNotifications.addListener('registrationError', (error) => {
      console.error('[Push] Registration error:', error);
      void this.toastService.showError('Erreur enregistrement notifications');
    });

    await PushNotifications.addListener('pushNotificationReceived', (notification: PushNotificationSchema) => {
      const message = notification.body || notification.title || 'Nouvelle notification';
      void this.toastService.showSuccess(message);
    });

    await PushNotifications.addListener('pushNotificationActionPerformed', (notification: ActionPerformed) => {
      console.log('[Push] Action performed:', notification);
    });
  }
}
