import { Controller, Get, Post, Body, Param, Patch, UsePipes, ValidationPipe, ParseIntPipe, Delete } from '@nestjs/common';
import { CategoryBmiService } from './category-bmi.service';
import { CreateCategoryBMIDto } from './dto/create-categoryIBM.dto';

@Controller('category-ibm') // ubah sesuai URL yang kamu pakai
export class CategoryBmiController {
  constructor(
    private readonly categoryBmiService: CategoryBmiService,
  ) {}

  /**
   * Get Category BMI
   */
  @Get()
  async findAll() {
    return await this.categoryBmiService.findAll();
  }

  /**
   * create Category BMI
   * @param body 
   * @returns 
   */
  @UsePipes(ValidationPipe)
  @Post()
  async createCategoryBMI(@Body() body : CreateCategoryBMIDto){
    return await this.categoryBmiService.createData(body)
  }

  /**
   * Update category BMI
   * @param id 
   * @param body 
   * @returns 
   */
  @UsePipes(ValidationPipe)
  @Patch('/:id')
  async updateCategoryBMI(@Param('id', ParseIntPipe) id: number, @Body() body: Partial<CreateCategoryBMIDto>) {
    return await this.categoryBmiService.updateData(id, body);
  }

  /**
   * Delete CategoryIBM
   * @param id
   * @returns 
   */
  @Delete('/:id')
  async deleteCategoryBMI(@Param('id', ParseIntPipe) id: number) {
    return await this.categoryBmiService.deleteCategoryBMI(id);
  }
}
