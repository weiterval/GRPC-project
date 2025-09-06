import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { UserService } from './user.service';
import { FilterRequest, FilterResponse } from '../../shared/user.interface';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @GrpcMethod('UserService', 'GetFilteredUsers')
  async getFilteredUsers(data: FilterRequest): Promise<FilterResponse> {
    const filteredUsers = await this.userService.getFilteredUsers(data.minAge);
    return { users: filteredUsers };
  }
} 