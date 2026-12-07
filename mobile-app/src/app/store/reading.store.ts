export interface ReadingItem {
  id: number;
  title: string;
  category: string;
}

export interface ReadingState {
  readNowItems: ReadingItem[];
}

export const initialReadingState: ReadingState = {
  readNowItems: []
};

// Action Type
export const READ_NOW_ACTION = '[Favorites] Read Now';

// Action Creator
export function readNowAction(item: ReadingItem) {
  return {
    type: READ_NOW_ACTION,
    payload: item
  };
}

// Reducer
export function readingReducer(
  state: ReadingState = initialReadingState,
  action: { type: string; payload?: ReadingItem }
): ReadingState {
  switch (action.type) {
    case READ_NOW_ACTION: {
      if (!action.payload) return state;
      const exists = state.readNowItems.some((i) => i.id === action.payload!.id);
      return {
        ...state,
        readNowItems: exists
          ? state.readNowItems
          : [...state.readNowItems, action.payload]
      };
    }
    default:
      return state;
  }
}

// Selector (API del Store de Redux)
export function selectReadNowItems(state: ReadingState): ReadingItem[] {
  return state.readNowItems;
}
