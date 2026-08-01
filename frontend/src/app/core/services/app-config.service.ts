import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

interface RuntimeConfig {
  apiBaseUrl: string;
}

/**
 * Loaded from config.json (in the built output, not compiled into the JS bundle),
 * so the API URL can be changed after a production build without recompiling.
 */
@Injectable({ providedIn: 'root' })
export class AppConfigService {
  private readonly http = inject(HttpClient);
  private config?: RuntimeConfig;

  async load(): Promise<void> {
    this.config = await firstValueFrom(this.http.get<RuntimeConfig>('/config.json'));
  }

  get apiBaseUrl(): string {
    if (!this.config) {
      throw new Error('AppConfigService.load() must complete before apiBaseUrl is read.');
    }
    return this.config.apiBaseUrl;
  }
}
