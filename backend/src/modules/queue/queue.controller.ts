import { Controller, Post, Get, Body, Patch, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { QueueService } from './queue.service';
import { QueueStatus } from './entities/queue-entry.entity';

@ApiTags('Walk-in Queue')
@Controller('queue')
export class QueueController {
  constructor(private readonly queueService: QueueService) {}

  @Post('join')
  @ApiOperation({ summary: 'Join the walk-in queue' })
  async joinQueue(@Body() dto: { clientId: string; barberId?: string }) {
    return this.queueService.addToQueue(dto);
  }

  @Get('active')
  @ApiOperation({ summary: 'Get all active queue entries' })
  async getActive() {
    return this.queueService.getActiveEntries();
  }

  @Patch(':id/status')
  async updateStatus(@Param('id') id: string, @Body('status') status: QueueStatus) {
    return this.queueService.update(id, { status });
  }
}