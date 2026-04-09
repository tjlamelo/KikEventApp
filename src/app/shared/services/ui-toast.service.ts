import { Injectable, inject } from '@angular/core';
import { ToastController } from '@ionic/angular';

@Injectable({ providedIn: 'root' })
export class UiToastService {
  private readonly toastController = inject(ToastController);

  async showSuccess(message: string): Promise<void> {
    await this.present(message, 'success');
  }

  async showError(message: string): Promise<void> {
    await this.present(message, 'danger');
  }

  private async present(message: string, color: 'success' | 'danger'): Promise<void> {
    const toast = await this.toastController.create({
      message,
      duration: 2600,
      color,
      position: 'top',
      buttons: [{ text: 'OK', role: 'cancel' }],
    });
    await toast.present();
  }
}
