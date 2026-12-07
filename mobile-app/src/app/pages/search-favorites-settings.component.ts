import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { ItemsService, Item } from '../services/items.service';
import { StoreService } from '../services/store.service';
import { SettingsService } from '../services/settings.service';
import { ReadingItem } from '../store/reading.store';

@Component({
  selector: 'ns-features',
  template: `
    <StackLayout class="p-16">
      <!-- Búsqueda -->
      <TextField [(ngModel)]="searchQuery" hint="Buscar..."></TextField>
      <Button text="Buscar" (tap)="onSearch()"></Button>
      <ListView [items]="results" height="160">
        <ng-template let-item="item">
          <GridLayout columns="*, auto">
            <Label col="0" [text]="item.title"></Label>
            <Button col="1" text="★" (tap)="onFavorite(item)"></Button>
          </GridLayout>
        </ng-template>
      </ListView>

      <!-- Favoritos -->
      <Label text="Favoritos" class="h3 mt-12"></Label>
      <ListView [items]="favorites$ | async" height="140">
        <ng-template let-fav="item">
          <GridLayout columns="*, auto">
            <Label col="0" [text]="fav.title"></Label>
            <Button col="1" text="Leer ahora" (tap)="onReadNow(fav)"></Button>
          </GridLayout>
        </ng-template>
      </ListView>

      <!-- Settings -->
      <Label text="Settings - Nombre de usuario" class="h3 mt-12"></Label>
      <TextField [(ngModel)]="username" hint="Nombre de usuario"></TextField>
      <Button text="Guardar usuario" (tap)="onSaveUsername()"></Button>
    </StackLayout>
  `
})
export class SearchFavoritesSettingsComponent implements OnInit {
  searchQuery = '';
  results: Item[] = [];
  favorites$!: Observable<ReadingItem[]>;
  username = '';

  constructor(
    private itemsService: ItemsService,
    private storeService: StoreService,
    private settingsService: SettingsService
  ) {}

  ngOnInit(): void {
    this.favorites$ = this.storeService.getFavorites();
    this.username = this.settingsService.getUsername();
  }

  onSearch(): void {
    this.itemsService.searchItems(this.searchQuery).subscribe((data) => {
      this.results = data;
    });
  }

  onFavorite(item: Item): void {
    this.storeService.addToFavorites(item);
  }

  onReadNow(item: ReadingItem): void {
    this.storeService.dispatchReadNow(item);
  }

  onSaveUsername(): void {
    this.settingsService.saveUsername(this.username);
  }
}
