import { Controller, Get, Post, Body, Param, Patch, UsePipes, ValidationPipe, ParseIntPipe, Delete } from '@nestjs/common';
import { RecommendationService } from './recommendation.service';
import { CreateRecommendationDto } from './dto/create-recommendation.dto';


@Controller('recommendations')
export class RecommendationController {
  constructor(private readonly recommendationService: RecommendationService) {}

  /**
   * Get all recommendations
   */
  @Get()
  async findAll() {
    return await this.recommendationService.findAll();
  }

  /**
   * Create a recommendation
   * @param body
   */
  @UsePipes(ValidationPipe)
  @Post()
  async createRecommendation(@Body() body: CreateRecommendationDto) {
    return await this.recommendationService.createData(body);
  }

  /**
   * Update a recommendation by ID
   * @param id
   * @param body
   */
  @UsePipes(ValidationPipe)
  @Patch('/:id')
  async updateRecommendation(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: any,
  ) {
    return await this.recommendationService.updateData(id, body);
  }

  /**
   * Delete a recommendation by ID
   * @param id
   */
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async deleteRecommendation(@Param('id', ParseIntPipe) id: number) {
    return await this.recommendationService.deleteData(id);
  }
}
