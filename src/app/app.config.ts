import { isPlatformBrowser } from '@angular/common';
import {
  APP_INITIALIZER,
  ApplicationConfig,
  inject,
  PLATFORM_ID,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { AuthService } from '@services/auth-service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideClientHydration(),
    {
      provide: APP_INITIALIZER,
      multi: true,
      useValue: async () => {
        const platformId = inject(PLATFORM_ID);
        if (!isPlatformBrowser(platformId)) {
          return;
        }

        const authService = inject(AuthService);
        await authService.refreshToken();
      }
    }
  ]
};
