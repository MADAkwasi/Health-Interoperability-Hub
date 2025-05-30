import 'zone.js/node';
import { renderApplication } from '@angular/platform-server';
import { readFileSync } from 'fs';
import { join } from 'path';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config.server';

const indexHtml = readFileSync(join(__dirname, 'index.html'), 'utf8');

// eslint-disable-next-line no-unused-vars, @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
export default function render(url: string, _options: any) {
  return renderApplication(() => bootstrapApplication(AppComponent, appConfig), {
    document: indexHtml,
    url,
  });
}
