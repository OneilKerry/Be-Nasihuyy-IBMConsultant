import { Module } from '@nestjs/common';
import { CategoryBmiController } from './category-bmi.controller';
import { CategoryBmiService } from './category-bmi.service';

@Module({
  controllers: [CategoryBmiController],
  providers: [CategoryBmiService]
})
export class CategoryBmiModule {}
