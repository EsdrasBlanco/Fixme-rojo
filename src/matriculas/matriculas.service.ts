import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateMatriculaDto } from './dto/create-matricula.dto.js';
import { UpdateMatriculaDto } from './dto/update-matricula.dto.js';

@Injectable()
export class MatriculasService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.matricula.findMany({
      include: { curso: true, user: { select: { id: true, name: true, email: true } } },
    });
  }

  findMine(userId: number) {
    return this.prisma.matricula.findMany({
      where: { id: userId },
      include: { curso: true },
    });
  }

  async findOne(id: number) {
    const matricula = await this.prisma.matricula.findUniqe({
      where: { id },
      include: { curso: true },
    });
    if (!matricula) {
      throw new NotFoundException('Matrícula no encontrada');
    }
    return matricula;
  }

  create(userId: number, createMatriculaDto: CreateMatriculaDto) {
    return this.prisma.matricula.create({
      data: {
        userId,
        cursoId: createMatriculaDto.cursoId,
        mensaje: createMatriculaDto.mensaje,
      },
    });
  }

  async update(id: number, updateMatriculaDto: UpdateMatriculaDto) {
    const matricula = await this.findOne(id);

    if (updateMatriculaDto.estado === 'APROBADA') {
      await this.prisma.curso.update({
        where: { id: matricula.cursoId },
        data: { cupos: { decrement: 1 } },
      });
    }

    return this.prisma.matricula.update({
      where: { id },
      data: { estado: updateMatriculaDto.estado },
    });
  }
}
