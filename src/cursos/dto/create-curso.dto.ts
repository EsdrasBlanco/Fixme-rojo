import { EstadoCurso } from '@prisma/client';
import { IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateCursoDto {
  @IsString()
  nombre: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsInt()
  @Min(1)
  creditos: number;

  @IsInt()
  @Min(0)
  cupos: number;

  @IsOptional()
  @IsEnum(EstadoCurso)
  estado?: EstadoCurso;
}
