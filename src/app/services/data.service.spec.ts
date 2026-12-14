import { PLATFORM_ID, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DataService, GameData } from './data.service';

const storageKey = 'this-will-be-more-secure';

describe('DataService', () => {
  const gameData: GameData = {
    petName: 'Mochi',
    petAge: 0,
    hunger: 5,
    happiness: 0,
    cleanliness: 0,
  };

  afterEach(() => {
    localStorage.removeItem(storageKey);
  });

  function createService(platformId: 'browser' | 'server'): DataService {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: PLATFORM_ID, useValue: platformId },
      ],
    });
    return TestBed.inject(DataService);
  }

  it('stores one game and overwrites it when a new game is saved', () => {
    const service = createService('browser');
    service.saveGameData(gameData);

    const replacement = { ...gameData, petName: 'Bean' };
    service.saveGameData(replacement);

    expect(service.loadGameData()).toEqual(replacement);
    expect(JSON.parse(localStorage.getItem(storageKey) ?? '')).toEqual(
      replacement,
    );
  });

  it('migrates the previous collection of named saves to one save', () => {
    const service = createService('browser');
    localStorage.setItem(
      storageKey,
      JSON.stringify({ [gameData.petName]: gameData }),
    );

    expect(service.loadGameData()).toEqual(gameData);
    expect(JSON.parse(localStorage.getItem(storageKey) ?? '')).toEqual(
      gameData,
    );
  });

  it('does not access browser storage during server rendering', () => {
    const service = createService('server');

    expect(service.loadGameData()).toBeNull();
    service.saveGameData(gameData);
    expect(localStorage.getItem(storageKey)).toBeNull();
  });
});
