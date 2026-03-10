import { Injectable } from '@nestjs/common';

@Injectable()
export class I18nHelper {
  // Simplified mock of i18n for production structure
  t(key: string, args?: Record<string, any>): string {
    return key; 
  }
}