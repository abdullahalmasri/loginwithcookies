import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { OAuthModule, provideOAuthClient, AuthConfig } from 'angular-oauth2-oidc';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './auth.interceptor';

export const authCodeFlowConfig: AuthConfig = {
  issuer: 'http://localhost:9000', // Spring AS URL
  redirectUri: window.location.origin + '/login/oauth2/code/hawkama-client',
  clientId: 'hawkama-client',
  responseType: 'code',
  scope: 'openid profile',
  requireHttps: false,
  showDebugInformation: true,
  strictDiscoveryDocumentValidation: false,
  useSilentRefresh: true,
  silentRefreshRedirectUri: window.location.origin + '/silent-refresh.html',
  oidc: true
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    importProvidersFrom(OAuthModule.forRoot()),
    provideOAuthClient({ resourceServer: { sendAccessToken: true }, ...authCodeFlowConfig }),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};
