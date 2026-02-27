import { Controller, Get, Post, Body, Inject, OnModuleInit } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

@Controller()
export class AppController implements OnModuleInit {
  constructor(
    @Inject('USER_SERVICE')
    private readonly client: ClientKafka,
  ) {}

  async onModuleInit() {
    // Subscribe to all topics we might need responses from
    this.client.subscribeToResponseOf('user.events');
    await this.client.connect();
    console.log('Gateway connected to Kafka');
  }

  @Get()
  getHello(): string {
    return 'Gateway Running';
  }

  @Post('users')
  async createUser(@Body() dto: any) {
    console.log('Gateway sending CREATE_USER event:', dto);
    
    try {
      const result = await this.client.send('user.events', {
        type: 'CREATE_USER',
        payload: dto,
      }).toPromise();
      
      console.log('User created:', result);
      return { 
        message: 'User event sent successfully',
        data: result
      };
    } catch (error) {
      console.error('Error sending event:', error);
      return { error: 'Failed to send event' };
    }
  }
}