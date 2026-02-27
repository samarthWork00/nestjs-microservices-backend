import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppController } from './app.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'USER_SERVICE',
        transport: Transport.KAFKA,
        options: {
          client: {
            brokers: ['localhost:9092'],
            connectionTimeout: 10000,
            requestTimeout: 10000,
            retries: 5,
          },
          consumer: {
            groupId: 'gateway-consumer',
            sessionTimeout: 30000,
            heartbeatInterval: 3000,
          },
        },
      },
    ]),
  ],
  controllers: [AppController],
})
export class AppModule {}
