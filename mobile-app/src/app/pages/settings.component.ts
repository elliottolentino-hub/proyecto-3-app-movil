import { Component, OnInit } from '@angular/core';
import { SettingsService } from '../services/settings.service';

@Component({
  selector: 'ns-settings',
  template: `
    <StackLayout class="p-16">
      <Label text="Settings - Nombre de usuario" class="h3"></Label>
      <TextField [(ngModel)]="username" hint="Escribe tu nombre"></TextField>
      <Button text="Guardar usuario" (tap)="onSaveUsername()"></Button>
    </StackLayout>
  `
})
export class SettingsComponent implements OnInit {
  username = '';

  constructor(private settingsService: SettingsService) {}

  ngOnInit(): void {
    this.username = this.settingsService.getUsername();
  }

  onSaveUsername(): void {
    this.settingsService.saveUsername(this.username);
  }
}
