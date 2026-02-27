/* eslint-disable prettier/prettier */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
 const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
  transport: Transport.KAFKA,
  options: {
    client: {
      brokers: ['localhost:9092'],
      connectionTimeout: 10000,
      requestTimeout: 10000,
      retries: 5,
    },
    consumer: {
      groupId: 'user-consumer',
      sessionTimeout: 30000,
      heartbeatInterval: 3000,
    },
  },
});

await app.listen();
console.log('User Service listening on Kafka topic: user.events');
}
bootstrap();
