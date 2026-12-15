import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID, Service } from '@angular/core';

export interface GameData {
  petName: string;
  petAge: number;
  hunger: number;
  happiness: number;
  cleanliness: number;
}

@Service()
export class DataService {
  private readonly key = 'this-will-be-more-secure';
  private readonly platformId = inject(PLATFORM_ID);

  saveGameData(gameData: GameData): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.key, JSON.stringify(gameData));
    }
  }

  loadGameData(): GameData | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }

    const savedData = localStorage.getItem(this.key);
    if (!savedData) {
      return null;
    }

    const parsed: unknown = JSON.parse(savedData);
    if (isGameData(parsed)) {
      return parsed;
    }

    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      !Array.isArray(parsed)
    ) {
      const legacySave = Object.values(parsed).find(isGameData);
      if (legacySave) {
        this.saveGameData(legacySave);
        return legacySave;
      }
    }

    return null;
  }
}

function isGameData(value: unknown): value is GameData {
  return (
    typeof value === 'object' &&
    value !== null &&
    'petName' in value &&
    typeof value.petName === 'string' &&
    'petAge' in value &&
    typeof value.petAge === 'number' &&
    'hunger' in value &&
    typeof value.hunger === 'number' &&
    'happiness' in value &&
    typeof value.happiness === 'number' &&
    'cleanliness' in value &&
    typeof value.cleanliness === 'number'
  );
}
