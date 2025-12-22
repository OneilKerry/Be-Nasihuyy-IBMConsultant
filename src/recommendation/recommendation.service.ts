import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRecommendationDto } from './dto/create-recommendation.dto'; // added import

@Injectable()
export class RecommendationService {
  constructor(private readonly dbService: PrismaService) {}

  /**
   * Get all recommendations
   */
  async findAll() {
    // Hapus include sementara jika relasi/kolom belum sinkron di DB
    return await this.dbService.recommendation.findMany();
  }

  /**
   * Create new recommendation
   * @param data
   */
  async createData(data: CreateRecommendationDto) {
    const payload: any = {
      title: data.title,
      content: data.content,
      language: data.language,
    };

    // support both naming variants; sesuaikan dengan schema.prisma jika perlu
    if ((data as any).categoryId !== undefined) payload.categoryId = (data as any).categoryId;
    if ((data as any).category_id !== undefined) payload.category_id = (data as any).category_id;

    return this.dbService.recommendation.create({ data: payload });
  }

  /**
   * Update recommendation by ID
   * @param id
   * @param data
   */
  async updateData(id: number, data: any) {
    return await this.dbService.recommendation.update({
      where: { id },
      data,
    });
  }

  /**
   * Delete recommendation by ID
   * @param id
   */
  async deleteData(id: number) {
    return await this.dbService.recommendation.delete({
      where: { id },
    });
  }
}