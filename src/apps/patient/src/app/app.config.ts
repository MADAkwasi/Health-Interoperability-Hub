import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { getSharedAppConfig } from '@libs/core/providers/shared.config';

export const appConfig: ApplicationConfig = mergeApplicationConfig(getSharedAppConfig(), {
  providers: [provideRouter(routes)],
});
