import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCategoryBMIDto } from './dto/create-categoryIBM.dto';

@Injectable()
export class CategoryBmiService {
    constructor(private dbService: PrismaService){}

    async findAll(){    
        return await this.dbService.categoryBMI.findMany();
    }

      /**
   * create category BMI
   * @param data
   */
async createData(data: CreateCategoryBMIDto) {
  return this.dbService.categoryBMI.create({
    data: {
      code: data.code,
      label: data.label,
      min_bmi: new Prisma.Decimal(data.min_bmi),
      max_bmi: new Prisma.Decimal(data.max_bmi),
      description: data.description,
    },
  });
}

  async updateData(id : number, data: any){
    return await this.dbService.categoryBMI.update({
        data,
        where:{
            id
        }
    })
  }

    /**
   * 
   * @param id Delete category IBM
   */
  async deleteCategoryBMI(id : number){
    return await this.dbService.categoryBMI.delete({
        where:{
            id
        }
    })
  }
}
