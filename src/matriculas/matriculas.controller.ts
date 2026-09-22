import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import type { JwtPayload } from '../auth/decorators/current-user.decorator.js';
import { MatriculasService } from './matriculas.service.js';
import { CreateMatriculaDto } from './dto/create-matricula.dto.js';
import { UpdateMatriculaDto } from './dto/update-matricula.dto.js';

@UseGuards(JwtAuthGuard)
@Controller('matriculas')
export class MatriculasController {
  constructor(private readonly matriculasService: MatriculasService) {}

  // BUG: falta @Roles('ADMIN') aquí. Sin eso, RolesGuard no exige ningún
  // rol y cualquier usuario logueado puede ver las matrículas de todos.
  @UseGuards(RolesGuard)
  @Get()
  findAll() {
    return this.matriculasService.findAll();
  }

  @Get('mias')
  findMine(@CurrentUser() user: JwtPayload) {
    return this.matriculasService.findMine(user.id);
  }

  @Post()
  create(
    @CurrentUser() user: JwtPayload,
    @Body() createMatriculaDto: CreateMatriculaDto,
  ) {
    return this.matriculasService.create(user.id, createMatriculaDto);
  }

  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMatriculaDto: UpdateMatriculaDto,
  ) {
    return this.matriculasService.update(id, updateMatriculaDto);
  }
}
