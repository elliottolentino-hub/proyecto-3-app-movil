import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { StoreService } from '../services/store.service';
import { ReadingItem } from '../store/reading.store';

@Component({
  selector: 'ns-favorites',
  template: `
    <StackLayout class="p-16">
      <Label text="Favoritos" class="h3"></Label>
      <ListView [items]="favorites$ | async">
        <ng-template let-fav="item">
          <GridLayout columns="*, auto">
            <Label col="0" [text]="fav.title"></Label>
            <Button col="1" text="Leer ahora" (tap)="onReadNow(fav)"></Button>
          </GridLayout>
        </ng-template>
      </ListView>
    </StackLayout>
  `
})
export class FavoritesComponent implements OnInit {
  favorites$!: Observable<ReadingItem[]>;

  constructor(private storeService: StoreService) {}

  ngOnInit(): void {
    this.favorites$ = this.storeService.getFavorites();
  }

  onReadNow(item: ReadingItem): void {
    this.storeService.dispatchReadNow(item);
  }
}
