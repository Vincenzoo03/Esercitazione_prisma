import { Global, Module } from '@nestjs/common'; //Va aggiunto Global all'import per registrare PrismaService
import { PrismaService } from './prisma.service';

@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService]
})
export class PrismaModule {}
