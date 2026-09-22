import { EstadoMatricula } from '@prisma/client';
import { IsEnum } from 'class-validator';

export class UpdateMatriculaDto {
  @IsEnum(EstadoMatricula)
  estado: EstadoMatricula;
}
