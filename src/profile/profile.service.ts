import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ProfileService {
  constructor(private dbService: PrismaService) {}

  async getAllProfiles() {
    return await this.dbService.profile.findMany();
  }

  async getProfileById(id: string) {
    return await this.dbService.profile.findUnique({
      where: { id },
    });
  }

  async createProfile(data: any) {
    // Convert birth_date string to Date if provided
    if (data.birth_date && typeof data.birth_date === 'string') {
      data.birth_date = new Date(data.birth_date);
    }
    return await this.dbService.profile.create({
      data,
    });
  }

  async updateProfile(id: string, data: any) {
    // Convert birth_date string to Date if provided
    if (data.birth_date && typeof data.birth_date === 'string') {
      data.birth_date = new Date(data.birth_date);
    }
    return await this.dbService.profile.update({
      where: { id },
      data,
    });
  }

  async deleteProfile(id: string) {
    return await this.dbService.profile.delete({
      where: { id },
    });
  }
}
