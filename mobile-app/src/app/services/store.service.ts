import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  initialReadingState,
  readingReducer,
  readNowAction,
  selectReadNowItems,
  ReadingItem,
  ReadingState
} from '../store/reading.store';

@Injectable({
  providedIn: 'root'
})
export class StoreService {
  private state$ = new BehaviorSubject<ReadingState>(initialReadingState);
  private favorites$ = new BehaviorSubject<ReadingItem[]>([]);

  getFavorites(): Observable<ReadingItem[]> {
    return this.favorites$.asObservable();
  }

  addToFavorites(item: ReadingItem): void {
    const current = this.favorites$.getValue();
    if (!current.some((f) => f.id === item.id)) {
      this.favorites$.next([...current, item]);
    }
  }

  dispatchReadNow(item: ReadingItem): void {
    const nextState = readingReducer(this.state$.getValue(), readNowAction(item));
    this.state$.next(nextState);
  }

  selectReadNow(): Observable<ReadingItem[]> {
    return this.state$.pipe(map((s) => selectReadNowItems(s)));
  }
}
