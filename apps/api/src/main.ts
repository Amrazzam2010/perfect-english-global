import 'reflect-metadata';import {NestFactory} from '@nestjs/core';import {AppModule} from './app.module';import {initObservability} from './observability';
async function bootstrap(){initObservability();const app=await NestFactory.create(AppModule);
app.enableCors({origin:(process.env.CORS_ORIGINS??'http://localhost:3000').split(',')});
await app.listen(process.env.PORT??4000);}bootstrap();
