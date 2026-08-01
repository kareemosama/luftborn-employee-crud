export interface RuntimeConfig {
  apiBaseUrl: string;
  auth: {
    clientId: string;
    tenantId: string;
    redirectUri: string;
  };
}
