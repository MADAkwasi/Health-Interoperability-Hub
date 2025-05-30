import { appConfig as baseConfig } from './app.config';
import { provideServerRendering } from '@angular/platform-server';

export const appConfig = {
  ...baseConfig,
  providers: [...(baseConfig.providers || []), provideServerRendering()],
};
