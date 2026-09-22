import { Global, Module } from '@nestjs/common';
// BUG: el archivo se llama "prisma.service.ts", no "prisma.sevice.ts".
import { PrismaService } from './prisma.sevice.js';

@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
