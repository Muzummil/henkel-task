import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  signal,
  effect,
  WritableSignal,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, ActivatedRoute, Params } from "@angular/router";
import { LoaderComponent } from "@src/app/shared/ui/components/loader/loader.component";
import { PaginationComponent } from "@src/app/shared/ui/components/pagination/pagination.component";
import { CharactersListState } from "../models/CharactersListState";
import { Character, CharactersList } from "../models/CharactersList";
import { CustomError } from "@src/app/shared/models/CustomError";
import { CharacterListFilters } from "../models/CharacterListFilters";
import { Store } from "@ngrx/store";
import {
  selectCharactersList,
  selectCharactersListError,
  selectCharactersListLoading,
} from "../store/selectors/character.selectors";
import { loadCharactesList } from "../store/actions/character.actions";
import { StorageService } from "@src/app/shared/data-access/storage-service/storage.service";

@Component({
  selector: "app-characters-list",
  standalone: true,
  imports: [CommonModule, LoaderComponent, PaginationComponent],
  templateUrl: "./character-list.component.html",
  styleUrls: ["./character-list.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CharacterListComponent implements OnInit {
  private readonly _router = inject(Router);
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _storageService = inject(StorageService);
  private readonly _store = inject<signalStore<CharactersListState>>(Store);

  /** Signal representing the character details */
  charactersListSignal: WritableSignal<CharactersList | null> = signal<CharactersList | null>(null);
  /** Signal representing the loading state */
  loadingSignal = signal<boolean>(false);
  /** Signal representing the error state */
  errorSignal = signal<CustomError | null>(null);

  /** Signal to handle current page */
  currentPageSignal = signal<number>(1);
  /** Signal to handle items per page */
  perPageSignal = signal<number>(10);

  /** Local storage key to store the current page */
  private CURRENT_PAGE_KEY = "CURRENT_PAGE";

  constructor() {}

  ngOnInit() {
    // Initialize signals with store data using selectSignal
    this.charactersListSignal = toSignal(this._store.select(selectCharactersList))
    this.loadingSignal = this._store.selectSignal(selectCharactersListLoading);
    this.errorSignal = this._store.selectSignal(selectCharactersListError);

    // Effect to react to query params changes
    effect(() => {
      const params = this._activatedRoute.snapshot.queryParams;
      this.handleQueryParams(params);
    });
  }

  /**
   * Handles the query params of current page URL.
   */
  handleQueryParams(params: Params): void {
    const queryFilters: CharacterListFilters = this.getQueryParamsObj(params);
    this.loadCharactersList(queryFilters);
  }

  /**
   * Get query parameters and convert them into CharacterListFilters object.
   * @param params The query parameters object from ActivatedRoute.
   * @returns A CharacterListFilters object containing page and limit values.
   */
  getQueryParamsObj(params: Params): CharacterListFilters {
    // Get current page and update signal
    const currentPage = this.getCurrentPage(params);
    this.currentPageSignal.set(currentPage);
    this._storageService.setItem(this.CURRENT_PAGE_KEY, currentPage.toString());

    return {
      page: currentPage,
      limit: this.getCurrentPerPage(params),
    };
  }

  /**
   * Get the current page number from query parameters or storage.
   * @param params The query parameters object from ActivatedRoute.
   * @returns The current page number.
   */
  private getCurrentPage(params: Params): number {
    if (params["page"]) {
      return +params["page"];
    }

    const storedCurrentPage = this._storageService.getItem(this.CURRENT_PAGE_KEY);
    return storedCurrentPage ? parseInt(storedCurrentPage) : 1;
  }

  /**
   * Get the current items per page value from query parameters or default.
   * @param params The query parameters object from ActivatedRoute.
   * @returns The current items per page value.
   */
  private getCurrentPerPage(params: Params): number {
    return params["limit"] ? +params["limit"] : this.perPageSignal();
  }

  /**
   * Load the characters list based on the given filters.
   * @param filters The filters object to load characters.
   */
  loadCharactersList(filters: CharacterListFilters): void {
    this._store.dispatch(loadCharactesList({ filters }));
  }

  /**
   * Page change event handler.
   * @param page number
   */
  onPageChanged(page: number): void {
    this._router.navigateByUrl(
      `star-wars/characters?page=${page}&limit=${this.perPageSignal()}`
    );
  }

  /**
   * Navigate to the character details page for the given character.
   * @param characterUID The selected character's UID.
   */
  gotoCharacterDetails(characterUID: string): void {
    this._router.navigate([`star-wars/character/${characterUID}`]);
  }

  /**
   * Track by function for characters.
   */
  trackByCharacterId(index: number, character: Character): string {
    return character.uid;
  }
}
