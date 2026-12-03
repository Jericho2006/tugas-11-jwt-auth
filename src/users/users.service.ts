import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Role, User } from './user.entity.js';

@Injectable()
export class UsersService {
  private users: User[] = [];

  async findByEmail(email: string): Promise<User | undefined> {
    return this.users.find((u) => u.email === email);
  }

  async findById(id: string): Promise<User | undefined> {
    return this.users.find((u) => u.id === id);
  }

  async create(data: {
    email: string;
    name: string;
    passwordHash: string;
    role?: Role;
  }): Promise<User> {
    const newUser: User = {
      id: randomUUID(),
      email: data.email,
      name: data.name,
      passwordHash: data.passwordHash,
      role: data.role ?? 'user',
      refreshTokenHash: null,
    };
    this.users.push(newUser);
    return newUser;
  }

  async updateRefreshTokenHash(
    userId: string,
    refreshTokenHash: string | null,
  ): Promise<void> {
    const user = await this.findById(userId);
    if (user) {
      user.refreshTokenHash = refreshTokenHash;
    }
  }
}