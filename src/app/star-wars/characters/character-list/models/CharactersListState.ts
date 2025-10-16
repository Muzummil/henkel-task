// Internal Depencies
import { CharactersList } from './CharactersList';
import { CustomError } from '@app/shared/models/CustomError';
import { signalStore, withState } from '@ngrx/signals';
export interface CharactersListState {
  loading: boolean;
  data: CharactersList | null;
  error: CustomError | null;
}

export const CharactersListStateStore = signalStore({
  loading: boolean;
  data: CharactersList | null;
  error: CustomError | null;
}
