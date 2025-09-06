import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { User } from '../../shared/user.interface';

@Injectable()
export class UserService {
  private readonly usersFilePath = path.join(__dirname, '../data/users.json');

  async getFilteredUsers(minAge: number): Promise<User[]> {
    try {
      const fileContent = fs.readFileSync(this.usersFilePath, 'utf8');
      const users: User[] = JSON.parse(fileContent);
      
      return users.filter(user => user.age > minAge);
    } catch (error) {
      console.error('Error reading users file:', error);
      throw new Error('Failed to read users data');
    }
  }
} 