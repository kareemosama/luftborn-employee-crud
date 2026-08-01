import { bootstrapApplication } from '@angular/platform-browser';
import { buildAppConfig } from './app/app.config';
import { App } from './app/app';
import { RuntimeConfig } from './app/core/config/runtime-config.model';

fetch('/config.json')
  .then((response) => response.json())
  .then((config: RuntimeConfig) => bootstrapApplication(App, buildAppConfig(config)))
  .catch((err) => console.error(err));
