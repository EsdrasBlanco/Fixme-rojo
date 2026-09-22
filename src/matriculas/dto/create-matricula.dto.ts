import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateMatriculaDto {
  @IsInt()
  cursoId: number;

  @IsOptional()
  @IsString()
  mensaje?: string;
}
