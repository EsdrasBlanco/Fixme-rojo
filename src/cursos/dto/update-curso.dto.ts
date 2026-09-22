import { EstadoCurso } from '@prisma/client';
import { IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class UpdateCursoDto {
  @IsOptional()
  @IsString()
  nombre?: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  creditos?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  cupos?: number;

  @IsOptional()
  @IsEnum(EstadoCurso)
  estado?: EstadoCurso;
}
