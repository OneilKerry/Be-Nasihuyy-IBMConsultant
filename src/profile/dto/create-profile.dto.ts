import { IsString, IsOptional, IsInt } from 'class-validator';

export class CreateProfileDto {
  @IsString()
  user_id!: string;

  @IsOptional()
  @IsString()
  full_name?: string;

  @IsOptional()
  birth_date?: string;

  @IsOptional()
  @IsString()
  gender?: string;

  @IsOptional()
  @IsInt()
  height_cm?: number;

  @IsOptional()
  @IsString()
  note?: string;
}
