import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../core/base/base.service';
import { Client } from './entities/client.entity';
import { I18nHelper } from '../../core/utils/i18n.helper';

@Injectable()
export class ClientsService extends BaseService<Client> {
  constructor(
    @InjectRepository(Client) repository: Repository<Client>,
    i18n: I18nHelper,
  ) {
    super(repository, 'Client', i18n);
  }

  async incrementVisitCount(id: string) {
    const client = await this.findOne(id);
    return this.update(id, { visitCount: client.visitCount + 1 });
  }
}