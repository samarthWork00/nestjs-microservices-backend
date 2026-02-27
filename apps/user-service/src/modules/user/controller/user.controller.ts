import { Controller, OnModuleInit } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UserService } from '../services/user.service';

@Controller()
export class UserController implements OnModuleInit {
  constructor(private readonly userService: UserService) {}

  onModuleInit() {
    console.log('User Controller initialized and listening for messages on user.events');
  }

  @MessagePattern('user.events')
  async handleUserEvents(@Payload() data: any) {
    console.log('Raw Kafka message:', JSON.stringify(data));
    
    let eventData = data;
    
    // Handle different Kafka message formats
    if (data && data.value) {
      eventData = data.value;
    }
    
    // If value is a Buffer, parse it
    if (Buffer.isBuffer(eventData)) {
      try {
        eventData = JSON.parse(eventData.toString());
      } catch (e) {
        console.error('Failed to parse buffer:', e);
        return { error: 'Invalid message format' };
      }
    }

    console.log('Parsed event data:', eventData);
    
    const { type, payload } = eventData || {};

    if (!type) {
      console.error('Missing event type');
      return { error: 'Missing event type' };
    }

    switch (type) {
      case 'CREATE_USER':
        console.log('Creating user with payload:', payload);
        return this.userService.create(payload);

      case 'GET_ALL_USERS':
        console.log('Fetching all users');
        return this.userService.findAll();

      default:
        return { message: 'Unknown event type: ' + type };
    }
  }
}