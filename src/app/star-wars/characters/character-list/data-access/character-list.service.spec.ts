// External Dependencies
import { Observable, of } from 'rxjs';
import { TestBed } from '@angular/core/testing';
import { HttpParams, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
// Internal Dependencies
import { CharactersList } from '../models/CharactersList';
import { CharacterListService } from './character-list.service';
import { CharacterListFilters } from '../models/CharacterListFilters';
import { ApiService } from '@src/app/shared/data-access/api-service/api.service';

describe('CharacterListService', () => {
  let service: CharacterListService;
  let apiService: ApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
    imports: [],
    providers: [CharacterListService, ApiService, provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
});
    service = TestBed.inject(CharacterListService);
    apiService = TestBed.inject(ApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve characters list', () => {
    const filters: CharacterListFilters = { page: 1, limit: 10 };
    const charactersList: CharactersList = {"message":"ok","total_records":82,"total_pages":9,"previous":null,"next":"https://www.swapi.tech/api/people?page=2&limit=10","results":[{"uid":"1","name":"Luke Skywalker","url":"https://www.swapi.tech/api/people/1"},{"uid":"2","name":"C-3PO","url":"https://www.swapi.tech/api/people/2"},{"uid":"3","name":"R2-D2","url":"https://www.swapi.tech/api/people/3"},{"uid":"4","name":"Darth Vader","url":"https://www.swapi.tech/api/people/4"},{"uid":"5","name":"Leia Organa","url":"https://www.swapi.tech/api/people/5"},{"uid":"6","name":"Owen Lars","url":"https://www.swapi.tech/api/people/6"},{"uid":"7","name":"Beru Whitesun lars","url":"https://www.swapi.tech/api/people/7"},{"uid":"8","name":"R5-D4","url":"https://www.swapi.tech/api/people/8"},{"uid":"9","name":"Biggs Darklighter","url":"https://www.swapi.tech/api/people/9"},{"uid":"10","name":"Obi-Wan Kenobi","url":"https://www.swapi.tech/api/people/10"}]};

    spyOn(apiService, 'get').and.returnValue(of(charactersList));

    const result$: Observable<CharactersList> = service.getCharactersList(filters);

    result$.subscribe((result) => {
      expect(result).toEqual(charactersList);
    });

    expect(apiService.get).toHaveBeenCalledWith(
      'people',
      new HttpParams()
        .set('page', '1')
        .set('limit', '10')
    );
  });
});
