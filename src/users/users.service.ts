import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
    constructor(private dbService: PrismaService) {}

    async getAllUsers() {
        return await this.dbService.users.findMany();
    }

    async createUser(data: any) {
        return await this.dbService.users.create({
            data
        });
    }

    async updateUser(id: string, data: any) {
        return await this.dbService.users.update({
            data,
            where:{ 
                id
            }
        });
    }

    async deleteUser(id: string) {
        return await this.dbService.users.delete({
            where: { id }
        });
    }
}