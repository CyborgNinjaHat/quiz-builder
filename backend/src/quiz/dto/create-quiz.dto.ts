import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsDefined,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { QuestionType } from '../../generated/prisma/client.js';

export class CreateQuestionDto {
  @IsString()
  @IsNotEmpty()
  text!: string;

  @IsEnum(QuestionType)
  type!: QuestionType;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  options?: string[];

  @IsDefined()
  correctAnswer!: string | string[] | boolean;
}

export class CreateQuizDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @Type(() => CreateQuestionDto)
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  questions!: CreateQuestionDto[];
}
