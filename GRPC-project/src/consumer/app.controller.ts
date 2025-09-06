import { Controller, Get } from '@nestjs/common';
import { ClientService } from './client/client.service';
import { User } from '../shared/user.interface';

@Controller()
export class AppController {
  constructor(private readonly clientService: ClientService) {}

  @Get('users')
  async getFilteredUsers(): Promise<{ message: string; users: User[] } | { error: string }> {
    try {
      const filteredUsers = await this.clientService.getFilteredUsers();
      console.log('Filtered Users:', JSON.stringify(filteredUsers, null, 2));
      return { message: 'Filtered users displayed in console', users: filteredUsers };
    } catch (error) {
      console.error('Error getting filtered users:', error);
      return { error: 'Failed to get filtered users' };
    }
  }
} 