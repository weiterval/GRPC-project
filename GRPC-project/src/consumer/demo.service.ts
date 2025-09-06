import { Injectable, OnModuleInit } from '@nestjs/common';
import { ClientService } from './client/client.service';

@Injectable()
export class DemoService implements OnModuleInit {
  constructor(private readonly clientService: ClientService) {}

  async onModuleInit() {
    setTimeout(async () => {
      try {
        console.log('\n=== GRPC Filtering Service Demo ===');
        console.log('Requesting filtered users from Producer service...\n');
        
        const filteredUsers = await this.clientService.getFilteredUsers();
        
        console.log('Filtered Users (age > 18):');
        console.log(JSON.stringify(filteredUsers, null, 2));
        
        console.log('\n=== Demo completed ===');
        console.log('You can also visit http://localhost:3000/users to see the results');
      } catch (error) {
        console.error('Demo failed:', error.message);
        console.log('Make sure the Producer service is running on port 5000');
      }
    }, 2000);
  }
} 