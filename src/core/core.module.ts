import { Module, Global } from '@nestjs/common';
import { BrowserManagerService } from './browser-manager/browser-manager.service';

@Global()
@Module({
  providers: [BrowserManagerService],
  exports: [BrowserManagerService],
})
export class CoreModule {}
