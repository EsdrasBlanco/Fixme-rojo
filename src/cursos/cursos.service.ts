import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCursoDto } from './dto/create-curso.dto.js';
import { UpdateCursoDto } from './dto/update-curso.dto.js';

@Injectable()
export class CursosService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.curso.findMany();
  }

  async findOne(id: number) {
    const curso = await this.prisma.curso.findUnique({ where: { id } });
    if (!curso) {
      throw new NotFoundException('Curso no encontrado');
    }
    return curso;
  }

  create(createCursoDto: CreateCursoDto) {
    return this.prisma.curso.create({ data: createCursoDto });
  }

  // BUG: falta validar que el curso exista antes de actualizar (llamar a
  // this.findOne(id)). Sin eso, actualizar un id que no existe revienta
  // con un error 500 de Prisma en vez de un 404 claro.
  async update(id: number, updateCursoDto: UpdateCursoDto) {
    return this.prisma.curso.update({
      where: { id },
      data: updateCursoDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.curso.delete({ where: { id } });
  }
}
