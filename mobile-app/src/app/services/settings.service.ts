import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { APP_CONFIG } from '../config/app.config';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  getUsername(): string {
    return ApplicationSettings.getString(APP_CONFIG.USER_STORAGE_KEY, 'Invitado');
  }

  saveUsername(username: string): void {
    ApplicationSettings.setString(APP_CONFIG.USER_STORAGE_KEY, username.trim());
  }
}
