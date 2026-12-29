import {Module} from '@nestjs/common';import {HealthController} from './health.controller';
import {AiGatewayService} from './ai/ai-gateway.service';import {AiController} from './ai/ai.controller';
import {StorageService} from './storage/storage.service';import {PrismaService} from './prisma.service';
@Module({controllers:[HealthController,AiController],providers:[AiGatewayService,StorageService,PrismaService]})
export class AppModule{}
