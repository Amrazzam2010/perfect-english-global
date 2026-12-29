import {Body,Controller,Post} from '@nestjs/common';import {AiGatewayService} from './ai-gateway.service';import type {AiChatRequest} from '@pe/contracts';
@Controller('ai')export class AiController{constructor(private ai:AiGatewayService){}
@Post('chat')chat(@Body()body:AiChatRequest){return this.ai.chat(body);}}
