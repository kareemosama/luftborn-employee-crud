import { Injectable, inject } from '@angular/core';
import { APP_RUNTIME_CONFIG } from '../config/runtime-config.token';

/**
 * Wraps the runtime config fetched from config.json before bootstrap (see main.ts),
 * so the API URL can be changed after a production build without recompiling.
 */
@Injectable({ providedIn: 'root' })
export class AppConfigService {
  private readonly config = inject(APP_RUNTIME_CONFIG);

  get apiBaseUrl(): string {
    return this.config.apiBaseUrl;
  }
}
