import { IsNotEmpty, IsString } from "class-validator";

export class CreateCategoryBMIDto{
  code: string;
  label: string;
  min_bmi: number;
  max_bmi: number;
  description?: string;
}
