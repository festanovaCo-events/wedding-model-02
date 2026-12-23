import { Injectable } from '@angular/core';
import { STORAGE_FLAG_SET, STORAGE_KEYS } from '../constants/storage/storage-keys.constant';

@Injectable({ providedIn: 'root' })
export class ConfirmationGuideStore {
  hasBeenDismissed(): boolean {
    return localStorage.getItem(STORAGE_KEYS.confirmationGuideShown) === STORAGE_FLAG_SET;
  }

  markDismissed(): void {
    localStorage.setItem(STORAGE_KEYS.confirmationGuideShown, STORAGE_FLAG_SET);
  }
}
