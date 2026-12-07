import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import {
  NativeScriptModule,
  NativeScriptFormsModule,
  NativeScriptHttpClientModule
} from '@nativescript/angular';

import { HomeComponent } from './pages/home.component';
import { FavoritesComponent } from './pages/favorites.component';
import { SettingsComponent } from './pages/settings.component';
import { SearchFavoritesSettingsComponent } from './pages/search-favorites-settings.component';
import { ItemsService } from './services/items.service';
import { SettingsService } from './services/settings.service';
import { StoreService } from './services/store.service';

@NgModule({
  declarations: [
    HomeComponent,
    FavoritesComponent,
    SettingsComponent,
    SearchFavoritesSettingsComponent
  ],
  imports: [
    NativeScriptModule,
    NativeScriptFormsModule,
    NativeScriptHttpClientModule
  ],
  providers: [
    ItemsService,
    SettingsService,
    StoreService
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class AppModule {}
