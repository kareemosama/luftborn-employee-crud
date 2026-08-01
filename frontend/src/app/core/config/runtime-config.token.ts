import { InjectionToken } from '@angular/core';
import { RuntimeConfig } from './runtime-config.model';

export const APP_RUNTIME_CONFIG = new InjectionToken<RuntimeConfig>('APP_RUNTIME_CONFIG');
