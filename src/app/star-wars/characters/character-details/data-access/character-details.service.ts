// External Dependencies
import { Observable } from 'rxjs';
import { Injectable, inject } from '@angular/core';
// Internal Dependencies
import { CharacterDetails } from '../models/CharacterDetails';
import { ApiService } from "@src/app/shared/data-access/api-service/api.service";

@Injectable({
  providedIn: 'platform'
})
export class CharacterDetailsService {
  private readonly _apiService = inject(ApiService);


  private characterDetailsApiUrl: string = 'people/';

  /** Inserted by Angular inject() migration for backwards compatibility */
  constructor(...args: unknown[]);

  constructor() {}

  /**
   * Retrieves the details of a character, including the details of their character.
   * @param characterId The ID of the character.
   * @returns An Observable emitting the character details.
   */
  getCharacterDetails(characterId: number): Observable<CharacterDetails> {
    return this._apiService.get<CharacterDetails>(this.characterDetailsApiUrl + characterId)
  }
}
