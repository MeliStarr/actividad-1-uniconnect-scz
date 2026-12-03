import { NestFactory } from '@nestjs/core';
//import { AppModule, ObserveInstrument } from './app.module.js';
import { AppModule } from './app.module.js';

async function bootstrap() {
  //const app = await NestFactory.create(AppModule, {
   // instrument: ObserveInstrument,
 // });
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');

  await app.listen(process.env.PORT ?? 3001);

  console.log('Universidad A API iniciada');
  console.log(await app.getUrl());
}
bootstrap();
