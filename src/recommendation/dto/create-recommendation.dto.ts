import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateRecommendationDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsString()
  content: string;

  @IsNotEmpty()
  @IsString()
  language: string;

  @IsNotEmpty()
  @IsNumber()
  category_id: number;
}
