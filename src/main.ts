import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

// Bootstraps the root Angular module.
platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .catch(err => console.error(err));