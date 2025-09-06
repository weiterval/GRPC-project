import { Injectable, OnModuleInit } from '@nestjs/common';
import { Client, ClientGrpc } from '@nestjs/microservices';
import { Transport } from '@nestjs/microservices';
import { join } from 'path';
import { Observable } from 'rxjs';
import { User, FilterRequest, FilterResponse } from '../../shared/user.interface';

interface UserService {
  getFilteredUsers(data: FilterRequest): Observable<FilterResponse>;
}

@Injectable()
export class ClientService implements OnModuleInit {
  @Client({
    transport: Transport.GRPC,
    options: {
      package: 'user',
      protoPath: join(__dirname, '../../../proto/users.proto'),
      url: `${process.env.PRODUCER_HOST || 'localhost'}:${process.env.PRODUCER_PORT || '5000'}`,
    },
  })
  private client: ClientGrpc;

  private userService: UserService;

  onModuleInit() {
    this.userService = this.client.getService<UserService>('UserService');
  }

  async getFilteredUsers(): Promise<User[]> {
    try {
      const result = await this.userService.getFilteredUsers({ minAge: 18 }).toPromise();
      return result.users;
    } catch (error) {
      console.error('Error calling GRPC service:', error);
      throw new Error('Failed to get filtered users');
    }
  }
} 