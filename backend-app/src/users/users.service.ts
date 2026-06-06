// import { Injectable } from '@nestjs/common';

// @Injectable()
// export class UsersService {}

import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async getUsers() {
    return this.prisma.user.findMany()
  }

  async createUser(data: any) {
    return this.prisma.user.create({
      data,
    })
  }

  getUserById(id: number) {
  return this.prisma.user.findUnique({
    where: {
      id,
    },
  })
}

deleteUser(id: number) {
  return this.prisma.user.delete({
    where: {
      id,
    },
  })
}

}

