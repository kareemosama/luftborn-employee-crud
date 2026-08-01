import { ApplicationConfig, importProvidersFrom, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { InteractionType, PublicClientApplication } from '@azure/msal-browser';
import {
  MSAL_GUARD_CONFIG,
  MSAL_INTERCEPTOR_CONFIG,
  MsalGuardConfiguration,
  MsalInterceptor,
  MsalInterceptorConfiguration,
  MsalModule,
  MsalService,
} from '@azure/msal-angular';

import { routes } from './app.routes';
import { APP_RUNTIME_CONFIG } from './core/config/runtime-config.token';
import { RuntimeConfig } from './core/config/runtime-config.model';

export function buildAppConfig(config: RuntimeConfig): ApplicationConfig {
  const apiScope = `api://${config.auth.clientId}/access_as_user`;

  const msalInstance = new PublicClientApplication({
    auth: {
      clientId: config.auth.clientId,
      authority: `https://login.microsoftonline.com/${config.auth.tenantId}`,
      redirectUri: config.auth.redirectUri,
    },
    cache: {
      cacheLocation: 'localStorage',
    },
  });

  const msalGuardConfig: MsalGuardConfiguration = {
    interactionType: InteractionType.Redirect,
    authRequest: { scopes: [apiScope] },
  };

  const msalInterceptorConfig: MsalInterceptorConfiguration = {
    interactionType: InteractionType.Redirect,
    protectedResourceMap: new Map([[`${config.apiBaseUrl}/*`, [apiScope]]]),
  };

  return {
    providers: [
      provideBrowserGlobalErrorListeners(),
      provideRouter(routes),
      provideHttpClient(withInterceptorsFromDi()),
      { provide: APP_RUNTIME_CONFIG, useValue: config },
      provideAppInitializer(async () => {
        await msalInstance.initialize();
        await msalInstance.handleRedirectPromise();

        const activeAccount = msalInstance.getActiveAccount() ?? msalInstance.getAllAccounts()[0] ?? null;
        if (activeAccount) {
          msalInstance.setActiveAccount(activeAccount);
        }
      }),
      importProvidersFrom(MsalModule.forRoot(msalInstance, msalGuardConfig, msalInterceptorConfig)),
      { provide: HTTP_INTERCEPTORS, useClass: MsalInterceptor, multi: true },
      { provide: MSAL_GUARD_CONFIG, useValue: msalGuardConfig },
      { provide: MSAL_INTERCEPTOR_CONFIG, useValue: msalInterceptorConfig },
      MsalService,
    ],
  };
}
